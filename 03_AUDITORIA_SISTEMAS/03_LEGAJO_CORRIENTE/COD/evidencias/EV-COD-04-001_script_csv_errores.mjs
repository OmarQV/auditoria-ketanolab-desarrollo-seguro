// LC-COD-04 — CSV y errores.
// B-04: en VíaPass el titular se nombra "=1+1 COD04", se exporta /api/report.csv y se guarda el archivo
//       tal cual (no se abre en una hoja de cálculo). Luego se restituye el nombre.
// A-04 / B-04e: entradas inválidas que provocan un error del servidor; se registra estado y mensaje.
// Uso: $env:LAB_REPO=...; $env:LAB_PASSWORD=...; node EV-COD-04-001_script_csv_errores.mjs <carpeta_salida>
// No guarda cookies, tokens ni contraseña.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { LAB_PASSWORD: password } = process.env;
const outDir = process.argv[2];
if (!password || !outDir) throw new Error('Definir LAB_PASSWORD y carpeta de salida.');
const commit = '93a673361d3a254faffdac4c8fd3999271635414';

function client(port) {
  let cookie = '', csrf = '';
  const raw = async (method, path, body, rawBody) => {
    const h = { 'Content-Type': 'application/json' }; if (cookie) h.Cookie = cookie; if (csrf && method !== 'GET') h['X-CSRF-Token'] = csrf;
    const r = await fetch(`http://127.0.0.1:${port}${path}`, { method, headers: h, body: rawBody ?? (body && JSON.stringify(body)) });
    const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
    const text = await r.text(); let json = null; try { json = JSON.parse(text); if (json.csrf) csrf = json.csrf; } catch {}
    return { status: r.status, contentType: r.headers.get('content-type'), text, json };
  };
  const pub = r => { const j = r.json ? Object.fromEntries(Object.entries(r.json).filter(([k]) => !/csrf/i.test(k))) : r.text; return { status: r.status, cuerpo: j }; };
  return { raw, pub, login: async email => { await raw('GET', '/api/session'); return raw('POST', '/api/login', { email, password }); } };
}

const resumen = [];
for (const [modo, pA, pB, m] of [['vulnerable', 8081, 8082, 'V'], ['corregido', 8181, 8182, 'C']]) {
  // B-04: exportación CSV con nombre que empieza por "=".
  {
    const c = client(pB); await c.login('mateo@example.test');
    const antes = (await c.raw('GET', '/api/session')).json.user.name;
    const cambio = await c.raw('PATCH', '/api/profile', { name: '=1+1 COD04' });
    const csv = await c.raw('GET', '/api/report.csv');
    writeFileSync(resolve(outDir, `B-04-${m}_viapass-movimientos.csv`), csv.text);
    const restaurar = await c.raw('PATCH', '/api/profile', { name: antes });
    const filas = csv.text.split('\r\n');
    const celdasTitular = filas.slice(1).map(f => f.split(',').at(-1));
    const rec = { papel: 'LC-COD-04', caso: `B-04-${m}`, sistema: 'LAB-B', modo, commit, ejecutado_en: new Date().toISOString(),
      nombre_original: antes, cambio_nombre: { status: cambio.status, nombre: cambio.json?.user?.name }, exportacion: { status: csv.status, content_type: csv.contentType, filas: filas.length, encabezado: filas[0], celdas_titular: celdasTitular },
      neutralizado: celdasTitular.every(x => x.startsWith(`"'=`)), restauracion: { status: restaurar.status, nombre: restaurar.json?.user?.name } };
    writeFileSync(resolve(outDir, `B-04-${m}.json`), JSON.stringify(rec, null, 2));
    resumen.push({ caso: rec.caso, csv_status: csv.status, celda: celdasTitular[0], neutralizado: rec.neutralizado });
  }
  // A-04: errores en Chiqui Market.
  {
    const c = client(pA); await c.login('mateo@example.test');
    const casos = [];
    casos.push({ id: 'json_malformado', peticion: 'PATCH /api/profile con cuerpo «{nombre:»', ...c.pub(await c.raw('PATCH', '/api/profile', null, '{nombre:')) });
    casos.push({ id: 'correo_duplicado', peticion: 'PATCH /api/profile con email de otra cuenta (lucia@example.test)', ...c.pub(await c.raw('PATCH', '/api/profile', { email: 'lucia@example.test' })) });
    casos.push({ id: 'pedido_inexistente', peticion: 'GET /api/orders/999999', ...c.pub(await c.raw('GET', '/api/orders/999999')) });
    const rec = { papel: 'LC-COD-04', caso: `A-04-${m}`, sistema: 'LAB-A', modo, commit, ejecutado_en: new Date().toISOString(), casos };
    writeFileSync(resolve(outDir, `A-04-${m}.json`), JSON.stringify(rec, null, 2));
    resumen.push({ caso: rec.caso, resultados: casos.map(x => `${x.id}: ${x.status} ${JSON.stringify(x.cuerpo)}`) });
  }
  // B-04e: errores en VíaPass.
  {
    const c = client(pB); await c.login('mateo@example.test');
    const casos = [];
    casos.push({ id: 'json_malformado', peticion: 'POST /api/vehicles con cuerpo «{placa:»', ...c.pub(await c.raw('POST', '/api/vehicles', null, '{placa:')) });
    casos.push({ id: 'placa_duplicada', peticion: 'POST /api/vehicles con placa existente LAB-101', ...c.pub(await c.raw('POST', '/api/vehicles', { plate: 'LAB-101', model: 'Duplicado COD04' })) });
    casos.push({ id: 'vehiculo_inexistente', peticion: 'GET /api/vehicles/999999', ...c.pub(await c.raw('GET', '/api/vehicles/999999')) });
    const rec = { papel: 'LC-COD-04', caso: `B-04e-${m}`, sistema: 'LAB-B', modo, commit, ejecutado_en: new Date().toISOString(), casos };
    writeFileSync(resolve(outDir, `B-04e-${m}.json`), JSON.stringify(rec, null, 2));
    resumen.push({ caso: rec.caso, resultados: casos.map(x => `${x.id}: ${x.status} ${JSON.stringify(x.cuerpo)}`) });
  }
}
writeFileSync(resolve(outDir, 'RESUMEN.json'), JSON.stringify(resumen, null, 2));
console.log(JSON.stringify(resumen, null, 1));
