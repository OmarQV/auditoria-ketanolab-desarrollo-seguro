// LC-COD-03 — Precios y tarifas. Para cada sistema y modo: primero una operación legítima,
// luego la misma operación cambiando solo el precio o la tarifa en la petición.
// Registra la respuesta, el valor autorizado en la base y lo persistido (pedido, ítem, paso, ledger, saldo).
// Uso: $env:LAB_REPO=...; $env:LAB_PASSWORD=...; node EV-COD-03-001_script_precios_tarifas.mjs <carpeta_salida>
// No guarda cookies, tokens ni contraseña.
import { DatabaseSync } from 'node:sqlite';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { LAB_REPO: repo, LAB_PASSWORD: password } = process.env;
const outDir = process.argv[2];
if (!repo || !password || !outDir) throw new Error('Definir LAB_REPO, LAB_PASSWORD y carpeta de salida.');
const commit = '93a673361d3a254faffdac4c8fd3999271635414';
const db = (dir, f) => new DatabaseSync(resolve(repo, 'runtime', dir, f), { readOnly: true });
const q = (dir, f, sql, ...a) => { const d = db(dir, f); try { return d.prepare(sql).all(...a); } finally { d.close(); } };

function client(port) {
  let cookie = '', csrf = '';
  const call = async (method, path, body) => {
    const h = { 'Content-Type': 'application/json' }; if (cookie) h.Cookie = cookie; if (csrf && method !== 'GET') h['X-CSRF-Token'] = csrf;
    const r = await fetch(`http://127.0.0.1:${port}${path}`, { method, headers: h, body: body && JSON.stringify(body) });
    const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
    const j = await r.json(); if (j.csrf) csrf = j.csrf;
    const { csrf: _c, ...pub } = j; return { status: r.status, body: pub };
  };
  return { call, login: async email => { await call('GET', '/api/session'); return call('POST', '/api/login', { email, password }); } };
}

const resumen = [];
for (const [modo, dir, pA, pB, m] of [['vulnerable', 'vulnerable', 8081, 8082, 'V'], ['corregido', 'secure', 8181, 8182, 'C']]) {
  // LAB-A: producto 4 (Miel de altura), cantidad 1. Legítimo sin price_cents en la petición y alterado con price_cents=1.
  {
    const c = client(pA); const login = await c.login('mateo@example.test');
    const autorizado = q(dir, 'chiqui.sqlite', 'SELECT id,name,price_cents,stock FROM products WHERE id=4')[0];
    const legit = await c.call('POST', '/api/checkout', { items: [{ id: 4, quantity: 1 }] });
    const legitDb = q(dir, 'chiqui.sqlite', 'SELECT o.id,o.user_id,o.total_cents,i.product_id,i.quantity,i.price_cents FROM orders o JOIN order_items i ON i.order_id=o.id WHERE o.id=?', legit.body.id ?? -1);
    const alter = await c.call('POST', '/api/checkout', { items: [{ id: 4, quantity: 1, price_cents: 1 }] });
    const alterDb = q(dir, 'chiqui.sqlite', 'SELECT o.id,o.user_id,o.total_cents,i.product_id,i.quantity,i.price_cents FROM orders o JOIN order_items i ON i.order_id=o.id WHERE o.id=?', alter.body.id ?? -1);
    const despues = q(dir, 'chiqui.sqlite', 'SELECT price_cents,stock FROM products WHERE id=4')[0];
    const rec = { papel: 'LC-COD-03', caso: `A-03-${m}`, sistema: 'LAB-A', modo, commit, ejecutado_en: new Date().toISOString(), login_status: login.status,
      producto_autorizado: autorizado, legitima: { peticion: { items: [{ id: 4, quantity: 1 }] }, respuesta: legit, persistido: legitDb },
      alterada: { peticion: { items: [{ id: 4, quantity: 1, price_cents: 1 }] }, respuesta: alter, persistido: alterDb }, producto_despues: despues,
      diferencia_centavos: alterDb[0] ? autorizado.price_cents - alterDb[0].total_cents : null };
    writeFileSync(resolve(outDir, `A-03-${m}.json`), JSON.stringify(rec, null, 2));
    resumen.push({ caso: rec.caso, legitima_total: legitDb[0]?.total_cents, alterada_status: alter.status, alterada_total: alterDb[0]?.total_cents ?? null, autorizado: autorizado.price_cents, stock: `${autorizado.stock}->${despues.stock}` });
  }
  // LAB-B: operador registra pasos del vehículo 201 (titular Mateo). Legítimo sin price_cents; alterado con price_cents=1.
  {
    const c = client(pB); const login = await c.login('operador@example.test');
    const veh = q(dir, 'viapass.sqlite', 'SELECT id,user_id,category FROM vehicles WHERE id=201')[0];
    const tarifa = q(dir, 'viapass.sqlite', 'SELECT category,price_cents FROM tariffs WHERE category=?', veh.category)[0];
    const saldo = () => q(dir, 'viapass.sqlite', 'SELECT balance_cents FROM users WHERE id=?', veh.user_id)[0].balance_cents;
    const s0 = saldo();
    const evL = `AUD-COD03-${m}-LEGIT`, evA = `AUD-COD03-${m}-TARIFA`;
    const legit = await c.call('POST', '/api/crossings', { vehicle_id: 201, event_id: evL, station: 'Achica Arriba' });
    const s1 = saldo();
    const alter = await c.call('POST', '/api/crossings', { vehicle_id: 201, event_id: evA, station: 'Achica Arriba', price_cents: 1 });
    const s2 = saldo();
    const pasos = q(dir, 'viapass.sqlite', 'SELECT event_id,vehicle_id,user_id,charged_cents FROM crossings WHERE event_id IN (?,?) ORDER BY id', evL, evA);
    const ledger = q(dir, 'viapass.sqlite', 'SELECT reference,amount_cents,kind FROM ledger WHERE reference IN (?,?) ORDER BY id', evL, evA);
    const rec = { papel: 'LC-COD-03', caso: `B-03-${m}`, sistema: 'LAB-B', modo, commit, ejecutado_en: new Date().toISOString(), login_status: login.status, rol: 'operator',
      vehiculo: veh, tarifa_autorizada: tarifa, saldo_titular: { inicial: s0, tras_legitimo: s1, tras_alterado: s2 },
      legitima: { peticion: { vehicle_id: 201, event_id: evL, station: 'Achica Arriba' }, respuesta: legit },
      alterada: { peticion: { vehicle_id: 201, event_id: evA, station: 'Achica Arriba', price_cents: 1 }, respuesta: alter },
      pasos_persistidos: pasos, movimientos_ledger: ledger };
    writeFileSync(resolve(outDir, `B-03-${m}.json`), JSON.stringify(rec, null, 2));
    resumen.push({ caso: rec.caso, tarifa: tarifa.price_cents, legitimo_cobro: legit.body.charged_cents, alterado_status: alter.status, alterado_cobro: alter.body.charged_cents ?? null, saldo: `${s0}->${s1}->${s2}` });
  }
}
writeFileSync(resolve(outDir, 'RESUMEN.json'), JSON.stringify(resumen, null, 2));
console.log(JSON.stringify(resumen, null, 1));
