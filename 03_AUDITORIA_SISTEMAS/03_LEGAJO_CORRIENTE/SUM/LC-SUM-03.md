# LC-SUM-03 — Avisos aplicables a LAB-A y LAB-B

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-SUM-03 |
| Autor | Amílcar Quispe Santos |
| Revisor asignado | José Luis Quispe Vargas |
| Periodo planificado del trabajo SUM (académico) | 16/11/2026–07/12/2026; referencia de planificación individual, no sustituye las fechas efectivas |
| Fecha real de ejecución; zona | 07/12/2026, 19:13–19:24, America/La_Paz (UTC−04:00); intervalos redondeados al minuto |
| Objeto y sistema | LAB-A — Chiqui Market; LAB-B — VíaPass |
| Instalación y modalidad | Rutas nativas configuradas en Windows x64; consulta estática de avisos y configuración. No se inició ningún servidor ni contenedor |
| Versión examinada | `ketanolab-apps`, rama `main`, commit `93a673361d3a254faffdac4c8fd3999271635414`; árbol limpio |
| Modos | Los runtimes son comunes a los modos vulnerable/corregido. No se activó ni probó funcionalmente ninguno |
| Programa y criterio | PL-07, SUM-03; C-11 de PL-06: «Componentes y versiones tienen procedencia verificable»; ISO/IEC 27002:2022 control 8.8 «Gestión de vulnerabilidades técnicas»; NIST SP 800-218 PW.4.4 y RV.1; OWASP ASVS 5.0.0; ISO 19011 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** contrastar versiones verificadas de PHP, Node.js y SQLite con avisos oficiales seleccionados; considerar arquitectura, backend/API, SAPI y condiciones de exposición antes de atribuir aplicabilidad a cada laboratorio.

**Criterio:** registrar para cada aviso su fuente, versión/rango afectado, versión corregida, condición técnica, evidencia local y conclusión. La coincidencia de versión por sí sola no demuestra que la aplicación sea explotable; la ausencia de evidencia tampoco se convierte en una afirmación de seguridad. La revisión es dirigida y no equivale a un inventario exhaustivo de todos los CVE publicados.

**Fuente del requisito:** PL-07, LC-SUM-03; PL-06, C-11.

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo | Runtimes y motores SQLite identificados para las rutas nativas de LAB-A/B, más avisos de seguridad publicados por sus proyectos |
| Muestra | PHP/ext-session y SAPI del lanzador; Node.js y módulos HTTP utilizados; SQLite integrado en PDO_SQLite y `node:sqlite`; avisos PHP de noviembre, boletín Node.js del 11/11 y avisos/notas oficiales SQLite relevantes |
| Versiones locales de referencia | PHP 8.2.12, PDO_SQLite 3.39.2; Node.js v24.23.0, `node:sqlite` SQLite 3.54.1; Windows AMD64 y procesos PHP/Node de 64 bits |
| Fuentes locales | EV-SUM-01-002 y hashes de archivos de entrada en EV-SUM-03-001; repositorio técnico en el commit indicado |
| Preparación | Consultas de solo lectura al ejecutable PHP seleccionado, a Node y a la configuración/fuentes. Sin instalación, actualización, explotación o envío de solicitudes a los laboratorios |
| Limitaciones | No se inició el servidor PHP `cli-server`; la consulta de `php.ini` fue desde SAPI CLI. Docker/CI no se ejecutaron y sus imágenes no se tratan como runtimes observados |

## 4. Casos y resultados

