import { DatabaseSync } from 'node:sqlite';
import { resolve } from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';

const COMMIT = '93a673361d3a254faffdac4c8fd3999271635414';
const ROOT = process.env.LAB_REPO;
const OUT = process.env.EV_OUT;
const PASSWORD = process.env.LAB_PASSWORD || '';

const sys = {
  'LAB-A': { vulnerable: 'http://127.0.0.1:8081', secure: 'http://127.0.0.1:8181', cookie: 'chiqui_session', db: { vulnerable: 'vulnerable/chiqui.sqlite', secure: 'secure/chiqui.sqlite' } },
  'LAB-B': { vulnerable: 'http://127.0.0.1:8082', secure: 'http://127.0.0.1:8182', cookie: 'viapass_session', db: { vulnerable: 'vulnerable/viapass.sqlite', secure: 'secure/viapass.sqlite' } },
};

function redact(v) {
  if (v === null || typeof v !== 'object') return v;
  if (Array.isArray(v)) return v.map(redact);
  const o = {};
  for (const [k, x] of Object.entries(v)) o[k] = /csrf|token|password|hash|secret|cookie/i.test(k) ? '[REDACTADO]' : redact(x);
  return o;
}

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

function dbOpen(modePath) { return new DatabaseSync(resolve(ROOT, 'runtime', modePath), { readOnly: true }); }
function viapassRole(mode) { const db = dbOpen(sys['LAB-B'].db[mode]); const r = db.prepare("SELECT id,role FROM users WHERE email='lucia@example.test'").get(); db.close(); return r; }
function viapassMateoRole(mode) { const db = dbOpen(sys['LAB-B'].db[mode]); const r = db.prepare("SELECT id,role FROM users WHERE email='mateo@example.test'").get(); db.close(); return r; }
function viapassState(mode) {
  const db = dbOpen(sys['LAB-B'].db[mode]);
  const crossings = db.prepare('SELECT COUNT(*) AS n FROM crossings').get().n;
  const lucia = db.prepare("SELECT balance_cents FROM users WHERE email='lucia@example.test'").get().balance_cents;
  const mateo = db.prepare("SELECT balance_cents FROM users WHERE email='mateo@example.test'").get().balance_cents;
  db.close();
  return { crossings, lucia_balance: lucia, mateo_balance: mateo };
}
function labARole(mode) { const db = dbOpen(sys['LAB-A'].db[mode]); const r = db.prepare("SELECT id,role FROM users WHERE email='lucia@example.test'").get(); db.close(); return r; }

async function login(systemKey, mode, email) {
  const jar = new Jar(sys[systemKey].cookie);
  const base = sys[systemKey][mode];
  const pre = await jar.fetch(base + '/api/session');
  const csrf = pre.json ? pre.json.csrf : null;
  const headers = { 'Content-Type': 'application/json' };
  if (mode === 'secure') headers['X-CSRF-Token'] = csrf;
  const res = await jar.fetch(base + '/api/login', { method: 'POST', headers, body: JSON.stringify({ email, password: PASSWORD }) });
  return { jar, base, csrf: res.json && res.json.csrf, user: res.json && res.json.user, loginStatus: res.status };
}

async function vp02(systemKey, mode) {
  const rec = { caso: 'VP-02 asignacion de rol', sistema: systemKey, modo: mode, commit: COMMIT, ts: new Date().toISOString() };
  const before = viapassRole(mode);
  const s = await login(systemKey, mode, 'lucia@example.test');
  rec.login_status = s.loginStatus;
  rec.rol_antes = before;
  const headers = { 'Content-Type': 'application/json' };
  if (mode === 'secure') headers['X-CSRF-Token'] = s.csrf;
  const r = await s.jar.fetch(s.base + '/api/profile', { method: 'PATCH', headers, body: JSON.stringify({ name: 'Lucía Demo', role: 'admin' }) });
  rec.patch_status = r.status;
  rec.patch_body = redact(r.json);
  rec.rol_despues = viapassRole(mode);
  rec.escalo = rec.rol_antes.role !== 'admin' && rec.rol_despues.role === 'admin';
  return rec;
}

