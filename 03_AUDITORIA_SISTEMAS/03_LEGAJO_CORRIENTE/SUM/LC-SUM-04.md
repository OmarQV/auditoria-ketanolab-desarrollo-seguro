# LC-SUM-04 — Datos y configuración de entrega

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-SUM-04 |
| Autor | Amílcar Quispe Santos |
| Revisor asignado | José Luis Quispe Vargas |
| Periodo planificado del trabajo SUM (académico) | 16/11/2026–07/12/2026; referencia de planificación individual, no sustituye las fechas efectivas |
| Fecha real de ejecución; zona | 07/12/2026, 19:27–19:34, America/La_Paz (UTC−04:00); intervalos redondeados al minuto |
| Objeto y sistema | LAB-A — Chiqui Market; LAB-B — VíaPass |
| Instalación y modalidad | Inspección estática del baseline y consulta de solo lectura de bases SQLite locales; no se inició ningún servicio, build o contenedor |
| Versión examinada | `ketanolab-apps`, rama `main`, commit `93a673361d3a254faffdac4c8fd3999271635414`; árbol Git rastreado limpio |
| Modos | LAB-A/B en `secure` y `vulnerable`; configuraciones separadas. No se activó ningún modo |
| Programa y criterio | PL-07, SUM-04; C-10 y C-11 de PL-06; ISO/IEC 27002:2022 controles 8.4, 8.9, 8.31 y 8.33; NIST SP 800-218 PS.1; OWASP ASVS 5.0.0; ISO 19011 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** revisar exclusiones de Git, Docker y build; el carácter ficticio de los datos; la separación de variables, bases y sesiones por modo; y la ubicación/protección documentada de copias.

**Criterio:** identificar configuración versionada y estado local sin leer valores de sesión ni secretos; diferenciar lo observado de lo declarado; no considerar una copia, build o despliegue probado si no existe o no se ejecutó. La revisión de datos se limitó a conteos y dominios de correo agregados, no al contenido de todas las filas.

**Fuentes del requisito:** PL-07, LC-SUM-04; PL-06, C-10 («Configuración, rutas y respuestas verificadas») y C-11 («Inventario, lockfile, runtime y avisos aplicables»).

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo | Repositorio y estado local del laboratorio, archivos de build/entrega, configuración Compose, rutas de datos/sesiones y comandos de copia/restauración |
| Muestra | `.gitignore`, `.dockerignore`, `.vercelignore`, `compose.yaml`, `package.json`, `vercel.json`, workflow CI, lanzador/build, fuentes y seeds de LAB-A/B, SQLite locales y documentación de operación/entrega |
| Baseline | Commit `93a673361d3a254faffdac4c8fd3999271635414`, rama `main`; árbol técnico limpio |
| Preparación | Lectura estática; `git check-ignore`; consulta de puertos locales; apertura SQLite con `readOnly: true` para conteos y dominios, sin devolver valores de filas |
| Limitaciones | No se leyó el contenido del archivo de sesión; no se consultaron variables del proceso; no se ejecutó build, backup, restore, Docker ni despliegue; Docker Engine no estaba disponible según EV-SUM-01-002 |

## 4. Casos y resultados

