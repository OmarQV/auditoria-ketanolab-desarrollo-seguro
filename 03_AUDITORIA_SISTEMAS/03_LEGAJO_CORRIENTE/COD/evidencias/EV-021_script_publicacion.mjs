// LC-COD-02 — Publica tres reseñas de prueba en LAB-A (vulnerable y corregido) y registra
// respuesta de la API, fila persistida y el indicador render_html que recibe el cliente.
// Uso: $env:LAB_REPO=...; $env:LAB_PASSWORD=...; node EV-COD-02-001_script_publicacion.mjs <salida.json>
// No guarda cookies, tokens ni contraseña.
import { DatabaseSync } from 'node:sqlite';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { LAB_REPO: repo, LAB_PASSWORD: password } = process.env;
if (!repo || !password) throw new Error('Definir LAB_REPO y LAB_PASSWORD.');
const textos = [
  { id: 'texto', body: 'COD02 reseña de texto: buen producto.' },
  { id: 'html_inofensivo', body: 'COD02 <em id="cod02-em">marca enfasis</em> fin' },
  { id: 'marcador_dom', body: 'COD02 <img src="x" id="cod02-img" onerror="document.body.dataset.auditProof=\'cod02\'">' }
];
const out = { papel: 'LC-COD-02', sistema: 'LAB-A', commit: '93a673361d3a254faffdac4c8fd3999271635414', ejecutado_en: new Date().toISOString(), modos: [] };
for (const [modo, puerto, dir] of [['vulnerable', 8081, 'vulnerable'], ['corregido', 8181, 'secure']]) {
  const base = `http://127.0.0.1:${puerto}`; let cookie = '', csrf = '';
  const call = async (method, path, body) => {
    const h = { 'Content-Type': 'application/json' }; if (cookie) h.Cookie = cookie; if (csrf && method !== 'GET') h['X-CSRF-Token'] = csrf;
    const r = await fetch(base + path, { method, headers: h, body: body && JSON.stringify(body) });
    const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
    const j = await r.json(); if (j.csrf) csrf = j.csrf; return { status: r.status, json: j };
  };
  await call('GET', '/api/session');
  const login = await call('POST', '/api/login', { email: 'lucia@example.test', password });
  const publicadas = [];
  for (const t of textos) { const r = await call('POST', '/api/reviews', { product_id: 1, body: t.body }); publicadas.push({ id: t.id, enviado: t.body, status: r.status }); }
  const db = new DatabaseSync(resolve(repo, 'runtime', dir, 'chiqui.sqlite'), { readOnly: true });
  const filas = db.prepare("SELECT id,user_id,product_id,body FROM reviews WHERE body LIKE 'COD02%' ORDER BY id").all(); db.close();
  const lista = await call('GET', '/api/reviews');
  out.modos.push({ modo, login_status: login.status, publicadas, persistidas: filas,
    almacenado_igual_a_enviado: textos.every(t => filas.some(f => f.body === t.body)),
    api_render_html: lista.json.render_html, api_devuelve_texto_sin_cambios: textos.every(t => lista.json.items.some(i => i.body === t.body)) });
}
writeFileSync(process.argv[2], JSON.stringify(out, null, 2));
console.log(JSON.stringify(out.modos.map(m => ({ modo: m.modo, estados: m.publicadas.map(p => p.status), ids: m.persistidas.map(f => f.id), igual: m.almacenado_igual_a_enviado, render_html: m.api_render_html })), null, 1));
