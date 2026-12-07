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
function labAUser(mode) { const db = dbOpen(sys['LAB-A'].db[mode]); const r = db.prepare("SELECT name,email,role FROM users WHERE email='lucia@example.test' OR name LIKE 'Luc%'").all(); db.close(); return r; }
function labAEmail(mode) { const db = dbOpen(sys['LAB-A'].db[mode]); const r = db.prepare("SELECT email FROM users WHERE id=1").get(); db.close(); return r.email; }
function labAName(mode) { const db = dbOpen(sys['LAB-A'].db[mode]); const r = db.prepare("SELECT name FROM users WHERE id=1").get(); db.close(); return r.name; }
function labBName(mode) { const db = dbOpen(sys['LAB-B'].db[mode]); const r = db.prepare("SELECT name FROM users WHERE id=1").get(); db.close(); return r.name; }

async function login(systemKey, mode, email) {
  const jar = new Jar(sys[systemKey].cookie);
  const base = sys[systemKey][mode];
  const pre = await jar.fetch(base + '/api/session');
  const csrf0 = pre.json ? pre.json.csrf : null;
  const headers = { 'Content-Type': 'application/json' };
  if (mode === 'secure') headers['X-CSRF-Token'] = csrf0;
  const res = await jar.fetch(base + '/api/login', { method: 'POST', headers, body: JSON.stringify({ email, password: PASSWORD }) });
  return { jar, base, csrf: res.json && res.json.csrf, loginStatus: res.status };
}

async function csrfPatch(systemKey, mode, variant, newName) {
  const rec = { caso: 'PATCH perfil ' + variant, sistema: systemKey, modo: mode, commit: COMMIT, ts: new Date().toISOString() };
  const s = await login(systemKey, mode, 'lucia@example.test');
  rec.login_status = s.loginStatus;
  rec.nombre_antes = systemKey === 'LAB-A' ? labAName(mode) : labBName(mode);
  const headers = { 'Content-Type': 'application/json' };
  if (variant === 'token-valido') headers['X-CSRF-Token'] = s.csrf;
  else if (variant === 'token-invalido') headers['X-CSRF-Token'] = 'token-invalido-sintetico';
  // 'sin-token' => no header
  const r = await s.jar.fetch(s.base + '/api/profile', { method: 'PATCH', headers, body: JSON.stringify({ name: newName }) });
  rec.patch_status = r.status;
  rec.patch_body = redact(r.json);
  rec.nombre_despues = systemKey === 'LAB-A' ? labAName(mode) : labBName(mode);
  return rec;
}

async function cm05GetEmail(mode) {
  const rec = { caso: 'GET cambia correo (CM-05)', sistema: 'LAB-A', modo: mode, commit: COMMIT, ts: new Date().toISOString() };
  const s = await login('LAB-A', mode, 'lucia@example.test');
  rec.login_status = s.loginStatus;
  rec.email_antes = labAEmail(mode);
  const r = await s.jar.fetch(s.base + '/api/profile/email?email=cambio@example.test');
  rec.get_status = r.status;
  rec.get_body = redact(r.json);
  rec.email_despues = labAEmail(mode);
  return rec;
}

async function logoutTest(systemKey, mode, protectedPath) {
  const rec = { caso: 'Cierre de sesion y acceso posterior', sistema: systemKey, modo: mode, commit: COMMIT, ts: new Date().toISOString() };
  const s = await login(systemKey, mode, 'lucia@example.test');
  rec.login_status = s.loginStatus;
  const before = await s.jar.fetch(s.base + protectedPath);
  rec.acceso_antes_logout = before.status;
  const loHeaders = { 'Content-Type': 'application/json' };
  if (mode === 'secure') loHeaders['X-CSRF-Token'] = s.csrf;
  const lo = await s.jar.fetch(s.base + '/api/logout', { method: 'POST', headers: loHeaders });
  rec.logout_status = lo.status;
  const after = await s.jar.fetch(s.base + protectedPath);
  rec.acceso_despues_logout = after.status;
  rec.sesion_invalidada = before.status === 200 && after.status === 401;
  return rec;
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const results = [];
  results.push(await logoutTest('LAB-A', 'vulnerable', '/api/orders'));
  results.push(await logoutTest('LAB-A', 'secure', '/api/orders'));
  results.push(await logoutTest('LAB-B', 'vulnerable', '/api/vehicles'));
  results.push(await logoutTest('LAB-B', 'secure', '/api/vehicles'));
  results.push(await csrfPatch('LAB-A', 'vulnerable', 'sin-token', 'Lucia V-Audit'));
  results.push(await csrfPatch('LAB-A', 'secure', 'sin-token', 'Lucia C-SinToken'));
  results.push(await csrfPatch('LAB-A', 'secure', 'token-invalido', 'Lucia C-Invalido'));
  results.push(await csrfPatch('LAB-A', 'secure', 'token-valido', 'Lucia C-Valido'));
  results.push(await cm05GetEmail('vulnerable'));
  results.push(await cm05GetEmail('secure'));
  results.push(await csrfPatch('LAB-B', 'vulnerable', 'sin-token', 'Lucia B-V'));
  results.push(await csrfPatch('LAB-B', 'secure', 'sin-token', 'Lucia B-SinToken'));
  results.push(await csrfPatch('LAB-B', 'secure', 'token-invalido', 'Lucia B-Invalido'));
  results.push(await csrfPatch('LAB-B', 'secure', 'token-valido', 'Lucia B-Valido'));

  writeFileSync(resolve(OUT, 'resumen_casos.json'), JSON.stringify({ commit: COMMIT, generado: new Date().toISOString(), casos: results }, null, 2));
  for (const r of results) writeFileSync(resolve(OUT, `caso_${r.sistema}_${r.modo === 'vulnerable' ? 'V' : 'C'}_${r.caso.replace(/[^a-zA-Z0-9]+/g, '_')}.json`), JSON.stringify(r, null, 2));
  console.log(JSON.stringify(results.map(r => ({ caso: r.caso, sistema: r.sistema, modo: r.modo, status: r.patch_status ?? r.get_status, detalle: r.nombre_despues !== undefined ? `nombre ${r.nombre_antes}->${r.nombre_despues}` : (r.email_despues !== undefined ? `email ${r.email_antes}->${r.email_despues}` : `acceso ${r.acceso_antes_logout}->${r.acceso_despues_logout}`) })), null, 2));
}

main().catch(e => { console.error(e); process.exit(1); });
