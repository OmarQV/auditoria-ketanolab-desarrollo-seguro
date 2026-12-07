// LC-COD-01 — Entradas y persistencia. Ejecuta los casos sobre los laboratorios locales
// y guarda petición, respuesta y estado de la base antes/después en un JSON por caso.
// Uso (desde el repositorio documental, con los cuatro servidores levantados):
//   $env:LAB_REPO="C:\...\ketanolab-apps"; $env:LAB_PASSWORD="<contraseña sintética de la guía técnica>"
//   node 03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/COD/evidencias/LC-COD-01_ejecucion.mjs
// No guarda cookies, tokens CSRF ni la contraseña.
import { DatabaseSync } from 'node:sqlite';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = process.env.LAB_REPO;
const password = process.env.LAB_PASSWORD;
if (!repo || !password) throw new Error('Definir LAB_REPO y LAB_PASSWORD.');
const out = resolve(dirname(fileURLToPath(import.meta.url)), 'raw')  // luego renombrados a EV-COD-01-003..016;
mkdirSync(out, { recursive: true });

const ports = { 'LAB-A': { vulnerable: 8081, secure: 8181 }, 'LAB-B': { vulnerable: 8082, secure: 8182 } };
const dbFile = (sys, mode) => resolve(repo, 'runtime', mode, sys === 'LAB-A' ? 'chiqui.sqlite' : 'viapass.sqlite');
function sql(sys, mode, q, ...args) {
  const db = new DatabaseSync(dbFile(sys, mode), { readOnly: true });
  try { return db.prepare(q).all(...args); } finally { db.close(); }
}

class Client {
  constructor(sys, mode) { this.sys = sys; this.mode = mode; this.base = `http://127.0.0.1:${ports[sys][mode]}`; this.cookie = ''; this.csrf = ''; }
  async call(method, path, body) {
    const headers = { 'Content-Type': 'application/json' };
    if (this.cookie) headers.Cookie = this.cookie;
    if (this.csrf && method !== 'GET') headers['X-CSRF-Token'] = this.csrf;
    const res = await fetch(this.base + path, { method, headers, body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)) });
    const set = res.headers.get('set-cookie');
    if (set) this.cookie = set.split(';')[0];
    const text = await res.text(); let json; try { json = JSON.parse(text); } catch { json = text; }
    if (json && typeof json === 'object' && json.csrf) this.csrf = json.csrf;
    return { status: res.status, body: redact(json) };
  }
  async login(email) { await this.call('GET', '/api/session'); return this.call('POST', '/api/login', { email, password }); }
}
function redact(v) {
  if (Array.isArray(v)) return v.map(redact);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, /csrf|password|token|cookie/i.test(k) ? '[omitido]' : redact(x)]));
  return v;
}

const results = [];
async function caso(id, sys, mode, descripcion, fn) {
  const started = new Date().toISOString();
  const r = await fn(new Client(sys, mode));
  const rec = { caso: id, papel: 'LC-COD-01', sistema: sys, modo: mode, commit: '93a673361d3a254faffdac4c8fd3999271635414', ejecutado_en: started, descripcion, ...r };
  writeFileSync(resolve(out, `${id}.json`), JSON.stringify(rec, null, 2));
  results.push({ caso: id, sistema: sys, modo: mode, resumen: r.resumen });
}

