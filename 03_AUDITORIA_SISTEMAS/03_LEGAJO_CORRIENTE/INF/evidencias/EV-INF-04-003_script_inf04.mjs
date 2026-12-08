// LC-INF-04 · Configuración del ambiente
import { execFileSync, spawnSync } from 'node:child_process';
import { readdirSync, statSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { userInfo } from 'node:os';
import { PORTS, raw, now, save, login, api } from './common.mjs';

const LAB = resolve(import.meta.dirname, '..', 'apps');
const PHP = process.env.PHP_BIN;
const me = userInfo().username;
const scrub = (s) => String(s).replaceAll(me, '[usuario-local]').replaceAll(LAB, '<ketanolab-apps>');
const ps = (cmd) => execFileSync('powershell', ['-NoProfile', '-Command', cmd], { encoding: 'utf8' }).trim();
const started = now();

// 1) Versiones efectivas de la instalación nativa
const git = (a) => spawnSync('git', a, { cwd: LAB, encoding: 'utf8' }).stdout.trim();
const phpInfo = JSON.parse(spawnSync(PHP, ['-r', "echo json_encode(['php'=>PHP_VERSION,'ini'=>php_ini_loaded_file()?'php.ini propio con extension=pdo_sqlite':'sin php.ini','pdo'=>PDO::getAvailableDrivers(),'sqlite'=>(new PDO('sqlite::memory:'))->query('select sqlite_version()')->fetchColumn()]);"], { encoding: 'utf8' }).stdout);
const versions = { commit: git(['rev-parse', 'HEAD']), working_tree_changes: git(['status', '--porcelain']) || '(ninguno)', node: process.version, php: phpInfo, php_origen: 'winget PHP.PHP.NTS.8.4 (windows.php.net), instalado el 07/12/2026 para esta prueba', os: ps('(Get-CimInstance Win32_OperatingSystem).Caption + " " + (Get-CimInstance Win32_OperatingSystem).Version') };

// 2) Procesos: titular y privilegios
const pids = execFileSync('netstat', ['-ano', '-p', 'TCP'], { encoding: 'utf8' }).split(/\r?\n/).filter((l) => /LISTEN/.test(l) && /:(8081|8082|8181|8182)\s/.test(l)).map((l) => { const c = l.trim().split(/\s+/); return { local: c[1], pid: Number(c[4]) }; });
const processes = pids.map(({ local, pid }) => {
  const owner = ps(`$p=Get-CimInstance Win32_Process -Filter "ProcessId=${pid}"; $o=Invoke-CimMethod -InputObject $p -MethodName GetOwner; "$($o.Domain)\\$($o.User)|$($p.Name)"`);
  const [acct, name] = owner.split('|');
  return { local, pid, name, owner: scrub(acct) };
});
const elevated = ps('([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)');
const adminMember = ps(`(Get-LocalGroupMember -SID S-1-5-32-544 -ErrorAction SilentlyContinue | Where-Object { $_.Name -like '*\\${me}' }) -ne $null`);

// 3) Configuración declarada (scripts/lab.mjs) frente a la efectiva (respuesta /api/session)
const declared = { LAB_MODE: 'secure | vulnerable según --mode', LAB_ALLOW_VULNERABLE: "'1' solo en modo vulnerable; '0' en corregido", LAB_DB_PATH: 'runtime/<modo>/<app>.sqlite', PORT: 'VíaPass: 8082 / 8182 (PHP recibe el puerto en la línea de comandos)', secretos: 'ninguna variable secreta; no existe .env en el repositorio' };
const effective = [];
for (const p of PORTS) { const r = await raw({ port: p.port, path: '/api/session' }); const j = JSON.parse(r.body.toString()); effective.push({ port: p.port, expected: `${p.system}/${p.mode}`, reported: `${j.system}/${j.mode}` }); }

// 4) Separación de datos por modo: archivos y permisos
const files = {};
for (const mode of ['vulnerable', 'secure']) {
  const dir = resolve(LAB, 'runtime', mode);
  files[mode] = readdirSync(dir).map((n) => { const s = statSync(resolve(dir, n)); return { name: n, type: s.isDirectory() ? 'carpeta' : 'archivo', bytes: s.isDirectory() ? null : s.size }; });
}
const acl = Object.fromEntries(['runtime/vulnerable', 'runtime/secure', 'runtime/vulnerable/sessions'].map((d) => [d, scrub(execFileSync('icacls', [resolve(LAB, d)], { encoding: 'utf8' })).split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('Se proces') && !l.startsWith('Successfully')).map((l) => l.replace(/^.*?<ketanolab-apps>\\runtime\\\S+\s*/, ''))]));

