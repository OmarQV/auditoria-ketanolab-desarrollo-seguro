// LC-INF-01 · Escucha y exposición
import { execFileSync, spawn } from 'node:child_process';
import { networkInterfaces } from 'node:os';
import { resolve } from 'node:path';
import { PORTS, raw, now, save, safeHeaders } from './common.mjs';

const LAB = resolve(import.meta.dirname, '..', 'apps');
const PHP = process.env.PHP_BIN;
const scrub = (s) => String(s).replaceAll(LAB, '<ketanolab-apps>').replaceAll(LAB.replaceAll('\\', '/'), '<ketanolab-apps>')
  .replace(/C:[\\/]Users[\\/][^\\/]+[\\/]AppData[\\/]Local[\\/]Microsoft[\\/]WinGet[\\/]Packages[\\/][^\\/"]+/gi, '<php-8.4-winget>')
  .replace(/C:[\\/]Program Files[\\/]nodejs/gi, '<nodejs>');

const started = now();
// 1) Sockets en escucha para los puertos del laboratorio
const ns = execFileSync('netstat', ['-ano', '-p', 'TCP'], { encoding: 'utf8' }) + execFileSync('netstat', ['-ano', '-p', 'TCPv6'], { encoding: 'utf8' });
const listening = ns.split(/\r?\n/).filter((l) => /LISTEN/i.test(l) && /:(8081|8082|8181|8182)\s/.test(l)).map((l) => l.trim().split(/\s+/))
  .map(([proto, local, remote, state, pid]) => ({ proto, local, state, pid: Number(pid) }));
const pids = [...new Set(listening.map((l) => l.pid))];
const ps = JSON.parse(execFileSync('powershell', ['-NoProfile', '-Command',
  `Get-CimInstance Win32_Process -Filter "ProcessId=${pids.join(' OR ProcessId=')}" | ForEach-Object { [pscustomobject]@{pid=$_.ProcessId; ppid=$_.ParentProcessId; name=$_.Name; commandLine=$_.CommandLine} } | ConvertTo-Json`], { encoding: 'utf8' }));
const procs = (Array.isArray(ps) ? ps : [ps]).map((p) => ({ ...p, commandLine: scrub(p.commandLine) }));

// 2) Pruebas de acceso: loopback, nombre localhost, IP de la red local, IPv6 loopback y cabecera Host ajena
const lan = Object.values(networkInterfaces()).flat().find((i) => i.family === 'IPv4' && !i.internal)?.address;
const access = [];
for (const p of PORTS) {
  const tries = [
    { via: '127.0.0.1', host: '127.0.0.1' },
    { via: 'localhost (Host: localhost)', host: '127.0.0.1', headers: { Host: `localhost:${p.port}` } },
    { via: '[::1] (IPv6 loopback)', host: '::1' },
    { via: 'IP de red local [IP LAN]', host: lan },
    { via: 'Host ajeno (Host: lab.example.test)', host: '127.0.0.1', headers: { Host: 'lab.example.test' } },
  ];
  for (const t of tries) {
    const r = await raw({ host: t.host, port: p.port, path: '/api/session', headers: t.headers || {} });
    let mode = null; try { mode = JSON.parse(r.body.toString()).mode; } catch {}
    access.push({ system: p.system, mode: p.mode, port: p.port, via: t.via, result: r.ok ? r.status : `sin conexión (${r.error})`, reported_mode: mode, body_excerpt: r.ok && r.status !== 200 ? r.body.toString().slice(0, 80) : undefined });
  }
}

// 3) Activación explícita: arrancar en modo vulnerable SIN LAB_ALLOW_VULNERABLE en puertos auxiliares
const baseEnv = { ...process.env }; delete baseEnv.LAB_ALLOW_VULNERABLE;
function runFor(cmd, args, env, ms) {
  return new Promise((res) => {
    const c = spawn(cmd, args, { cwd: LAB, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = ''; c.stdout.on('data', (d) => (out += d)); c.stderr.on('data', (d) => (out += d));
    const t = setTimeout(() => { c.kill(); res({ exited: false, out }); }, ms);
    c.on('exit', (code) => { clearTimeout(t); res({ exited: true, code, out }); });
  });
}
const activation = [];
// LAB-B: el proceso debe negarse a iniciar
for (const [label, extra] of [['vulnerable sin LAB_ALLOW_VULNERABLE', { LAB_MODE: 'vulnerable' }], ['vulnerable con NODE_ENV=production', { LAB_MODE: 'vulnerable', LAB_ALLOW_VULNERABLE: '1', NODE_ENV: 'production' }]]) {
  const r = await runFor(process.execPath, ['apps/viapass/server.mjs'], { ...baseEnv, ...extra, PORT: '8092', LAB_DB_PATH: resolve(LAB, 'runtime/inf01-tmp/viapass.sqlite') }, 4000);
  const probe = await raw({ port: 8092, path: '/api/session' });
  activation.push({ system: 'LAB-B', case: label, process_exited: r.exited, exit_code: r.code, message: scrub((r.out.match(/Error: [^\n]+/) || [''])[0]), port_8092: probe.ok ? probe.status : `sin conexión (${probe.error})` });
}
// LAB-A: el servidor PHP arranca, pero el router debe responder 503 sin activación explícita
for (const [label, extra] of [['vulnerable sin LAB_ALLOW_VULNERABLE', { LAB_MODE: 'vulnerable' }], ['vulnerable con NODE_ENV=production', { LAB_MODE: 'vulnerable', LAB_ALLOW_VULNERABLE: '1', NODE_ENV: 'production' }]]) {
  const c = spawn(PHP, ['-S', '127.0.0.1:8091', '-t', 'apps/chiqui-market/public', 'apps/chiqui-market/router.php'], { cwd: LAB, env: { ...baseEnv, ...extra, LAB_DB_PATH: resolve(LAB, 'runtime/inf01-tmp/chiqui.sqlite') }, stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 1200));
  const probe = await raw({ port: 8091, path: '/api/session' });
  c.kill(); await new Promise((r) => setTimeout(r, 500));
  activation.push({ system: 'LAB-A', case: label, port_8091: probe.ok ? probe.status : `sin conexión (${probe.error})`, body: probe.ok ? probe.body.toString().slice(0, 80) : undefined });
}

// 4) Configuración declarada (lectura de código: interfaz y guardas)
const declared = {
  'scripts/lab.mjs': 'php -S 127.0.0.1:<puerto>; LAB_ALLOW_VULNERABLE=1 solo con --mode=vulnerable; puertos 8081/8082 vulnerable y 8181/8182 corregido',
  'apps/viapass/server.mjs': "host = LAB_CONTAINER==='1' ? '0.0.0.0' : '127.0.0.1'; aborta si VERCEL o NODE_ENV=production; aborta si vulnerable sin LAB_ALLOW_VULNERABLE=1; 403 si Host no es localhost/127.0.0.1/[::1] o el par remoto no es loopback (fuera de contenedor)",
  'apps/chiqui-market/router.php': '503 si VERCEL o NODE_ENV=production; 503 si vulnerable sin LAB_ALLOW_VULNERABLE=1; 403 si Host no es local o REMOTE_ADDR no es loopback (fuera de contenedor)',
  'compose.yaml': 'publica 127.0.0.1:8081/8082 (lab) y 127.0.0.1:8181/8182 (secure); dentro del contenedor escucha 0.0.0.0 con LAB_CONTAINER=1',
};

const result = { paper: 'LC-INF-01', captured: started, finished: now(), installation: 'nativa (npm run lab / npm run secure), Windows 11 x64', listening, processes: procs, access, activation, declared };
console.log(JSON.stringify(save('EV-INF-01-001_escucha_y_acceso.json', result)));
