import { resolve } from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';

const COMMIT = '93a673361d3a254faffdac4c8fd3999271635414';
const ROOT = process.env.LAB_REPO;
const OUT = process.env.EV_OUT;
const PASSWORD = process.env.LAB_PASSWORD || '';

const sys = {
  'LAB-A': { vulnerable: 'http://127.0.0.1:8081', secure: 'http://127.0.0.1:8181', cookie: 'chiqui_session' },
  'LAB-B': { vulnerable: 'http://127.0.0.1:8082', secure: 'http://127.0.0.1:8182', cookie: 'viapass_session' },
};

class Jar {
  constructor(name) { this.name = name; this.value = null; }
  apply(setCookies) {
    for (const sc of setCookies || []) {
      const parts = sc.split(';').map(s => s.trim());
      const eq = parts[0].indexOf('=');
      const nm = parts[0].slice(0, eq).trim();
      const val = parts[0].slice(eq + 1).trim();
      if (nm === this.name && val && val !== 'deleted') this.value = val;
    }
  }
  async fetch(path, opts = {}) {
    const headers = { ...(opts.headers || {}) };
    if (this.value) headers['Cookie'] = `${this.name}=${this.value}`;
    const res = await globalThis.fetch(path, { ...opts, headers, redirect: 'manual' });
    this.apply(res.headers.getSetCookie ? res.headers.getSetCookie() : []);
    let json = null; try { json = await res.json(); } catch {}
    return { status: res.status, json };
  }
}

async function anonGet(systemKey, mode, path) {
  const jar = new Jar(sys[systemKey].cookie);
  const base = sys[systemKey][mode];
  const r = await jar.fetch(base + path);
  return { status: r.status, json: r.json };
}

async function authGet(systemKey, mode, email, path) {
  const jar = new Jar(sys[systemKey].cookie);
  const base = sys[systemKey][mode];
  const pre = await jar.fetch(base + '/api/session');
  const csrf0 = pre.json ? pre.json.csrf : null;
  const headers = { 'Content-Type': 'application/json' };
  if (mode === 'secure') headers['X-CSRF-Token'] = csrf0;
  const login = await jar.fetch(base + '/api/login', { method: 'POST', headers, body: JSON.stringify({ email, password: PASSWORD }) });
  const r = await jar.fetch(base + path);
  return { loginStatus: login.status, status: r.status, json: r.json };
}

const cases = [
  // LAB-A /api/reports (CM-07)
  { id: 'A-REP-V-anon', system: 'LAB-A', mode: 'vulnerable', role: 'sin-sesion', endpoint: '/api/reports', method: 'anon' },
  { id: 'A-REP-C-anon', system: 'LAB-A', mode: 'secure', role: 'sin-sesion', endpoint: '/api/reports', method: 'anon' },
  { id: 'A-REP-C-buyer', system: 'LAB-A', mode: 'secure', role: 'buyer', endpoint: '/api/reports', method: 'auth', email: 'lucia@example.test' },
  { id: 'A-REP-C-admin', system: 'LAB-A', mode: 'secure', role: 'admin', endpoint: '/api/reports', method: 'auth', email: 'admin@example.test' },
  // LAB-A /api/events
  { id: 'A-EVT-V-anon', system: 'LAB-A', mode: 'vulnerable', role: 'sin-sesion', endpoint: '/api/events', method: 'anon' },
  { id: 'A-EVT-C-anon', system: 'LAB-A', mode: 'secure', role: 'sin-sesion', endpoint: '/api/events', method: 'anon' },
  { id: 'A-EVT-V-buyer', system: 'LAB-A', mode: 'vulnerable', role: 'buyer', endpoint: '/api/events', method: 'auth', email: 'lucia@example.test' },
  { id: 'A-EVT-C-admin', system: 'LAB-A', mode: 'secure', role: 'admin', endpoint: '/api/events', method: 'auth', email: 'admin@example.test' },
  // LAB-B /api/admin
  { id: 'B-ADM-V-anon', system: 'LAB-B', mode: 'vulnerable', role: 'sin-sesion', endpoint: '/api/admin', method: 'anon' },
  { id: 'B-ADM-C-anon', system: 'LAB-B', mode: 'secure', role: 'sin-sesion', endpoint: '/api/admin', method: 'anon' },
  { id: 'B-ADM-V-holder', system: 'LAB-B', mode: 'vulnerable', role: 'holder', endpoint: '/api/admin', method: 'auth', email: 'lucia@example.test' },
  { id: 'B-ADM-C-admin', system: 'LAB-B', mode: 'secure', role: 'admin', endpoint: '/api/admin', method: 'auth', email: 'admin@example.test' },
  // LAB-B /api/events
  { id: 'B-EVT-V-anon', system: 'LAB-B', mode: 'vulnerable', role: 'sin-sesion', endpoint: '/api/events', method: 'anon' },
  { id: 'B-EVT-C-anon', system: 'LAB-B', mode: 'secure', role: 'sin-sesion', endpoint: '/api/events', method: 'anon' },
  { id: 'B-EVT-C-holder', system: 'LAB-B', mode: 'secure', role: 'holder', endpoint: '/api/events', method: 'auth', email: 'lucia@example.test' },
  { id: 'B-EVT-C-admin', system: 'LAB-B', mode: 'secure', role: 'admin', endpoint: '/api/events', method: 'auth', email: 'admin@example.test' },
];

function summarize(json, endpoint) {
  if (!json) return null;
  if (json.items) {
    const n = json.items.length;
    // extract representative keys of first item (no password/hash)
    const sample = json.items[0] ? Object.keys(json.items[0]).filter(k => !/password|hash|token|secret/i.test(k)) : [];
    return { items_count: n, fields: sample, endpoint };
  }
  return { error: json.error || json.message || null, endpoint };
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const results = [];
  for (const c of cases) {
    const r = c.method === 'anon' ? await anonGet(c.system, c.mode, c.endpoint) : await authGet(c.system, c.mode, c.email, c.endpoint);
    const rec = {
      id: c.id, sistema: c.system, modo: c.mode, rol: c.role, endpoint: c.endpoint,
      commit: COMMIT, ts: new Date().toISOString(),
      login_status: r.loginStatus ?? null,
      status: r.status,
      contenido: summarize(r.json, c.endpoint),
    };
    results.push(rec);
  }
  writeFileSync(resolve(OUT, 'resumen_casos.json'), JSON.stringify({ commit: COMMIT, generado: new Date().toISOString(), casos: results }, null, 2));
  console.log(JSON.stringify(results.map(r => ({ id: r.id, status: r.status, items: r.contenido && r.contenido.items_count })), null, 2));
}

main().catch(e => { console.error(e); process.exit(1); });
