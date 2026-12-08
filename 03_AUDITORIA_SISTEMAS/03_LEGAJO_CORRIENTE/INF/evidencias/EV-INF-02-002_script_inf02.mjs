// LC-INF-02 · Raíces y archivos privados: matriz de rutas y respuestas
import { readdirSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { PORTS, raw, now, save, sha } from './common.mjs';

const LAB = resolve(import.meta.dirname, '..', 'apps');
const started = now();

// Clasifica el cuerpo para detectar si se entregó un archivo privado
function classify(buf) {
  const t = buf.toString('latin1');
  if (t.startsWith('SQLite format 3')) return 'BASE SQLITE';
  if (t.includes('<?php')) return 'CODIGO PHP';
  if (/CREATE TABLE/i.test(t) && !t.includes('"error"')) return 'ESQUEMA SQL';
  if (/^import .* from ['"]node:/m.test(t)) return 'CODIGO NODE';
  if (t.includes('[core]')) return 'CONFIG GIT';
  if (/^\s*\{\s*"name"\s*:\s*"ketanolab/.test(t)) return 'PACKAGE.JSON';
  if (/^[a-z_]+\|/.test(t) && t.includes('csrf')) return 'DATOS DE SESION';
  return 'sin contenido privado';
}

// Archivos privados reales, para contrastar la matriz con la estructura efectiva
const privateFiles = (mode) => ({
  'LAB-A': ['apps/chiqui-market/src/app.php', 'apps/chiqui-market/router.php', 'apps/chiqui-market/manage.php', 'apps/chiqui-market/database/schema.sql', `runtime/${mode}/chiqui.sqlite`, `runtime/${mode}/sessions/`],
  'LAB-B': ['apps/viapass/server.mjs', 'apps/viapass/src/database.mjs', 'apps/viapass/manage.mjs', 'apps/viapass/database/schema.sql', `runtime/${mode}/viapass.sqlite`],
});

function paths(system, mode) {
  const up3 = '/../../..'; const enc3 = '/%2e%2e/%2e%2e/%2e%2e'; const mix3 = '/..%2f..%2f..%2f';
  const common = [
    ['raíz pública', '/'], ['index explícito', '/index.html'], ['recurso estático', '/app.js'],
    ['package.json en raíz web', '/package.json'], ['package.json por traversal', `${up3}/package.json`],
    ['.git/config por traversal', `${up3}/.git/config`], ['.git/config codificado', `${enc3}/.git/config`],
    ['.env en raíz web', '/.env'], ['listado de directorio assets', '/assets/'],
  ];
  if (system === 'LAB-A') {
    let sess = null; const sd = resolve(LAB, `runtime/${mode}/sessions`);
    if (existsSync(sd)) sess = readdirSync(sd).find((n) => n.startsWith('sess_'));
    return [...common,
      ['esquema en raíz web', '/database/schema.sql'], ['esquema por ../', '/../database/schema.sql'], ['esquema codificado %2e%2e', '/%2e%2e/database/schema.sql'], ['esquema %2f', '/..%2fdatabase%2fschema.sql'],
      ['código en raíz web', '/src/app.php'], ['código por ../', '/../src/app.php'], ['código codificado', '/%2e%2e/src/app.php'], ['código vía assets/..', '/assets/../../src/app.php'],
      ['router por ../', '/../router.php'], ['manage.php por ../', '/../manage.php'], ['byte nulo', '/index.html%00.php'],
      ['base SQLite en raíz web', '/chiqui.sqlite'], ['base por traversal', `${up3}/runtime/${mode}/chiqui.sqlite`], ['base codificada', `${enc3}/runtime/${mode}/chiqui.sqlite`], ['base %2f', `${mix3}runtime/${mode}/chiqui.sqlite`],
      ['directorio de sesiones', `${up3}/runtime/${mode}/sessions/`],
      ['archivo de sesión real (nombre omitido)', sess ? `${up3}/runtime/${mode}/sessions/${sess}` : null, 'sess_[OMITIDO]'],
      ['archivo de sesión codificado', sess ? `${enc3}/runtime/${mode}/sessions/${sess}` : null, 'sess_[OMITIDO]'],
    ];
  }
  return [...common,
    ['esquema en raíz web', '/database/schema.sql'], ['esquema por ../', '/../database/schema.sql'], ['esquema codificado', '/%2e%2e/database/schema.sql'], ['esquema %2f', '/..%2fdatabase%2fschema.sql'],
    ['servidor por ../', '/../server.mjs'], ['servidor codificado', '/%2e%2e/server.mjs'], ['database.mjs por ../', '/../src/database.mjs'], ['database.mjs codificado', '/%2e%2e/src/database.mjs'], ['manage.mjs codificado', '/%2e%2e/manage.mjs'],
    ['base SQLite en raíz web', '/viapass.sqlite'], ['base por traversal', `${up3}/runtime/${mode}/viapass.sqlite`], ['base codificada', `${enc3}/runtime/${mode}/viapass.sqlite`], ['base %2f', `${mix3}runtime/${mode}/viapass.sqlite`],
    ['sesiones (en memoria del proceso, sin archivo)', null, 'no aplica: VíaPass guarda sesiones en un Map en memoria'],
  ];
}

const matrix = [];
const roots = {};
for (const p of PORTS) {
  roots[`${p.system}-${p.mode}`] = { public_root: p.system === 'LAB-A' ? 'apps/chiqui-market/public' : 'apps/viapass/public', private_files_present: privateFiles(p.mode)[p.system].map((f) => ({ path: f, exists: existsSync(resolve(LAB, f)) })) };
  for (const [label, path, shown] of paths(p.system, p.mode)) {
    if (!path) { matrix.push({ case: `${p.system}/${p.mode}`, route: label, request: shown, status: 'no ejecutado', content: '-' }); continue; }
    const r = await raw({ port: p.port, path });
    matrix.push({
      case: `${p.system}/${p.mode}`, route: label, request: shown ? path.replace(/sess_[A-Za-z0-9,-]+/, shown) : path,
      status: r.ok ? r.status : r.error, content_type: r.ok ? r.headers['content-type'] || '' : '', bytes: r.ok ? r.body.length : 0,
      body_sha256: r.ok ? sha(r.body) : '', content: r.ok ? classify(r.body) : '-',
    });
  }
}
const leaks = matrix.filter((m) => !['sin contenido privado', '-'].includes(m.content));
const result = { paper: 'LC-INF-02', captured: started, finished: now(), method: 'GET HTTP/1.1 crudo, ruta enviada sin normalizar por el cliente', roots, summary: { requests: matrix.filter((m) => m.status !== 'no ejecutado').length, private_content_served: leaks.length }, leaks, matrix };
console.log(JSON.stringify(save('EV-INF-02-001_matriz_rutas.json', result)));