async function vp05(systemKey, mode, eventId) {
  const rec = { caso: 'VP-05 paso desde titular', sistema: systemKey, modo: mode, commit: COMMIT, ts: new Date().toISOString() };
  const before = viapassState(mode);
  const s = await login(systemKey, mode, 'mateo@example.test');
  rec.login_status = s.loginStatus;
  rec.estado_antes = before;
  const headers = { 'Content-Type': 'application/json' };
  if (mode === 'secure') headers['X-CSRF-Token'] = s.csrf;
  const r = await s.jar.fetch(s.base + '/api/crossings', { method: 'POST', headers, body: JSON.stringify({ vehicle_id: 201, event_id: eventId }) });
  rec.post_status = r.status;
  rec.post_body = redact(r.json);
  rec.estado_despues = viapassState(mode);
  return rec;
}

async function operatorCrossing(mode, eventId) {
  const rec = { caso: 'Paso legitimo de operador', sistema: 'LAB-B', modo: mode, commit: COMMIT, ts: new Date().toISOString() };
  const before = viapassState(mode);
  const s = await login('LAB-B', mode, 'operador@example.test');
  rec.login_status = s.loginStatus;
  rec.estado_antes = before;
  const headers = { 'Content-Type': 'application/json' };
  if (mode === 'secure') headers['X-CSRF-Token'] = s.csrf;
  const r = await s.jar.fetch(s.base + '/api/crossings', { method: 'POST', headers, body: JSON.stringify({ vehicle_id: 201, event_id: eventId }) });
  rec.post_status = r.status;
  rec.post_body = redact(r.json);
  rec.estado_despues = viapassState(mode);
  return rec;
}

async function labAProfile(mode) {
  const rec = { caso: 'Perfil LAB-A con role=admin', sistema: 'LAB-A', modo: mode, commit: COMMIT, ts: new Date().toISOString() };
  const before = labARole(mode);
  const s = await login('LAB-A', mode, 'lucia@example.test');
  rec.login_status = s.loginStatus;
  rec.rol_antes = before;
  const headers = { 'Content-Type': 'application/json' };
  if (mode === 'secure') headers['X-CSRF-Token'] = s.csrf;
  const r = await s.jar.fetch(s.base + '/api/profile', { method: 'PATCH', headers, body: JSON.stringify({ name: 'Lucía Demo', role: 'admin' }) });
  rec.patch_status = r.status;
  rec.patch_body = redact(r.json);
  rec.rol_despues = labARole(mode);
  return rec;
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const results = [];

  results.push(await vp02('LAB-B', 'vulnerable'));
  results.push(await vp02('LAB-B', 'secure'));
  results.push(await vp05('LAB-B', 'vulnerable', 'AUD-ROL-05V'));
  results.push(await vp05('LAB-B', 'secure', 'AUD-ROL-05C'));
  results.push(await operatorCrossing('vulnerable', 'AUD-ROL-OPV'));
  results.push(await operatorCrossing('secure', 'AUD-ROL-OPC'));
  results.push(await labAProfile('vulnerable'));
  results.push(await labAProfile('secure'));

  writeFileSync(resolve(OUT, 'resumen_casos.json'), JSON.stringify({ commit: COMMIT, generado: new Date().toISOString(), casos: results }, null, 2));
  for (const r of results) writeFileSync(resolve(OUT, `caso_${r.sistema}_${r.modo === 'vulnerable' ? 'V' : 'C'}_${r.caso.replace(/[^a-zA-Z0-9]+/g, '_')}.json`), JSON.stringify(r, null, 2));

  console.log(JSON.stringify(results.map(r => ({
    caso: r.caso, sistema: r.sistema, modo: r.modo,
    detalle: r.escalo !== undefined ? `rol ${r.rol_antes?.role}->${r.rol_despues?.role} (escalo=${r.escalo})` : (r.patch_status !== undefined ? `patch ${r.patch_status}, rol ${r.rol_antes?.role}->${r.rol_despues?.role}` : `post ${r.post_status}`),
  })), null, 2));
}

main().catch(e => { console.error(e); process.exit(1); });
