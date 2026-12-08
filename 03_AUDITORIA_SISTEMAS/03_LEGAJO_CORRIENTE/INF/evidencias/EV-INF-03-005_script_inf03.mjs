// LC-INF-03 · Depuración y cabeceras (CM-06/CM-08, VP-07/VP-08)
import { PORTS, raw, now, save, safeHeaders } from './common.mjs';

const started = now();
const WANT = ['content-security-policy', 'x-frame-options', 'x-content-type-options', 'referrer-policy'];
const headerCases = [];
const debugCases = [];
const restricted = {};

// Contenido que la CSP corregida bloquearía si existiera en el HTML servido
function inlineCheck(html) {
  return {
    inline_scripts: (html.match(/<script(?![^>]*\bsrc=)[^>]*>/gi) || []).length,
    inline_style_blocks: (html.match(/<style[\s>]/gi) || []).length,
    style_attributes: (html.match(/\sstyle\s*=/gi) || []).length,
    event_handler_attributes: (html.match(/\son[a-z]+\s*=/gi) || []).length,
    external_origins: [...new Set((html.match(/(?:src|href)=["']https?:\/\/[^"']+/gi) || []).map((s) => s.replace(/^(src|href)=["']/, '')))],
  };
}

for (const p of PORTS) {
  for (const path of ['/', '/api/session']) {
    const r = await raw({ port: p.port, path });
    const present = Object.fromEntries(WANT.map((h) => [h, r.headers[h] ?? null]));
    headerCases.push({ system: p.system, mode: p.mode, port: p.port, path, status: r.status, security_headers: present, all_headers: safeHeaders(r.headers), ...(path === '/' ? { html_vs_csp: inlineCheck(r.body.toString()) } : {}) });
  }
  // Recursos referenciados por la portada: deben cargar 200 con la política vigente
  const home = (await raw({ port: p.port, path: '/' })).body.toString();
  const refs = [...new Set((home.match(/(?:src|href)=["'](\/?[^"':#]+)["']/gi) || []).map((s) => s.replace(/^(src|href)=["']/i, '').replace(/["']$/, '')))].filter((u) => !u.startsWith('http'));
  const assets = [];
  for (const ref of refs) { const r = await raw({ port: p.port, path: ref.startsWith('/') ? ref : '/' + ref }); assets.push({ ref, status: r.status, type: r.headers['content-type'] }); }
  headerCases.find((h) => h.port === p.port && h.path === '/').referenced_assets = assets;

  // Ruta de depuración
  const d = await raw({ port: p.port, path: '/api/debug' });
  let json = null; try { json = JSON.parse(d.body.toString()); } catch {}
  const summary = { system: p.system, mode: p.mode, port: p.port, request: 'GET /api/debug sin sesión', status: d.status, content_type: d.headers['content-type'] };
  if (d.status === 200 && json) {
    summary.top_level_keys = Object.keys(json);
    if (json.users) summary.users = json.users.map((u) => ({ id: u.id, email: u.email, role: u.role, password_hash: u.password_hash ? `[OMITIDO en copia pública; ${u.password_hash.slice(0, 7)}… ${u.password_hash.length} caracteres]` : null }));
    if (json.schema) summary.schema_tables = json.schema.map((t) => ({ name: t.name, sql_chars: (t.sql || '').length }));
    if (json.settings) summary.settings = json.settings;
    if (json.database) summary.database = json.database;
    restricted[`${p.system}-${p.mode}`] = json; // original completo solo en custodia restringida
  } else summary.body = d.body.toString().slice(0, 120);
  debugCases.push(summary);
}

// Error del servidor: respuesta a JSON inválido en login (coordinación con COD-04, sin duplicar)
const errorCases = [];
for (const p of PORTS) {
  const s0 = await raw({ port: p.port, path: '/api/session' });
  const cookie = (s0.headers['set-cookie'] || []).map((c) => c.split(';')[0]).join('; ');
  const csrf = JSON.parse(s0.body.toString()).csrf;
  const r = await raw({ port: p.port, path: '/api/login', method: 'POST', body: '{"email":', headers: { 'Content-Type': 'application/json', 'Content-Length': 9, Cookie: cookie, 'X-CSRF-Token': csrf } });
  errorCases.push({ system: p.system, mode: p.mode, request: 'POST /api/login con JSON truncado', status: r.status, body: r.body.toString().slice(0, 160) });
}

const restrictedFile = save('EV-INF-03-ORIG_debug_completo.json', restricted, true);
const result = { paper: 'LC-INF-03', captured: started, finished: now(), headerCases, debugCases, errorCases, restricted_original: { file: 'EVIDENCIA_RESTRINGIDA/INF/' + restrictedFile.file, sha256: restrictedFile.sha256, reason: 'contiene hashes de contraseñas sintéticas completos' } };
console.log(JSON.stringify(save('EV-INF-03-001_cabeceras_y_debug.json', result)));
