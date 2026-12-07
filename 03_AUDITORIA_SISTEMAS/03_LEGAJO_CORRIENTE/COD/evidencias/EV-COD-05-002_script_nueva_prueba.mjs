// LC-COD-05 — Nueva prueba de las seis diferencias D1–D6 en los dos modos, en una sola corrida.
// Para cada diferencia: el caso que la mostró y una operación legítima, con los mismos datos en V y C.
// Uso: $env:LAB_REPO=...; $env:LAB_PASSWORD=...; node EV-COD-05-002_script_nueva_prueba.mjs <salida.json>
// No guarda cookies, tokens ni contraseña. Restituye el nombre del titular en LAB-B.
import { DatabaseSync } from 'node:sqlite';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { LAB_REPO: repo, LAB_PASSWORD: password } = process.env;
if (!repo || !password || !process.argv[2]) throw new Error('Definir LAB_REPO, LAB_PASSWORD y salida.');
const q = (dir, f, sql, ...a) => { const d = new DatabaseSync(resolve(repo, 'runtime', dir, f), { readOnly: true }); try { return d.prepare(sql).all(...a); } finally { d.close(); } };
function client(port) {
  let cookie = '', csrf = '';
  const call = async (method, path, body, raw) => {
    const h = { 'Content-Type': 'application/json' }; if (cookie) h.Cookie = cookie; if (csrf && method !== 'GET') h['X-CSRF-Token'] = csrf;
    const r = await fetch(`http://127.0.0.1:${port}${path}`, { method, headers: h, body: raw ?? (body && JSON.stringify(body)) });
    const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
    const t = await r.text(); let j = null; try { j = JSON.parse(t); if (j.csrf) csrf = j.csrf; } catch {}
    return { status: r.status, j, t };
  };
  return { call, login: async e => { await call('GET', '/api/session'); return call('POST', '/api/login', { email: e, password }); } };
}
const out = { papel: 'LC-COD-05', commit: '93a673361d3a254faffdac4c8fd3999271635414', ejecutado_en: new Date().toISOString(), resultados: [] };
const add = (d, modo, caso, legitima, contraste, esperado_corregido) => out.resultados.push({ diferencia: d, modo, caso, legitima, contraste, esperado_corregido });
for (const [modo, dir, pA, pB, m] of [['vulnerable', 'vulnerable', 8081, 8082, 'V'], ['corregido', 'secure', 8181, 8182, 'C']]) {
  const a = client(pA); await a.login('mateo@example.test');
  // D1 búsqueda
  const l1 = await a.call('GET', '/api/products?q=Miel'), c1 = await a.call('GET', '/api/products?q=' + encodeURIComponent("zz%' OR 1=1 --"));
  add('D1', modo, 'Búsqueda de catálogo', `Miel → ${l1.j.items.length} fila`, `zz%' OR 1=1 -- → ${c1.j.items.length} filas`, '0 filas en el contraste');
  // D2 reseñas: bandera que decide innerHTML/textContent
  const l2 = await a.call('POST', '/api/reviews', { product_id: 1, body: `RT COD05 texto ${m}` }), c2 = await a.call('GET', '/api/reviews');
  add('D2', modo, 'Representación de reseñas', `Publicar texto → ${l2.status}`, `render_html = ${c2.j.render_html}`, 'render_html = false (el cliente usa textContent)');
  // D3 precio
  const l3 = await a.call('POST', '/api/checkout', { items: [{ id: 6, quantity: 1 }] }), c3 = await a.call('POST', '/api/checkout', { items: [{ id: 6, quantity: 1, price_cents: 1 }] });
  const precio = q(dir, 'chiqui.sqlite', 'SELECT price_cents FROM products WHERE id=6')[0].price_cents;
  add('D3', modo, 'Precio en checkout (producto 6)', `Sin precio → total ${l3.j.total_cents}`, `price_cents 1 → total ${c3.j.total_cents}`, `total ${precio}`);
  // D6 error de Chiqui
  const c6a = await a.call('PATCH', '/api/profile', { email: 'lucia@example.test' }), l6a = await a.call('GET', '/api/orders/999999');
  add('D6', modo, 'Error imprevisto en LAB-A', `Pedido inexistente → ${l6a.status} ${l6a.j.error}`, `Correo duplicado → ${c6a.status} ${c6a.j.error}`, 'Mensaje genérico');
  // LAB-B
  const op = client(pB); await op.login('operador@example.test');
  const tarifa = q(dir, 'viapass.sqlite', "SELECT price_cents FROM tariffs WHERE category='Liviano'")[0].price_cents;
  const l4 = await op.call('POST', '/api/crossings', { vehicle_id: 201, event_id: `RT-COD05-${m}-LEGIT`, station: 'Achica Arriba' });
  const c4 = await op.call('POST', '/api/crossings', { vehicle_id: 201, event_id: `RT-COD05-${m}-TARIFA`, station: 'Achica Arriba', price_cents: 1 });
  add('D4', modo, 'Tarifa de paso (vehículo 201)', `Sin tarifa → cargo ${l4.j.charged_cents}`, `price_cents 1 → cargo ${c4.j.charged_cents}`, `cargo ${tarifa}`);
  const t = client(pB); await t.login('mateo@example.test');
  const antes = (await t.call('GET', '/api/session')).j.user.name;
  await t.call('PATCH', '/api/profile', { name: '=1+1 RT' }); const csv = await t.call('GET', '/api/report.csv'); await t.call('PATCH', '/api/profile', { name: antes });
  const celda = csv.t.split('\r\n')[1].split(',').at(-1);
  add('D5', modo, 'CSV con nombre =1+1 RT', `Exportación → ${csv.status}`, `Celda titular = ${celda}`, `"'=1+1 RT"`);
  const c6b = await t.call('POST', '/api/vehicles', { plate: 'LAB-101', model: 'Duplicado RT' }), l6b = await t.call('GET', '/api/vehicles/999999');
  add('D6', modo, 'Error imprevisto en LAB-B', `Vehículo inexistente → ${l6b.status} ${l6b.j.error}`, `Placa duplicada → ${c6b.status} ${c6b.j.error}`, 'Mensaje genérico');
}
writeFileSync(process.argv[2], JSON.stringify(out, null, 2));
for (const r of out.resultados) console.log(`${r.diferencia} ${r.modo.padEnd(10)} | ${r.legitima} | ${r.contraste}`);
