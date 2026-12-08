// Utilidades comunes para recolectar evidencia INF (LC-INF-01 a 05).
// Solo peticiones a 127.0.0.1 (laboratorio local sintético) y, en INF-05, a la demo estática publicada.
import http from 'node:http';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const OUT = resolve(import.meta.dirname, '..', 'inf-staging');
export const RESTRICTED = resolve(OUT, 'restringido');
mkdirSync(RESTRICTED, { recursive: true });

export const PORTS = [
  { system: 'LAB-A', mode: 'vulnerable', port: 8081 },
  { system: 'LAB-B', mode: 'vulnerable', port: 8082 },
  { system: 'LAB-A', mode: 'secure', port: 8181 },
  { system: 'LAB-B', mode: 'secure', port: 8182 },
];

export const sha = (buf) => createHash('sha256').update(buf).digest('hex');
export const now = () => {
  const d = new Date();
  const local = new Date(d.getTime() - 4 * 3600 * 1000).toISOString().replace('Z', '-04:00');
  return { utc: d.toISOString(), bolivia: local };
};

// Petición HTTP cruda: la ruta se envía tal cual (sin normalizar), útil para la matriz de rutas.
export function raw({ host = '127.0.0.1', port, path = '/', method = 'GET', headers = {}, body = null, timeout = 5000 }) {
  return new Promise((resolveP) => {
    const req = http.request({ host, port, path, method, headers: { Connection: 'close', ...headers }, timeout }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        resolveP({ ok: true, status: res.statusCode, headers: res.headers, body: buf });
      });
    });
    req.on('timeout', () => { req.destroy(new Error('timeout')); });
    req.on('error', (e) => resolveP({ ok: false, error: e.code || e.message }));
    if (body) req.write(body);
    req.end();
  });
}

// Quita valores de cookies de sesión antes de guardar cabeceras.
export function safeHeaders(h = {}) {
  const out = { ...h };
  if (out['set-cookie']) out['set-cookie'] = out['set-cookie'].map((c) => c.replace(/=([^;]+)/, '=[OMITIDO]'));
  return out;
}

export function save(name, data, restricted = false) {
  const file = resolve(restricted ? RESTRICTED : OUT, name);
  const text = typeof data === 'string' ? data : JSON.stringify(data, null, 2) + '\n';
  writeFileSync(file, text);
  return { file: name, sha256: sha(Buffer.from(text)) };
}

// Sesión simple contra la API de los laboratorios (la cookie nunca se guarda en evidencia).
export async function login(port, email, password) {
  const s0 = await raw({ port, path: '/api/session' });
  let cookie = (s0.headers['set-cookie'] || []).map((c) => c.split(';')[0]).join('; ');
  let csrf = JSON.parse(s0.body.toString()).csrf;
  const body = JSON.stringify({ email, password });
  const r = await raw({ port, path: '/api/login', method: 'POST', body,
    headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body), Cookie: cookie, 'X-CSRF-Token': csrf } });
  if (r.headers['set-cookie']) cookie = r.headers['set-cookie'].map((c) => c.split(';')[0]).join('; ');
  const data = JSON.parse(r.body.toString());
  if (r.status !== 200) throw new Error(`login ${port} ${r.status} ${r.body}`);
  csrf = data.csrf || csrf;
  return { cookie, csrf, user: data.user };
}

export async function api(sess, port, path, method = 'GET', payload = null) {
  const body = payload ? JSON.stringify(payload) : null;
  const headers = { Cookie: sess.cookie, 'X-CSRF-Token': sess.csrf };
  if (body) Object.assign(headers, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) });
  const r = await raw({ port, path, method, body, headers });
  let json = null; try { json = JSON.parse(r.body.toString()); } catch {}
  return { status: r.status, json };
}
