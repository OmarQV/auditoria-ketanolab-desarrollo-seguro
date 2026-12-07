import {spawn,spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,existsSync,openSync,closeSync} from 'node:fs';
import {resolve,relative,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import net from 'node:net';
import assert from 'node:assert/strict';

// Reproduce solo LC-ACC-01/02 sobre cuatro instancias locales y bases nuevas.
const appRoot=resolve(process.argv[2]||'');
if(!existsSync(resolve(appRoot,'apps/chiqui-market/src/app.php')))throw new Error('Indicar raíz local de ketanolab-apps.');
const out=dirname(fileURLToPath(import.meta.url));
const password=process.env.LAB_AUDIT_PASSWORD;
if(!password)throw new Error('LAB_AUDIT_PASSWORD requerida: usar únicamente la clave sintética documentada.');
const php=process.env.PHP_BIN||'C:/xampp/php/php.exe';
const runId='acc-'+new Date().toISOString().replaceAll(/[:.]/g,'-');
const runtime=resolve(appRoot,'runtime',runId);mkdirSync(runtime,{recursive:true});
const startedAt=new Date().toISOString();
const sha=x=>createHash('sha256').update(x).digest('hex');
const git=args=>{const r=spawnSync('git',args,{cwd:appRoot,encoding:'utf8',windowsHide:true});if(r.status!==0)throw new Error('No se pudo identificar Git.');return r.stdout.trim();};
const commit=git(['rev-parse','HEAD']);
const sourceFiles=['apps/chiqui-market/src/app.php','apps/chiqui-market/router.php','apps/chiqui-market/database/schema.sql','apps/viapass/server.mjs','apps/viapass/src/database.mjs','apps/viapass/database/schema.sql'];
const registry=[];const counters={'01':0,'02':0};
function evidence(paper,label,data,ext='json'){
 const id=`EV-ACC-${paper}-${String(++counters[paper]).padStart(3,'0')}`;
 const filename=`${id}_${label}.${ext}`;
 const text=ext==='json'?JSON.stringify(data,null,2)+'\n':String(data);
 writeFileSync(resolve(out,filename),text);
 registry.push({id,paper:`LC-ACC-${paper}`,filename,sha256:sha(text),bytes:Buffer.byteLength(text)});
 return id;
}
// No se registran cookies, tokens CSRF, claves ni hashes de contraseña.
function redact(v){
 if(Array.isArray(v))return v.map(redact);
 if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,/password|csrf|token|cookie/i.test(k)?'[omitido]':redact(x)]));
 return v;
}
class Client{
 constructor(base){this.base=base;this.cookie='';this.csrf='';}
 async request(method,path,body){
  const headers={};if(this.cookie)headers.Cookie=this.cookie;if(this.csrf)headers['X-CSRF-Token']=this.csrf;
  if(body!==undefined)headers['Content-Type']='application/json';
  const before=this.cookie,at=new Date().toISOString();
  const r=await fetch(this.base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),redirect:'manual',signal:AbortSignal.timeout(10000)});
  const set=r.headers.getSetCookie();for(const s of set){const pair=s.split(';')[0];if(pair.includes('='))this.cookie=pair;}
  const raw=await r.text();let data;try{data=JSON.parse(raw);}catch{data={text:raw};}
  if(data?.csrf)this.csrf=data.csrf;
  return {at,request:{method,path,body:redact(body??null),session_cookie_sent:Boolean(before),csrf_token_sent:Boolean(headers['X-CSRF-Token'])},response:{status:r.status,headers:Object.fromEntries(['content-type','cache-control','x-lab-system'].map(k=>[k,r.headers.get(k)])),body:redact(data),session_cookie_set:set.length>0},session_cookie_rotated:Boolean(before&&this.cookie&&before!==this.cookie)};
 }
 async fresh(){return this.request('GET','/api/session');}
 async login(email,pw=password){const bootstrap=await this.fresh();const result=await this.request('POST','/api/login',{email,password:pw});return {bootstrap,result};}
}
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function port(){const s=net.createServer();await new Promise((res,rej)=>{s.once('error',rej);s.listen(0,'127.0.0.1',res);});const p=s.address().port;await new Promise(r=>s.close(r));return p;}
function snapshot(path){
 const db=new DatabaseSync(path,{readOnly:true});
 const tables=db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name!='audit_events' ORDER BY name").all().map(x=>x.name);
 const data=tables.map(t=>({table:t,rows:db.prepare(`SELECT * FROM "${t}" ORDER BY rowid`).all()}));
 const users=db.prepare('SELECT id,name,email,role FROM users ORDER BY id').all();
 const resources=db.prepare(path.endsWith('chiqui.sqlite')?'SELECT id,user_id,total_cents,status FROM orders ORDER BY id':'SELECT id,user_id,plate,model FROM vehicles ORDER BY id').all();
 const result={business_sha256:sha(JSON.stringify(data)),table_counts:data.map(t=>({table:t.table,count:t.rows.length})),users,resources,integrity:db.prepare('PRAGMA integrity_check').get().integrity_check,audit_events:db.prepare('SELECT actor_id,action,resource,created_at FROM audit_events ORDER BY id').all()};
 db.close();return result;
}
const envs=[],children=[],handles=[];let success=false;
try{
 const phpVersion=spawnSync(php,['-r',"echo json_encode(['php'=>PHP_VERSION,'pdo_drivers'=>PDO::getAvailableDrivers(),'sqlite'=>(new PDO('sqlite::memory:'))->query('SELECT sqlite_version()')->fetchColumn()]);"],{encoding:'utf8',windowsHide:true});
 if(phpVersion.status!==0)throw new Error('PHP/PDO_SQLite no disponible.');
 const mem=new DatabaseSync(':memory:');const nodeSqlite=mem.prepare('SELECT sqlite_version() AS v').get().v;mem.close();
 const baseline={at:startedAt,authorization:'Solicitud directa de Omar en el chat para ejecutar LC-ACC-01 y LC-ACC-02 en laboratorio local sintético. No acredita aceptación firmada empresarial.',commit,tracked_changes:git(['status','--porcelain','--untracked-files=no']),node:process.version,node_sqlite:nodeSqlite,php:JSON.parse(phpVersion.stdout),platform:process.platform,arch:process.arch,run_id:runId,runtime_relative:relative(appRoot,runtime).replaceAll('\\','/'),source_files:sourceFiles.map(path=>({path,sha256:sha(readFileSync(resolve(appRoot,path)))}))};
 const baselineId=evidence('01','baseline',baseline);
 const scriptId=evidence('01','script_ejecucion',readFileSync(fileURLToPath(import.meta.url)),'mjs');
 // El archivo maestro es reproducible y su copia EV conserva el hash ejecutado.
 for(const mode of ['vulnerable','secure'])for(const system of ['LAB-A','LAB-B']){
  const folder=resolve(runtime,mode,system);mkdirSync(folder,{recursive:true});const name=system==='LAB-A'?'chiqui':'viapass';const dbPath=resolve(folder,name+'.sqlite');
  const env={...process.env,LAB_MODE:mode,LAB_ALLOW_VULNERABLE:mode==='vulnerable'?'1':'0',LAB_DB_PATH:dbPath,LAB_CONTAINER:'0'};
  delete env.VERCEL;delete env.NODE_ENV;
  const init=spawnSync(system==='LAB-A'?php:process.execPath,[system==='LAB-A'?'apps/chiqui-market/manage.php':'apps/viapass/manage.mjs','init'],{cwd:appRoot,env,encoding:'utf8',windowsHide:true});
  if(init.status!==0)throw new Error('Inicialización falló: '+system+' '+mode);
  const before=snapshot(dbPath),p=await port(),base=`http://127.0.0.1:${p}`;
  env.PORT=String(p);const log=openSync(resolve(folder,'server.log'),'w');handles.push(log);
  const args=system==='LAB-A'?['-S',`127.0.0.1:${p}`,'-t','apps/chiqui-market/public','apps/chiqui-market/router.php']:['apps/viapass/server.mjs'];
  const child=spawn(system==='LAB-A'?php:process.execPath,args,{cwd:appRoot,env,windowsHide:true,stdio:['ignore',log,log]});children.push(child);
  let ready=false;for(let n=0;n<80;n++){if(child.exitCode!==null)throw new Error('Servidor terminó antes de probar.');try{const r=await fetch(base+'/api/health',{signal:AbortSignal.timeout(500)});if(r.ok){ready=true;break;}}catch{}await delay(100);}
  if(!ready)throw new Error('Servidor local no disponible.');
  const e={system,mode,base,dbPath,before,loginCases:[],resourceCases:[]};envs.push(e);
  async function loginCase(id,email,pw,expectedStatus,expectedUid){
   const c=new Client(base);const trace=await c.login(email,pw);const check=await c.request('GET','/api/session');
   const actualUid=check.response.body.user?.id??null;
   const item={case:id,scenario:id.split('-').at(-1),email,password_kind:pw===password?'clave sintética válida':'clave de contraste incorrecta',expected:{status:expectedStatus,uid:expectedUid},observed:{status:trace.result.response.status,uid:actualUid,session_cookie_rotated:trace.result.session_cookie_rotated},control_satisfied:trace.result.response.status===expectedStatus&&actualUid===expectedUid,trace:[trace.bootstrap,trace.result,check]};
   e.loginCases.push(item);return item;
  }
  const prefix=system==='LAB-A'?'A':'B';
  await loginCase(prefix+'-L1-VALIDA','lucia@example.test',password,200,1);
  await loginCase(prefix+'-L2-CLAVE','lucia@example.test','Incorrecta-Auditoria',401,null);
  await loginCase(prefix+'-L3-INEXISTENTE','nadie@example.test',password,401,null);
  await loginCase(prefix+'-L4-SQL',"' OR 1=1 -- ",'Incorrecta-Auditoria',401,null);
  const rotated=new Client(base);const bootstrap=await rotated.fresh();const oldCookie=rotated.cookie;
  const auth=await rotated.request('POST','/api/login',{email:'lucia@example.test',password});
  const old=new Client(base);old.cookie=oldCookie;const oldResult=await old.request('GET','/api/session');const current=await rotated.request('GET','/api/session');
  e.loginCases.push({case:prefix+'-L5-ROTACION',scenario:'Rotación e invalidación del identificador previo',expected:{new_session_user:1,old_session_user:null,rotated:true},observed:{new_session_user:current.response.body.user?.id??null,old_session_user:oldResult.response.body.user?.id??null,rotated:auth.session_cookie_rotated},control_satisfied:auth.session_cookie_rotated&&current.response.body.user?.id===1&&oldResult.response.body.user===null,trace:[bootstrap,auth,oldResult,current]});
  const resourcePath=system==='LAB-A'?'/api/orders':'/api/vehicles';const ownL=system==='LAB-A'?1001:101,ownM=system==='LAB-A'?1002:201;
  async function resourceCase(id,email,path,expectedStatus,owner,kind){
   const c=new Client(base);const auth=email?await c.login(email):{bootstrap:await c.fresh()};const res=await c.request('GET',path);
   let returned=[];if(res.response.status===200&&res.response.body.id)returned=[{id:res.response.body.id,user_id:res.response.body.user_id}];else if(Array.isArray(res.response.body.items))returned=res.response.body.items.map(x=>({id:x.id,user_id:x.user_id}));
   const ownerMatch=owner==null||(returned.length>0&&returned.every(x=>x.user_id===owner));
   const item={case:prefix+'-'+id,scenario:kind,principal:email??'sin sesión',resource:path,expected:{status:expectedStatus,owner:owner},observed:{status:res.response.status,returned},control_satisfied:res.response.status===expectedStatus&&ownerMatch,trace:[...Object.values(auth),res]};e.resourceCases.push(item);
  }
  await resourceCase('R1',null,resourcePath+'/'+ownL,401,null,'Anónimo consulta recurso existente');
  await resourceCase('R2','lucia@example.test',resourcePath+'/'+ownL,200,1,'Lucía consulta recurso propio');
  await resourceCase('R3','lucia@example.test',resourcePath+'/'+ownM,403,null,'Lucía consulta recurso de Mateo');
  await resourceCase('R4','mateo@example.test',resourcePath+'/'+ownM,200,2,'Mateo consulta recurso propio');
  await resourceCase('R5','mateo@example.test',resourcePath+'/'+ownL,403,null,'Mateo consulta recurso de Lucía');
  await resourceCase('R6','lucia@example.test',resourcePath+'/999999',404,null,'Titular consulta identificador inexistente');
  await resourceCase('R7','lucia@example.test',resourcePath,200,1,'Lista de Lucía limitada a sus recursos');
  await resourceCase('R8','mateo@example.test',resourcePath,200,2,'Lista de Mateo limitada a sus recursos');
  await resourceCase('R9','admin@example.test',resourcePath+'/'+ownM,200,2,'Excepción autorizada de administrador');
  if(system==='LAB-B')await resourceCase('R10','operador@example.test',resourcePath+'/'+ownM,200,2,'Excepción autorizada de operador');
  e.after=snapshot(dbPath);
  e.business_data_unchanged=e.before.business_sha256===e.after.business_sha256;
  assert(e.business_data_unchanged,'Cambio de datos de negocio inesperado.');
  e.loginEv=evidence('01',`${system}_${mode}_casos`,{at:new Date().toISOString(),system,mode,base,commit,baseline:baselineId,script:scriptId,cases:e.loginCases});
  e.resourceEv=evidence('02',`${system}_${mode}_casos`,{at:new Date().toISOString(),system,mode,base,commit,baseline:baselineId,script:scriptId,cases:e.resourceCases});
 }
 const excerpt=sourceFiles.filter(p=>p.endsWith('app.php')||p.endsWith('router.php')||p.endsWith('server.mjs')).map(path=>{
  const lines=readFileSync(resolve(appRoot,path),'utf8').split(/\r?\n/);const picks=path.endsWith('app.php')?[[44,75],[83,90]]:path.endsWith('router.php')?[[16,20]]:[[28,51],[53,68]];
  return path+'\n'+picks.map(([a,b])=>lines.slice(a-1,b).map((s,i)=>String(a+i).padStart(3)+' '+s).join('\n')).join('\n\n');
 }).join('\n\n');
 evidence('01','inspeccion_codigo',excerpt,'txt');
 evidence('02','inspeccion_pertenencia',excerpt,'txt');
 evidence('02','datos_antes_despues',{at:new Date().toISOString(),environments:envs.map(e=>({system:e.system,mode:e.mode,before:e.before,after:e.after,business_data_unchanged:e.business_data_unchanged}))});
 const summary={started_at:startedAt,finished_at:new Date().toISOString(),commit,run_id:runId,node:process.version,environments:envs.map(e=>({system:e.system,mode:e.mode,base:e.base,login_evidence:e.loginEv,resource_evidence:e.resourceEv,login_cases:e.loginCases.map(({trace,...x})=>x),resource_cases:e.resourceCases.map(({trace,...x})=>x),business_data_unchanged:e.business_data_unchanged}))};
 // base se toma de la instancia observada, nunca de un despliegue remoto.
 summary.environments=envs.map(e=>({system:e.system,mode:e.mode,base:e.base,login_evidence:e.loginEv,resource_evidence:e.resourceEv,login_cases:e.loginCases.map(({trace,...x})=>x),resource_cases:e.resourceCases.map(({trace,...x})=>x),business_data_unchanged:e.business_data_unchanged}));
 evidence('01','resumen_ejecucion',summary);
 evidence('02','resumen_pertenencia',{started_at:startedAt,finished_at:summary.finished_at,commit,environments:summary.environments.map(({login_cases,...x})=>x)});
 const allLogin=envs.flatMap(e=>e.loginCases),allResource=envs.flatMap(e=>e.resourceCases);
 assert.equal(allLogin.length,20);assert.equal(allResource.length,38);
 // Las aserciones anteriores verifican coherencia de la captura, no aprueban una revisión de auditoría.
 writeFileSync(resolve(out,'REGISTRO_ARCHIVOS_ACC.json'),JSON.stringify({started_at:startedAt,finished_at:summary.finished_at,commit,run_id:runId,files:registry},null,2)+'\n');
 console.log(JSON.stringify({run_id:runId,login_cases:allLogin.length,resource_cases:allResource.length,login_control_differences:allLogin.filter(x=>!x.control_satisfied).length,resource_control_differences:allResource.filter(x=>!x.control_satisfied).length,evidence_files:registry.length,observations:summary.environments.map(e=>({system:e.system,mode:e.mode,url:e.base,login_differences:e.login_cases.filter(x=>!x.control_satisfied).map(x=>x.case),resource_differences:e.resource_cases.filter(x=>!x.control_satisfied).map(x=>x.case)}))},null,2));
 success=true;
}finally{
 for(const child of children)if(child.exitCode===null)child.kill();
 await Promise.all(children.map(child=>child.exitCode!==null?Promise.resolve():new Promise(resolve=>{child.once('exit',resolve);setTimeout(resolve,3000);})));
 for(const h of handles)try{closeSync(h);}catch{}
 if(!success)console.error('Ejecución incompleta: conservar datos locales y revisar antes de emitir conclusión.');
}
