// LC-INF-05 · Demostración pública: salida de build:preview y comparación con el despliegue
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync, rmSync, existsSync } from 'node:fs';
import { resolve, relative, extname } from 'node:path';
import { now, save, sha } from './common.mjs';

const LAB = resolve(import.meta.dirname, '..', 'apps');
const started = now();
const dist = resolve(LAB, 'dist');
if (existsSync(dist)) rmSync(dist, { recursive: true });
const build = spawnSync(process.execPath, ['scripts/build-preview.mjs'], { cwd: LAB, encoding: 'utf8' });

const walk = (d) => readdirSync(d).flatMap((n) => { const f = resolve(d, n); return statSync(f).isDirectory() ? walk(f) : [f]; });
const files = walk(dist).map((f) => { const b = readFileSync(f); return { path: relative(dist, f).replaceAll('\\', '/'), bytes: b.length, sha256: sha(b) }; });

// Búsqueda de contenido prohibido en la salida
const PATTERNS = {
  'extensión de backend (.php .mjs .sql .sqlite .db .env)': (p) => /\.(php|mjs|sql|sqlite|db|env)$/i.test(p.path),
  'cabecera SQLite': (p, t) => t.startsWith('SQLite format 3'),
  'código PHP': (p, t) => t.includes('<?php'),
  'definición SQL CREATE TABLE': (p, t) => /CREATE TABLE/i.test(t),
  'token sintético del debug': (p, t) => t.includes('SYNTHETIC-NOT-A-SECRET'),
  'hash bcrypt/scrypt': (p, t) => /\$2[aby]\$\d\d\$|scrypt\$/.test(t),
  'contraseña de práctica documentada': (p, t) => Boolean(process.env.LAB_PASSWORD) && t.includes(process.env.LAB_PASSWORD),
  'variables del laboratorio (LAB_ALLOW_VULNERABLE, LAB_DB_PATH)': (p, t) => /LAB_ALLOW_VULNERABLE|LAB_DB_PATH/.test(t),
  'ruta /api/debug': (p, t) => t.includes('/api/debug'),
  'originales institucionales (NIT, SEPREC, SIAT, .pdf/.docx)': (p, t) => /\.(pdf|docx)$/i.test(p.path) || /SEPREC|\bNIT\b|SIAT/.test(t),
  'claves privadas o tokens (BEGIN PRIVATE KEY, ghp_, sk-)': (p, t) => /BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{20,}|\bsk-[A-Za-z0-9]{20,}/.test(t),
};
const scan = Object.entries(PATTERNS).map(([name, fn]) => ({ check: name, matches: files.filter((f) => fn(f, readFileSync(resolve(dist, f.path)).toString('latin1'))).map((f) => f.path) }));

// Referencias a la API en el cliente (código que llamaría al backend si existiera)
const apiRefs = files.filter((f) => /\.js$/.test(f.path)).map((f) => ({ path: f.path, api_paths: [...new Set((readFileSync(resolve(dist, f.path), 'utf8').match(/['"`]\/api\/[a-z/-]*/g) || []).map((s) => s.slice(1)))], preview_flag: readFileSync(resolve(dist, f.path), 'utf8').includes('data-preview') || readFileSync(resolve(dist, f.path), 'utf8').includes('dataset.preview') }));

// Configuración de publicación
const cfg = { 'vercel.json': JSON.parse(readFileSync(resolve(LAB, 'vercel.json'), 'utf8')), '.vercelignore': readFileSync(resolve(LAB, '.vercelignore'), 'utf8').split(/\r?\n/).filter(Boolean), 'package.json engines': JSON.parse(readFileSync(resolve(LAB, 'package.json'), 'utf8')).engines, '.node-version': readFileSync(resolve(LAB, '.node-version'), 'utf8').trim() };

// Despliegue real (acceso del titular del proyecto Vercel): mismas rutas y huellas
const BASE = 'https://ketanolab.vercel.app';
const deployed = [];
for (const f of files) {
  const r = await fetch(`${BASE}/${f.path}`, { redirect: 'manual' });
  const b = Buffer.from(await r.arrayBuffer());
  deployed.push({ path: f.path, status: r.status, same_sha256_as_local_build: sha(b) === f.sha256 });
}
const excluded = [];
for (const p of ['/api/debug', '/api/login', '/api/session', '/api/products', '/runtime/', '/runtime/vulnerable/chiqui.sqlite', '/legacy/', '/legacy/catalogo-liberaciones/data/releases.sqlite', '/apps/chiqui-market/src/app.php', '/apps/viapass/server.mjs', '/apps/chiqui-market/database/schema.sql', '/package.json', '/compose.yaml', '/docs/', '/.env', '/.git/config', '/scripts/lab.mjs', '/tests/labs.test.mjs']) {
  const r = await fetch(BASE + p, { redirect: 'manual' });
  const b = Buffer.from(await r.arrayBuffer());
  excluded.push({ path: p, status: r.status, bytes: b.length, looks_private: /<\?php|SQLite format 3|CREATE TABLE|import .* from 'node:/.test(b.toString('latin1')) });
}
const home = await fetch(BASE + '/');
const sec = Object.fromEntries(['content-security-policy', 'x-frame-options', 'x-content-type-options', 'referrer-policy', 'strict-transport-security'].map((h) => [h, home.headers.get(h)]));

const result = { paper: 'LC-INF-05', captured: started, finished: now(), build: { command: 'node scripts/build-preview.mjs (equivale a npm run build:preview)', exit: build.status, stdout: build.stdout.trim() }, output_files: files, scan, client_api_references: apiRefs, publish_config: cfg,
  deployment: { url: BASE, vercel_deployment: 'dpl_D6bVpyasVnAgE1Z2U9hV3ptzF8Hb (Production, creado 07/12/2026 08:00 -04:00, estado Ready; vinculado al commit 93a6733 por el estado de GitHub)', files: deployed, excluded_routes: excluded, home_security_headers: sec } };
console.log(JSON.stringify(save('EV-INF-05-001_build_y_despliegue.json', result)));
