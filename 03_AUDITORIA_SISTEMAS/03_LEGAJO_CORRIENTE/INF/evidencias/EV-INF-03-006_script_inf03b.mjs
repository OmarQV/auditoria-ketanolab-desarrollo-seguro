// LC-INF-03 · complemento: divulgación de versión (ASVS 13.4.6) y método TRACE (ASVS 13.4.4)
import { PORTS, raw, now, save, sha } from './common.mjs';
const out = [];
for (const p of PORTS) {
  const g = await raw({ port: p.port, path: '/' });
  const t = await raw({ port: p.port, path: '/', method: 'TRACE', headers: { 'X-Prueba-Trace': 'INF-03' } });
  out.push({ system: p.system, mode: p.mode, port: p.port,
    get_version_headers: { 'x-powered-by': g.headers['x-powered-by'] ?? null, server: g.headers['server'] ?? null },
    trace: { status: t.status, content_type: t.headers['content-type'] ?? null, bytes: t.body.length, echoes_request_headers: t.body.toString().includes('X-Prueba-Trace'), body_sha256: sha(t.body), same_as_GET_body: sha(t.body) === sha(g.body) } });
}
console.log(JSON.stringify(save('EV-INF-03-004_version_y_trace.json', { paper: 'LC-INF-03', captured: now(), php_ini_note: 'php.ini de la instalación copiado de php.ini-development sin cambiar expose_php (valor por defecto On)', results: out })));
console.log(JSON.stringify(out.map(o=>[o.system,o.mode,o.get_version_headers['x-powered-by'],o.trace.status,o.trace.echoes_request_headers,o.trace.same_as_GET_body])));
