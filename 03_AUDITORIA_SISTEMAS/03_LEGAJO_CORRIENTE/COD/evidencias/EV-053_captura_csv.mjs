// Evidencia EV-COD-04-012: captura del CSV exportado por VíaPass en ambos modos.
// Uso: node EV-COD-04-012_captura_csv.mjs
// No guarda cookies, tokens ni contraseñas. Solo escribe el CSV y un resumen JSON.

const targets = [
  {
    mode: 'vulnerable',
    base: 'http://127.0.0.1:8082',
    login: { email: 'mateo@example.test', password: 'Practica-2026!' },
    crossing: { vehicle_id: 201, event_id: 'AUD-CSV-V-001', station: '=1+1' },
    csv: new URL('./EV-COD-04-013_LAB-B_vulnerable.csv', import.meta.url)
  },
  {
    mode: 'corregido',
    base: 'http://127.0.0.1:8182',
    login: { email: 'operador@example.test', password: 'Practica-2026!' },
    crossing: { vehicle_id: 201, event_id: 'AUD-CSV-C-001', station: '=1+1' },
    csv: new URL('./EV-COD-04-014_LAB-B_corregido.csv', import.meta.url)
  }
];

function cookieFrom(response, previous = '') {
  const jar = new Map();
  for (const part of previous.split(';').map(v => v.trim()).filter(Boolean)) {
    const [k, ...v] = part.split('=');
    jar.set(k, v.join('='));
  }
  const setCookies = response.headers.getSetCookie ? response.headers.getSetCookie() : [];
  for (const raw of setCookies) {
    const pair = raw.split(';')[0];
    const [k, ...v] = pair.split('=');
    jar.set(k, v.join('='));
  }
  return [...jar.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
}

async function json(response) {
  const text = await response.text();
  try { return JSON.parse(text); } catch { return { raw: text }; }
}

for (const target of targets) {
  let cookie = '';
  let response = await fetch(`${target.base}/api/session`);
  cookie = cookieFrom(response, cookie);
  let session = await json(response);

  response = await fetch(`${target.base}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': session.csrf, Cookie: cookie },
    body: JSON.stringify(target.login)
  });
  cookie = cookieFrom(response, cookie);
  const login = await json(response);

  response = await fetch(`${target.base}/api/session`, { headers: { Cookie: cookie } });
  cookie = cookieFrom(response, cookie);
  session = await json(response);

  response = await fetch(`${target.base}/api/crossings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': session.csrf, Cookie: cookie },
    body: JSON.stringify(target.crossing)
  });
  const crossing = await json(response);

  if (target.mode === 'corregido') {
    response = await fetch(`${target.base}/api/session`, { headers: { Cookie: cookie } });
    cookie = cookieFrom(response, cookie);
    session = await json(response);
    response = await fetch(`${target.base}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': session.csrf, Cookie: cookie },
      body: JSON.stringify({ email: 'mateo@example.test', password: 'Practica-2026!' })
    });
    cookie = cookieFrom(response, cookie);
  }

  response = await fetch(`${target.base}/api/report.csv`, { headers: { Cookie: cookie } });
  const csv = await response.text();
  const { writeFileSync } = await import('node:fs');
  writeFileSync(target.csv, csv, 'utf8');

  console.log(JSON.stringify({
    mode: target.mode,
    login_status: login.user ? 200 : 'sin usuario',
    crossing_status: crossing.id ? 201 : 'sin id',
    crossing,
    csv_status: response.status,
    csv_first_lines: csv.split(/\r?\n/).slice(0, 3)
  }, null, 2));
}