| Caso | Sistema / objeto | Acción y evidencia | Resultado observado | Evaluación |
|---|---|---|---|---|
| SUM04-GIT | LAB-A/B y datos locales | Revisar reglas de Git, archivos rastreados y `git check-ignore -v` | Git ignora `runtime/`, `backups/`, `dist/`, `artifacts/`, `.env*` (con excepción de `.env.example`) y archivos SQLite WAL/SHM. No se hallaron archivos `.env` rastreados o presentes en la raíz ni bases runtime rastreadas. Las bases locales están ignoradas. Excepción: la base heredada `legacy/catalogo-liberaciones/data/releases.sqlite` sí está versionada | **Conforme en las rutas activas examinadas**, con salvedad de la base heredada |
| SUM04-BUILD | Preview/Vercel | Revisar `.vercelignore`, `vercel.json` y `scripts/build-preview.mjs` | Vercel declara `dist/` como única salida. El build copia únicamente `public/` de ambos frontends y `apps/preview/`; excluye fuente/API, bases, runtime, respaldos, artefactos, `.env*` y `legacy`. `dist/` no existe; no se generó ni publicó un build | **Configuración separa el preview del backend**; contenido final no validado por ausencia de build/despliegue |
| SUM04-DOCKER | Compose/build de imágenes | Revisar perfiles, puertos, volúmenes y exclusiones | Perfiles `lab` y `secure`; mapeos a loopback (`127.0.0.1`), volúmenes distintos por aplicación/modo, contenedores `read_only`, `/tmp` temporal, capacidades descartadas y `no-new-privileges`. El perfil `lab` define intencionalmente modo vulnerable y `LAB_ALLOW_VULNERABLE=1`. `.dockerignore` excluye `runtime`, `backups`, `artifacts`, `dist`, `.env*` y `legacy` | **Configuración declarada adecuada para el entorno local**; no se construyó ni ejecutó una imagen |
| SUM04-DATOS | Seeds y bases runtime | Contrastar README/fuentes con agregados SQLite de solo lectura | README y seeds identifican datos de demostración; los correos de los cuatro usuarios de cada base runtime terminan en `.test`. Los conteos de las cuatro bases coinciden con los fixtures documentados salvo cuatro eventos de auditoría adicionales en Chiqui vulnerable. La base heredada contiene 128 filas; su README las califica como combinaciones sintéticas, no entregas históricas | **Conforme en la muestra sintética**; no se inspeccionaron valores de cada fila ni el contenido completo de la base heredada |
| SUM04-ENV | Variables y secretos | Revisar archivos de entorno y cómo se construyen los procesos | No hay `.env` presente en la raíz ni rastreado; Compose declara variables `LAB_*` sin secretos. El lanzador crea variables de modo/ruta, pero copia también todo `process.env` al entorno de los procesos hijos. No se consultaron valores ambientales | **Mejora pendiente de minimización**: no hay evidencia de exposición de secretos, pero la herencia no es una lista permitida |
| SUM04-SESIONES | LAB-A/B | Revisar rutas/ciclo de sesión y metadatos locales | PHP guarda sesiones junto a la base del modo (`runtime/<modo>/sessions`). Se encontró un archivo de sesión local de 61 bytes bajo `runtime/vulnerable/sessions`; no se leyó su contenido. No había listeners en puertos nativos 8081, 8082, 8181, 8182 al consultar. Node mantiene sesiones en memoria, con expiración; no persiste sesiones en archivos | **Separación configurada por modo**, pero el estado residual PHP y las ACL de Windows no se verificaron/limpiaron |
| SUM04-COPIAS | LAB-A/B | Revisar scripts/documentación y presencia de respaldos | No existe `backups/` en el checkout. Los scripts declaran `VACUUM INTO`, destino `backups/<modo>/<marca-temporal>/` y manifiesto; la restauración exige una ruta bajo `backups/` y modo coincidente. No se generó, restauró ni validó una copia real | **No evaluado operativamente**; retención, permisos y cifrado no comprobados |
| SUM04-CI | Workflow de entrega | Revisar `.github/workflows/ci.yml` | Permiso global `contents: read`; jobs para instalar, comprobar, probar y construir preview. No se observaron referencias a secretos en el workflow leído; no se verificó una ejecución CI | **Configuración estática revisada**; ejecución no evaluada |

## 5. Procedimiento ejecutado