// 5) Punto de recuperación antes de modificar datos (solo modo vulnerable)
const backup = spawnSync(process.execPath, ['scripts/lab.mjs', 'backup', '--mode=vulnerable'], { cwd: LAB, env: process.env, encoding: 'utf8' });
const backupDir = (backup.stdout.match(/Copia: (.+)/) || [])[1]?.trim();

// 6) Operación legítima en modo vulnerable y verificación de que el modo corregido no cambia
async function counts() {
  const out = {};
  for (const [label, port] of [['LAB-B/vulnerable', 8082], ['LAB-B/secure', 8182]]) { const s = await login(port, 'lucia@example.test', process.env.LAB_PASSWORD); out[label] = (await api(s, port, '/api/vehicles')).json.items.map((v) => v.plate); }
  for (const [label, port] of [['LAB-A/vulnerable', 8081], ['LAB-A/secure', 8181]]) { const r = await raw({ port, path: '/api/reviews' }); out[label] = JSON.parse(r.body.toString()).items.length; }
  return out;
}
const before = await counts();
const sv = await login(8082, 'lucia@example.test', process.env.LAB_PASSWORD);
const op1 = await api(sv, 8082, '/api/vehicles', 'POST', { plate: 'LAB-INF04', model: 'Prueba INF-04' });
const sa = await login(8081, 'lucia@example.test', process.env.LAB_PASSWORD);
const op2 = await api(sa, 8081, '/api/reviews', 'POST', { product_id: 1, body: 'Reseña de prueba INF-04 (separación de datos por modo).' });
const after = await counts();

// 7) Modalidad Docker / Compose
const dockerUp = spawnSync('docker', ['version', '--format', '{{.Server.Version}}'], { encoding: 'utf8' });
const compose = { modality_used: 'nativa', compose_file_sha256: (await import('node:crypto')).createHash('sha256').update(readFileSync(resolve(LAB, 'compose.yaml'))).digest('hex'), docker_daemon: dockerUp.status === 0 ? dockerUp.stdout.trim() : 'no disponible (Docker Desktop detenido)', digest: 'no obtenido: no se construyeron ni ejecutaron imágenes',
  static_review: ['puertos publicados solo en 127.0.0.1', 'read_only: true, tmpfs /tmp, cap_drop ALL, no-new-privileges', 'usuario no root (1000:1000 en Chiqui, node en VíaPass)', 'volúmenes distintos por modo', 'imágenes base por etiqueta (php:8.4-cli, node:24-bookworm-slim), sin digest fijado', 'LAB_CONTAINER=1 escucha 0.0.0.0 dentro del contenedor y omite la verificación del par remoto; la restricción depende de la publicación en 127.0.0.1'] };

const result = { paper: 'LC-INF-04', captured: started, finished: now(), versions, processes, shell_elevated: elevated, user_in_local_administrators: adminMember, declared, effective, data_separation: { files, acl, recovery_point: { command: 'node scripts/lab.mjs backup --mode=vulnerable', status: backup.status, dir: scrub(backupDir || backup.stderr) }, legit_operations: [{ system: 'LAB-B/vulnerable', action: 'POST /api/vehicles placa LAB-INF04 como lucia', status: op1.status }, { system: 'LAB-A/vulnerable', action: 'POST /api/reviews producto 1 como lucia', status: op2.status }], before, after } , compose };
console.log(JSON.stringify(save('EV-INF-04-001_configuracion_ambiente.json', result)));