for (const mode of ['vulnerable', 'secure']) {
  const m = mode === 'vulnerable' ? 'V' : 'C';

  // A-01: búsqueda de catálogo (GET /api/products?q=) — entrada que llega a una consulta SQL.
  await caso(`A-01-${m}`, 'LAB-A', mode, 'Término de búsqueda legítimo y término con sintaxis SQL', async c => {
    const legit = await c.call('GET', '/api/products?q=' + encodeURIComponent('Miel'));
    const payload = "zz%' OR 1=1 --";
    const contraste = await c.call('GET', '/api/products?q=' + encodeURIComponent(payload));
    const total = sql('LAB-A', mode, 'SELECT COUNT(*) AS n FROM products')[0].n;
    return { entradas: { legitima: 'Miel', contraste: payload }, legitima: { status: legit.status, nombres: legit.body.items?.map(i => i.name) }, contraste: { status: contraste.status, filas_devueltas: contraste.body.items?.length ?? null, error: contraste.body.error ?? null }, productos_en_base: total,
      resumen: `legítima ${legit.body.items?.length} fila(s); contraste ${contraste.body.items?.length ?? 'error'} de ${total}` };
  });

  // A-02: perfil (PATCH /api/profile) — entrada que se persiste en users.
  await caso(`A-02-${m}`, 'LAB-A', mode, 'Actualización de nombre válida y correo inválido; lectura del dato persistido', async c => {
    const login = await c.login('mateo@example.test');
    const antes = sql('LAB-A', mode, 'SELECT id,name,email FROM users WHERE id=2')[0];
    const nombre = `Mateo Demo COD01-${m}`;
    const valido = await c.call('PATCH', '/api/profile', { name: nombre });
    const trasValido = sql('LAB-A', mode, 'SELECT id,name,email FROM users WHERE id=2')[0];
    const invalido = await c.call('PATCH', '/api/profile', { name: nombre, email: 'no-es-un-correo' });
    const trasInvalido = sql('LAB-A', mode, 'SELECT id,name,email FROM users WHERE id=2')[0];
    const restaurar = await c.call('PATCH', '/api/profile', { name: antes.name });
    const final = sql('LAB-A', mode, 'SELECT id,name,email FROM users WHERE id=2')[0];
    return { login_status: login.status, antes, valido: { status: valido.status }, tras_valido: trasValido, invalido: { status: invalido.status, error: invalido.body.error }, tras_invalido: trasInvalido, restauracion: { status: restaurar.status }, final,
      resumen: `válido ${valido.status} (persistido=${trasValido.name === nombre}); inválido ${invalido.status} (sin cambio=${trasInvalido.email === antes.email})` };
  });

  // A-03: compra (POST /api/checkout) — cantidad que llega a stock, orders y order_items.
  await caso(`A-03-${m}`, 'LAB-A', mode, 'Cantidad inválida (0 y texto) y cantidad válida; conciliación de stock y pedido', async c => {
    await c.login('lucia@example.test');
    const stock = () => sql('LAB-A', mode, 'SELECT stock FROM products WHERE id=10')[0].stock;
    const pedidos = () => sql('LAB-A', mode, 'SELECT COUNT(*) AS n FROM orders')[0].n;
    const s0 = stock(), p0 = pedidos();
    const cero = await c.call('POST', '/api/checkout', { items: [{ id: 10, quantity: 0 }] });
    const texto = await c.call('POST', '/api/checkout', { items: [{ id: 10, quantity: 'uno' }] });
    const s1 = stock(), p1 = pedidos();
    const valido = await c.call('POST', '/api/checkout', { items: [{ id: 10, quantity: 1 }] });
    const s2 = stock(), p2 = pedidos();
    const detalle = valido.body.id ? sql('LAB-A', mode, 'SELECT o.id,o.user_id,o.total_cents,i.product_id,i.quantity,i.price_cents FROM orders o JOIN order_items i ON i.order_id=o.id WHERE o.id=?', valido.body.id) : [];
    return { stock_inicial: s0, pedidos_iniciales: p0, cantidad_cero: { status: cero.status, error: cero.body.error }, cantidad_texto: { status: texto.status, error: texto.body.error }, tras_invalidos: { stock: s1, pedidos: p1 }, valido: { status: valido.status, body: valido.body }, tras_valido: { stock: s2, pedidos: p2 }, pedido_persistido: detalle,
      resumen: `inválidos ${cero.status}/${texto.status} sin cambio=${s1 === s0 && p1 === p0}; válido ${valido.status}, stock ${s0}->${s2}, pedidos ${p0}->${p2}` };
  });

  // B-01: alta de vehículo (POST /api/vehicles) — placa y modelo que se persisten en vehicles.
  await caso(`B-01-${m}`, 'LAB-B', mode, 'Placa ficticia válida y placa con sintaxis SQL; lectura de vehicles', async c => {
    await c.login('mateo@example.test');
    const n = () => sql('LAB-B', mode, 'SELECT COUNT(*) AS n FROM vehicles')[0].n;
    const n0 = n();
    const placa = `LAB-C01${m}`;
    const valido = await c.call('POST', '/api/vehicles', { plate: placa.toLowerCase(), model: 'Modelo de prueba COD01' });
    const n1 = n();
    const persistido = sql('LAB-B', mode, 'SELECT id,user_id,plate,model,category FROM vehicles WHERE plate=?', placa);
    const payload = "LAB-X'); DROP TABLE vehicles;--";
    const invalido = await c.call('POST', '/api/vehicles', { plate: payload, model: 'Modelo' });
    const n2 = n();
    return { vehiculos_iniciales: n0, valido: { status: valido.status, entrada: placa.toLowerCase() }, persistido, tras_valido: n1, invalido: { status: invalido.status, entrada: payload, error: invalido.body.error }, tras_invalido: n2,
      resumen: `válido ${valido.status} (normalizada a ${persistido[0]?.plate}); inválido ${invalido.status}; vehículos ${n0}->${n1}->${n2}` };
  });

  // B-02: recarga ficticia (POST /api/topups) — importe que llega a users.balance_cents y ledger.
  await caso(`B-02-${m}`, 'LAB-B', mode, 'Importe válido e importes inválidos (texto, fuera de rango, decimal)', async c => {
    await c.login('mateo@example.test');
    const st = () => ({ saldo: sql('LAB-B', mode, 'SELECT balance_cents FROM users WHERE id=2')[0].balance_cents, movimientos: sql('LAB-B', mode, 'SELECT COUNT(*) AS n FROM ledger WHERE user_id=2')[0].n });
    const e0 = st();
    const inval = [];
    for (const a of ['mil', 500, 50001, 1000.5]) { const r = await c.call('POST', '/api/topups', { amount_cents: a }); inval.push({ entrada: a, status: r.status, error: r.body.error }); }
    const e1 = st();
    const valido = await c.call('POST', '/api/topups', { amount_cents: 1000 });
    const e2 = st();
    const mov = sql('LAB-B', mode, "SELECT amount_cents,kind FROM ledger WHERE user_id=2 ORDER BY id DESC LIMIT 1");
    return { estado_inicial: e0, invalidos: inval, tras_invalidos: e1, valido: { status: valido.status, entrada: 1000 }, tras_valido: e2, ultimo_movimiento: mov,
      resumen: `inválidos ${inval.map(i => i.status).join('/')} sin cambio=${JSON.stringify(e1) === JSON.stringify(e0)}; válido ${valido.status}, saldo ${e0.saldo}->${e2.saldo}` };
  });

  // B-03: login (POST /api/login) — correo que llega a la consulta de autenticación.
  await caso(`B-03-${m}`, 'LAB-B', mode, 'Correo legítimo y correo con sintaxis SQL en la consulta de login', async c => {
    const legit = await c.login('mateo@example.test');
    const c2 = new Client('LAB-B', mode);
    await c2.call('GET', '/api/session');
    const payload = "' OR 1=1 --";
    const contraste = await c2.call('POST', '/api/login', { email: payload, password: 'cualquiera' });
    return { legitima: { status: legit.status, usuario: legit.body.user?.email }, contraste: { status: contraste.status, entrada: payload, error: contraste.body.error },
      resumen: `legítimo ${legit.status}; contraste ${contraste.status}` };
  });
}
writeFileSync(resolve(out, 'RESUMEN.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