| Paso | Acción reproducible | Resultado / evidencia |
|---|---|---|
| 1 | Confirmé HEAD, rama y estado Git del repositorio técnico | `main`, commit de baseline indicado y árbol rastreado limpio |
| 2 | Leí reglas Git/Docker/Vercel, Compose, workflow, manifests, build y rutas de datos/sesiones/copia | Reglas de exclusión y separación documentadas; archivos fuente y hashes en EV-SUM-04-001 |
| 3 | Consulté `git check-ignore -v` para una base runtime, el directorio de sesiones y el baseline dentro de `artifacts/`; enumeré rutas y metadatos, sin abrir la sesión | Runtime y artefactos locales ignorados; sesión detectada solo por cantidad/tamaño; `backups/` y `dist/` ausentes |
| 4 | Comprobé los puertos nativos de laboratorio en estado LISTEN | Sin listener en 8081, 8082, 8181 y 8182 al momento de la consulta |
| 5 | Abrí las cinco bases SQLite en modo de solo lectura; consulté nombres de tablas, conteos y cantidades de correos `.test`/otros, sin seleccionar valores de usuario | Agregados y SHA-256 de los archivos registrados en EV-SUM-04-001; no se modificaron las bases |
| 6 | Revisé las guías de operación y build para distinguir instrucciones/configuración de ejecuciones reales | Sin backup, restore, build, despliegue o contenedor ejecutado por este procedimiento |

## 6. Evidencias y custodia

| Código EV | Casos | Archivo | Origen y fecha | SHA-256 | Custodia |
|---|---|---|---|---|---|
| EV-SUM-04-001 | SUM04-GIT a SUM04-CI | `SUM/evidencias/EV-SUM-04-001_delivery-config.json` | Captura estructurada de configuración, metadatos de archivos y consultas agregadas; Amílcar Quispe Santos, 07/12/2026 | `b3300f3a5d5176c7f162f1b71148d9cfc131d9daa484ec49792c29d2320b5a9f` | Soporte técnico de auditoría; autor y revisor |

No se copiaron credenciales, correos individuales ni contenido de sesiones a la evidencia. La base heredada se registró por ruta, cantidad de filas y hash; no se extrajeron sus registros.

## 7. Análisis y conclusión por objeto

Las reglas de Git y los filtros de Docker/preview separan las bases runtime, sesiones, respaldos y archivos de entorno de las entregas previstas. La demostración web estática se genera desde los recursos públicos; su salida no se construyó en esta revisión. La configuración Compose separa volúmenes por aplicación y modo y limita la publicación del host a loopback; el perfil vulnerable es explícito y no se activó.

Los seeds y agregados revisados corresponden a datos ficticios en la muestra. La base de `legacy/` es una excepción a la exclusión de Git: permanece versionada, aunque la documentación la describe como sintética y tanto Docker como el build del preview la excluyen. No se inspeccionó fila por fila.

**Observaciones que requieren seguimiento:** (1) el lanzador hereda todas las variables del proceso padre, no solo las necesarias para cada laboratorio; se recomienda reducirlas a una lista permitida antes de iniciar procesos desde entornos que puedan contener secretos. (2) existe estado local ignorado —incluida una sesión PHP de 61 bytes— y su contenido/ACL no fue examinado; mantenerlo fuera de entregas y decidir su limpieza solo después de preservar cualquier dato académico necesario. (3) no había respaldo real para comprobar permisos, retención, integridad o restauración. Estas observaciones no prueban divulgación de secretos ni pérdida de datos.

**Conclusión global:** conforme en la muestra para exclusiones activas y carácter ficticio de los datos; parcial respecto a minimización del entorno y gestión del estado PHP residual; no evaluado respecto a respaldos/build/despliegue efectivos. Sin identificador H ni prueba RT asignados por este papel.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto |
|---|---|---|---|---|
| Amílcar Quispe Santos | 07/12/2026, 19:27–19:34 UTC−04:00 | Inspección de exclusiones, seeds y configuración; consultas agregadas read-only y documentación | 0.12 h (estimación por intervalo registrado) | LC-SUM-04; EV-SUM-04-001 |