| Caso | Aviso / componente | Versión y condición publicada | Contraste con LAB-A/B | Conclusión |
|---|---|---|---|---|
| SUM03-PHP-01 | [CVE-2026-126714 / GHSA-fm2m-fjf5-v3cp](https://github.com/php/php-src/security/advisories/GHSA-fm2m-fjf5-v3cp), `ext-session`; [PHP 8.2.36](https://www.php.net/releases/8_2_36.php) | PHP `<8.2.36`; el defecto afecta el manejador `files` ante una escritura interrumpida y datos de sesión influenciables. PHP 8.2.36 es la versión corregida publicada | LAB-A usa PHP 8.2.12 y `session.save_handler=files`; `session.upload_progress.enabled=1`. La aplicación almacena `uid` de base de datos y un CSRF aleatorio; no se observó almacenamiento deliberado de cadenas arbitrarias. No se reprodujeron ni verificaron interrupciones de escritura, el efecto del análisis multipart antes de `session_start()` ni una cadena gadget | **Aplicable al componente y versión.** La explotabilidad concreta de la aplicación queda **sin determinar**; no se afirma explotación |
| SUM03-PHP-02 | [CVE-2026-129289 / GHSA-qc49-hpvq-g2w6](https://github.com/php/php-src/security/advisories/GHSA-qc49-hpvq-g2w6), SAPI PHP-FPM/LSAPI | Versiones PHP `<8.2.36`; requiere ciclo de conexión backend persistente FPM/LSAPI y cuerpo de solicitud no consumido, entre otras condiciones | El lanzador observado inicia PHP con `-S` (SAPI `cli-server`), no PHP-FPM/LSAPI. El acceso a `php://input` en `src/app.php` consume el contenido con `file_get_contents`. No se inició servidor | **No aplicable a la ruta nativa observada** por ausencia del SAPI afectado. No se extiende esta conclusión a despliegues distintos no examinados |
| SUM03-PHP-03 | [CVE-2026-129481 / GHSA-g3vh-838c-65v7](https://github.com/php/php-src/security/advisories/GHSA-g3vh-838c-65v7), `ext-session` | Aviso limita el rango afectado a PHP 8.3–8.5; señala expresamente que PHP 8.2 no contiene el campo afectado | LAB-A usa PHP 8.2.12 | **No aplicable** a la versión examinada, aun cuando la aplicación use sesiones |
| SUM03-NODE-01 | [CVE-2026-123864](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases), HTTPS/TLS y parser HTTP | El boletín Node.js describe la condición `flushHeaders()` antes de terminar el cuerpo y una respuesta posterior no vacía; indica explícitamente que `node:http` en texto claro no está afectado. La [release de seguridad v24.22.3](https://nodejs.org/en/blog/release/v24.22.3) lista la corrección | LAB-B crea servidor con `node:http`/`http.createServer`; no se observó `https` ni TLS. Node local v24.23.0, posterior a la publicación v24.22.3 | **No aplicable** por protocolo/condición documentada; la ruta es HTTP en texto claro |
| SUM03-NODE-02 | [CVE-2026-123874](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases), HTTP/2 | Afecta servidor `node:http2` que sirve archivos mediante `respondWithFile()` o `respondWithFD()`; la [release de seguridad v24.22.3](https://nodejs.org/en/blog/release/v24.22.3) lista la corrección | LAB-B usa `node:http`; la inspección no encontró `node:http2`, `respondWithFile()` ni `respondWithFD()`. El runtime es v24.23.0 | **No aplicable** a las funciones y servidor observados; además la versión examinada es posterior a v24.22.3 |
| SUM03-SQLITE-01 | [CVE-2026-119586](https://nvd.nist.gov/vuln/detail/CVE-2026-119586), SQLite CLI `.recover` | NVD describe inyección de comandos en la shell SQLite hasta 3.54.1 al generar/suministrar salida `.recover`; la fuente de divulgación identificada por NVD es VulnCheck | Las aplicaciones usan SQLite embebido por PDO_SQLite y `node:sqlite`, no la CLI ni el comando `.recover`. El rango de versión por sí solo no identifica el componente afectado | **No aplicable** a los componentes de base de datos observados. Se conserva la atribución de fuente secundaria; no se presenta como aviso del fabricante SQLite |
| SUM03-SQLITE-02 | [SQLite 3.54.1, historial oficial](https://www.sqlite.org/changes.html), heap-buffer overflow | La nota de 16/10/2026 declara que 3.54.1 corrige el problema en builds de 32 bits y que builds de 64 bits no están afectados | LAB-A tiene SQLite 3.39.2 por PDO_SQLite; LAB-B, SQLite 3.54.1. El host es AMD64 y los procesos consultados reportan 64 bits | **No aplicable por arquitectura** al entorno nativo observado. No se extiende a binarios o contenedores de otra arquitectura no inspeccionados |

## 5. Procedimiento ejecutado

| Paso | Acción y parámetros reproducibles | Resultado / evidencia |
|---|---|---|
| 1 | Confirmé baseline, rama y estado del repositorio técnico; cotejé versiones ya capturadas en EV-SUM-01-002 | `93a673361d3a254faffdac4c8fd3999271635414`; árbol técnico limpio |
| 2 | Consulté `C:\xampp\php\php.exe --ini` y `-r` para versión, SAPI, `PHP_INT_SIZE`, manejador de sesión, `session.upload_progress.enabled` y `session.auto_start` | PHP 8.2.12; `php.ini` en `C:\xampp\php\php.ini`; SAPI de la consulta `cli`; int de 8 bytes; manejador `files`; upload progress `1`; auto-start `0` |
| 3 | Consulté `node -p` para versión, arquitectura y SQLite integrado; revisé el lanzador y las fuentes de ambos sistemas | Node v24.23.0/x64, SQLite 3.54.1; lanzador PHP con `-S`; servidor VíaPass con `node:http` |
| 4 | Consulté los avisos GHSA de PHP, boletín/release oficial Node.js, historial oficial SQLite y ficha NVD del CVE de la CLI | Rangos, condiciones y versiones corregidas transcritos/resumidos en EV-SUM-03-001, con URL y tipo de fuente |
| 5 | Comparé las precondiciones documentadas con las rutas/configuración leídas; no envié cargas de prueba ni intenté reproducir vulnerabilidades | Conclusiones de la matriz; precondiciones de escritura/gadget de PHP no evaluadas |

## 6. Evidencias y custodia

| Código EV | Caso | Archivo | Origen y fecha | SHA-256 | Custodia |
|---|---|---|---|---|---|
| EV-SUM-03-001 | SUM03-PHP-01 a SUM03-SQLITE-02 | `SUM/evidencias/EV-SUM-03-001_advisory-analysis.json` | Captura estructurada de fuentes públicas, consulta local de configuración y hashes de fuentes; Amílcar Quispe Santos, 07/12/2026 | `519536df2bfe52cd8b362e01e92e7b1ec39d76dba224d86cda16d841f0c493dc` | Soporte técnico de auditoría; autor y revisor |

**Evidencia relacionada:** EV-SUM-01-002 contiene las versiones/base del entorno; el código inspeccionado corresponde al commit declarado. Los hashes de fuentes y los extractos de los avisos constan en EV-SUM-03-001.

## 7. Análisis y conclusión por objeto

**Resultado por objeto:** se identificó un aviso aplicable al componente PHP de LAB-A: CVE-2026-126714 afecta PHP 8.2.12 y el manejador `files` observado. La configuración informa que upload progress está habilitado, pero no se verificó que el análisis de solicitudes pueda introducir esos datos en la sesión de esta ruta. Tampoco se verificaron interrupciones de escritura ni gadget de deserialización. Por eso se atribuye aplicabilidad al componente/versión, no explotabilidad confirmada de la aplicación.

Para el resto de avisos seleccionados, las condiciones de SAPI, protocolo, API o arquitectura no corresponden a las rutas nativas observadas. Node.js v24.23.0 y SQLite 3.54.1 no se marcan vulnerables por coincidencia superficial de producto o versión. Las declaraciones de Docker/CI no se evaluaron como ejecución real.

**Acción recomendada:** priorizar actualización del PHP nativo a la versión corregida indicada por el aviso (8.2.36 o una posterior compatible) antes de usar LAB-A; si upload progress no es necesario, la fuente del aviso propone deshabilitarlo temporalmente, sin que eso reemplace la actualización ni mitigue otras fuentes de datos de sesión. Esta recomendación no activa servicios ni modifica el laboratorio.

**Cobertura y límites:** revisión dirigida a los avisos citados, no catálogo exhaustivo ni escaneo de CVE. No hubo ejecución de pruebas de explotación. No se evaluaron imágenes Docker ni otro SAPI. No se crea aquí un identificador de hallazgo institucional; el revisor/equipo debe decidir si registra una acción formal. Sin prueba RT originada por este procedimiento.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto |
|---|---|---|---|---|
| Amílcar Quispe Santos | 07/12/2026, 19:13–19:24 UTC−04:00 | Consulta de avisos oficiales, cotejo estático de versión/configuración/rutas y documentación de aplicabilidad | 0.18 h (estimación por intervalo registrado) | LC-SUM-03; EV-SUM-03-001 |
