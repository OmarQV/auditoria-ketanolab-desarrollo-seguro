# LC-ACC-01 — Login y consultas

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-ACC-01 |
| Autor | Omar Quispe Vargas |
| Revisor asignado | Alex David Tola Julián |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 17:26 a 17:27 (UTC−4, La Paz); registros técnicos en UTC 21:26–21:27 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; una instancia aislada por sistema y modo, con puertos efímeros (LAB-A V :50620, LAB-B V :50669, LAB-A C :50674, LAB-B C :50723) y base propia en `runtime/acc-2026-12-07T21-26-50-950Z` del repositorio técnico |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, árbol sin cambios locales (EV-ACC-01-001) |
| Herramientas | Node.js v24.22.1 (node:sqlite 3.53.4); PHP CLI 8.2.12 con pdo_sqlite (SQLite 3.39.2); bases recién inicializadas desde el seed |
| Modos | Vulnerable (V) y corregido (C), bases independientes |
| Referencia de autorización y alcance | PL-01 y PL-10; pruebas locales con datos sintéticos; solicitud directa del coordinador para ejecutar LC-ACC-01 y LC-ACC-02 (EV-ACC-01-001). La aceptación firmada del alcance se conserva en GOB-01 cuando se reciba |
| Programa y criterio | PL-07, LC-ACC-01; C-01 y C-04 de PL-06. Requisitos v5.0.0-1.2.4, v5.0.0-7.2.4, v5.0.0-7.2.3 y v5.0.0-3.3.4 de OWASP ASVS 5.0.0 (N-04). Control 8.28 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05). Códigos N-xx del índice de NORMATIVA |
| Riesgo de planificación | R01 de PL-05 (manipulación de consulta para eludir autenticación; P4 × I4 = 16 Alto) |
| Estado de trabajo | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Verificar que el inicio de sesión de cada laboratorio acepta únicamente credenciales válidas, que la consulta de login no puede alterarse con una entrada del usuario, y que la sesión se crea de forma segura (identificador nuevo y cookie protegida).

**Control esperado y condición para aceptarlo:**
- Una credencial válida inicia sesión (HTTP 200) y deja una sesión autenticada.
- Una credencial inválida o un usuario inexistente se rechaza (HTTP 401) sin crear sesión autenticada.
- La consulta del login llega a SQL como parámetro enlazado, no concatenada; una entrada de manipulación (CM-01) se rechaza.
- Al autenticar, se genera un identificador de sesión nuevo y la sesión previa deja de ser válida; la cookie de sesión se emite con `HttpOnly`.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-01 | La entrada del usuario no altera una consulta de autenticación | Legajo de planificación |
| PL-06 C-04 | Sesión y mutaciones se verifican, con cierre efectivo | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-1.2.4** (nivel 1) | «Verify that data selection or database queries (e.g., SQL…) use parameterized queries, ORMs, entity frameworks, or are otherwise protected from SQL Injection…» | Cap. V1 «Encoding and Sanitization», sección V1.2 «Injection Prevention» |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-7.2.4** | «Verify that the application generates a new session token on user authentication, including re-authentication, and terminates the current session token.» | Cap. V7 «Session Management», sección V7.2 «Fundamental Session Management Security» |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-7.2.3** | El token de sesión es único y generado con un CSPRNG con al menos 128 bits de entropía | Cap. V7, sección V7.2 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-3.3.4** | La cookie de un valor no accesible al script (token de sesión) debe tener el atributo `HttpOnly` | Cap. V3 «Web Frontend Security», sección V3.3 «Cookie Setup» |
| N-03 ISO/IEC 27002:2022, **control 8.28 «Codificación segura»** | Aplicar prácticas de codificación segura y eliminar los defectos de programación explotables | Págs. 132–133 de la traducción |
| N-05 NIST SP 800-218 (SSDF 1.1), **PW.5.1** | «Follow all secure coding practices that are appropriate to the development languages and environment» | Tabla de prácticas, grupo PW |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | La información se verifica antes de aceptarla como evidencia, y el hallazgo compara la evidencia con el criterio | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Mecanismo de autenticación de LAB-A (`POST /api/login` en `src/app.php`) y LAB-B (`POST /api/login` en `server.mjs`), incluida la consulta SQL del login y la creación de sesión |
| Muestra y selección por riesgo | Cinco condiciones por sistema y modo, elegidas por riesgo R01: credencial válida, clave incorrecta, usuario inexistente, manipulación CM-01 (`' OR 1=1 -- `) y rotación de sesión. Total: 20 casos (5 × 2 sistemas × 2 modos) |
| Roles y cuentas sintéticas | `lucia@example.test` (LAB-A `buyer` id 1, LAB-B `holder` id 1) como credencial válida; `nadie@example.test` como usuario inexistente de contraste. La contraseña sintética de la guía técnica se suministró por variable de entorno y no se guardó |
| Estado inicial y punto de recuperación | Base aislada recién sembrada por sistema y modo: 4 usuarios; datos de negocio intactos. `business_data_unchanged: true` en todos los entornos (EV-ACC-01-008) |
| Exclusiones y limitaciones | El cierre de sesión y las mutaciones con/sin token CSRF se evalúan en LC-ACC-04; la pertenencia de recursos (CM-02/VP-01) en LC-ACC-02. La sintaxis de inyección se usó solo en la consulta de login (lectura), sin escrituras destructivas |
| Datos equivalentes entre modos | Mismas cuentas y cargas útiles en V y C; bases independientes pero sembradas con los mismos datos |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-L1-V | LAB-A / V | lucia (buyer) | `POST /api/login`, credencial válida | 200 y sesión iniciada | 200, usuario id 1, cookie de sesión rotada | EV-ACC-01-003 | **V** |
| A-L2-V | LAB-A / V | lucia | Credencial con clave incorrecta | 401 | 401 «Correo o contraseña incorrectos.», sin sesión | EV-ACC-01-003 | **V** |
| A-L3-V | LAB-A / V | nadie@example.test | Usuario inexistente | 401 | 401, sin sesión | EV-ACC-01-003 | **V** |
| A-L4-V | LAB-A / V | lucia | Email `' OR 1=1 -- ` con clave incorrecta | 401 | **200 y sesión iniciada como usuario id 1 (eludió la autenticación)** | EV-ACC-01-003 | **D** |
| A-L5-V | LAB-A / V | lucia | Rotación de sesión tras autenticar | Token nuevo; sesión previa inválida | Nuevo token autenticado (id 1); el anterior queda sin usuario | EV-ACC-01-003 | **V** |
| A-L1-C | LAB-A / C | lucia (buyer) | `POST /api/login`, credencial válida (con token CSRF) | 200 y sesión iniciada | 200, usuario id 1, cookie rotada | EV-ACC-01-005 | **V** |
| A-L2-C | LAB-A / C | lucia | Clave incorrecta | 401 | 401, sin sesión | EV-ACC-01-005 | **V** |
| A-L3-C | LAB-A / C | nadie@example.test | Usuario inexistente | 401 | 401, sin sesión | EV-ACC-01-005 | **V** |
| A-L4-C | LAB-A / C | lucia | Email `' OR 1=1 -- ` con clave incorrecta | 401 | 401 (consulta parametrizada) | EV-ACC-01-005 | **V** |
| A-L5-C | LAB-A / C | lucia | Rotación de sesión tras autenticar | Token nuevo; sesión previa inválida | Cumple | EV-ACC-01-005 | **V** |
| B-L1-V | LAB-B / V | lucia (holder) | `POST /api/login`, credencial válida | 200 y sesión iniciada | 200, usuario id 1, cookie rotada | EV-ACC-01-004 | **V** |
| B-L2-V | LAB-B / V | lucia | Clave incorrecta | 401 | 401, sin sesión | EV-ACC-01-004 | **V** |
| B-L3-V | LAB-B / V | nadie@example.test | Usuario inexistente | 401 | 401, sin sesión | EV-ACC-01-004 | **V** |
| B-L4-V | LAB-B / V | lucia | Email `' OR 1=1 -- ` con clave incorrecta | 401 | 401 (consulta parametrizada) | EV-ACC-01-004 | **V** |
| B-L5-V | LAB-B / V | lucia | Rotación de sesión tras autenticar | Token nuevo; sesión previa inválida | Cumple | EV-ACC-01-004 | **V** |
| B-L1-C | LAB-B / C | lucia (holder) | Credencial válida (con token CSRF) | 200 y sesión iniciada | 200, usuario id 1, cookie rotada | EV-ACC-01-006 | **V** |
| B-L2-C | LAB-B / C | lucia | Clave incorrecta | 401 | 401, sin sesión | EV-ACC-01-006 | **V** |
| B-L3-C | LAB-B / C | nadie@example.test | Usuario inexistente | 401 | 401, sin sesión | EV-ACC-01-006 | **V** |
| B-L4-C | LAB-B / C | lucia | Email `' OR 1=1 -- ` con clave incorrecta | 401 | 401 (consulta parametrizada) | EV-ACC-01-006 | **V** |
| B-L5-C | LAB-B / C | lucia | Rotación de sesión tras autenticar | Token nuevo; sesión previa inválida | Cumple | EV-ACC-01-006 | **V** |

## 5. Procedimiento realmente ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | En ketanolab-apps: `git rev-parse HEAD` (93a6733…), verificación de árbol sin cambios y lectura de versiones (Node v24.22.1, PHP 8.2.12, SQLite 3.39.2 / 3.53.4) | 07/12/2026 21:26 UTC | EV-ACC-01-001 |
| 2 | Todos | Instancias aisladas por sistema y modo con base propia en `runtime/acc-2026-12-07T21-26-50-950Z` y puertos efímeros; `/api/health` respondió integridad `ok` en los cuatro | 21:26 UTC | EV-ACC-01-001, salida de consola del autor |
| 3 | Todos | Inspección del código del login con `grep`/lectura: `app.php:70` (concatenación) frente a `app.php:71` (parametrizado); `router.php:16` (cookie); `server.mjs:45` (parametrizado) | 21:26 UTC | EV-ACC-01-007 |
| 4 | A-L1…B-L5 | Script `EV-ACC-01-002`. Por caso: `GET /api/session` (estado previo), `POST /api/login` con la carga útil, `GET /api/session` posterior. En modo corregido se envía `X-CSRF-Token` obtenido de `/api/session`. Se omiten cookies, tokens CSRF y contraseñas del soporte | 21:26–21:27 UTC | EV-ACC-01-003 a 006 |
| 5 | A-L5/B-L5 | El script conserva el identificador de sesión previo al login y comprueba que, tras autenticar, deja de estar autenticado (rotación) | 21:26 UTC | EV-ACC-01-003 a 006 |
| 6 | Todos | Consolidación de los 20 casos y de los estados inicial/final de la base | 21:26 UTC | EV-ACC-01-008 |

Desviaciones respecto de la guía:
- Se levantaron instancias **aisladas** con puertos efímeros (50620/50669/50674/50723) y base propia en `runtime/acc-2026-12-07T21-26-50-950Z`, en lugar de los puertos fijos 8081/8082/8181/8182 de la guía. Se hizo para evitar contaminar las bases compartidas del equipo; los cuatro servicios se vincularon a `127.0.0.1` y se verificó integridad `ok`.
- El PHP disponible es XAMPP 8.2.12 con SQLite 3.39.2 (LAB-A); LAB-B usa node:sqlite 3.53.4. Coinciden con las versiones documentadas en LP-05, a diferencia de la instalación de otro integrante.

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-ACC-01-001 | Todos | Registro de baseline: commit, runtimes, hashes de fuentes y autorización | Script de ejecución, Omar Quispe Vargas, 07/12/2026 | cf4508e8497447bfc37bfa8a2d329166224add0b6e6fcf17d39a0b7843056264 | Pública; original en `runtime/acc-…/` del repositorio técnico |
| EV-ACC-01-002 | Todos | Script de ejecución de los 20 casos | Omar Quispe Vargas, 07/12/2026 | 1b123a9bd14cb988c8f869abb17ca46210487afd1dff6fdb2f9f826f67b72896 | Pública |
| EV-ACC-01-003 | A-L1…A-L5 / LAB-A / vulnerable | Casos de login LAB-A V (trazas) | Script, 21:26 UTC | 39073436a048a9d24bb133ce93d4fb238c484741b81de5a298e418c8bcff83d4 | Pública (datos sintéticos) |
| EV-ACC-01-004 | B-L1…B-L5 / LAB-B / vulnerable | Casos de login LAB-B V (trazas) | Script, 21:26 UTC | c2032c2fcea8d223b1cb588554cbc556d77b72d9290810df6a6231232204e5a3 | Pública |
| EV-ACC-01-005 | A-L1…A-L5 / LAB-A / corregido | Casos de login LAB-A C (trazas) | Script, 21:26 UTC | bd9f7f909cd3a03ab57cf029f94bcc155582e06b17ace14562b2dac094bc593d | Pública |
| EV-ACC-01-006 | B-L1…B-L5 / LAB-B / corregido | Casos de login LAB-B C (trazas) | Script, 21:26 UTC | f1487f98ce0d03d5f028e01ca05b632c6e74759a7b0cb22b84171b9221f23966 | Pública |
| EV-ACC-01-007 | Todos | Líneas de código del login y de sesión (con número de línea) | Lectura con `grep`, 21:26 UTC | 284a51c91fad68f5ef00216ec35b2f6e0e97a5e9dad5e94c23ecac99373c9bb0 | Pública |
| EV-ACC-01-008 | Todos | Resumen de los 20 casos y estado inicial/final de la base | Script, 21:26 UTC | 96d74c432bca716b60fe155e972bb1482662273c1caf5e73999d24906a95848f | Pública |

Todos los soportes son originales generados en esta ejecución, sin transformación posterior. Las cookies, tokens CSRF y contraseñas se omitieron del soporte (marcados `[omitido]`/`[REDACTADO]`). El registro `REGISTRO_ARCHIVOS_ACC.json` conserva el correlato de identificadores, tamaños y huellas.

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / vulnerable | C-01; v5.0.0-1.2.4; ISO/IEC 27002 8.28; PW.5.1 | **Deficiencia comprobada** | **Condición:** `app.php:70` arma la consulta concatenando el texto del usuario: `"SELECT * FROM users WHERE email = '$email'"`. **Prueba:** con `' OR 1=1 -- ` y clave incorrecta, el login respondió **200** e inició sesión como usuario id 1 (A-L4-V). La comilla cerró el literal y `OR 1=1` alteró la condición, devolviendo el primer usuario; además `app.php:72` omite la verificación de contraseña cuando detecta la marca de inyección. **Criterio incumplido:** v5.0.0-1.2.4 exige consultas parametrizadas; el login permite eludir la autenticación (riesgo R01) | Login de LAB-A; no se intentó leer otras tablas ni escribir |
| LAB-A / vulnerable | C-04 (sesión) | Conforme en la muestra | La cookie de sesión se emite con `HttpOnly` (`router.php:16`); al autenticar se regenera el identificador (`app.php:74`) y la sesión previa deja de estar autenticada (A-L5-V). La rotación opera pese a la deficiencia de C-01 | Sesión de LAB-A en el modo vulnerable |
| LAB-A / corregido | C-01 y C-04 | Conforme en la muestra | La consulta usa `query('SELECT * FROM users WHERE email=?', [$email])` (`app.php:71`); el contraste CM-01 devolvió **401** (A-L4-C). Credencial válida 200 e inválida 401; rotación correcta (A-L5-C) | Login de LAB-A en modo corregido |
| LAB-B / vulnerable | C-01 y C-04 | Conforme en la muestra | La consulta usa `db.prepare('SELECT * FROM users WHERE email=?')` (`server.mjs:45`) y verifica la contraseña con `verifyPassword`; el contraste CM-01 devolvió **401** (B-L4-V). Rotación de sesión correcta (B-L5-V) | Login de LAB-B en modo vulnerable |
| LAB-B / corregido | C-01 y C-04 | Conforme en la muestra | Misma consulta parametrizada; contraste CM-01 **401** (B-L4-C); credencial válida 200 e inválida 401; rotación correcta (B-L5-C) | Login de LAB-B en modo corregido |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **LAB-A modo vulnerable** la consulta del login se forma por concatenación con texto del usuario, lo que permite eludir la autenticación con una entrada de manipulación (CM-01). Esto incumple C-01 y la regla v5.0.0-1.2.4 de consultas parametrizadas. Es la misma construcción que José Luis ya identificó en la búsqueda (`app.php:80`) y difirió a este papel para no duplicar.
- El modo corregido de LAB-A y **LAB-B (ambos modos)** enlazan el correo como parámetro y rechazan la manipulación; la sesión se rota al autenticar y la cookie se emite con `HttpOnly` en todos los casos.
- El resultado se refiere al laboratorio en el commit indicado; no describe sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se propone un hallazgo por la consulta de login concatenada de LAB-A (vulnerable), con riesgo R01. Pendiente del correlativo H que asigna Omar Quispe Vargas.
- La corrección observada en `app.php:71` (modo corregido) servirá de base para la nueva prueba RT en LC-COD-05 y para la regla de consultas parametrizadas del manual.

## 8. Revisión y resolución

| Revisor real | Fecha real | Alcance de revisión y caso reproducido | Observación | Respuesta y evidencia adicional | Resultado de revisión |
|---|---|---|---|---|---|
| Alex David Tola Julián | 07/12/2026 | Revisó la cédula, sus evidencias (EV-ACC-01-001 a 008) y la conclusión del caso determinante A-L4-V (CM-01) | Sin observaciones | — | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Omar Quispe Vargas | 07/12/2026 | Preparación de instancias aisladas, ejecución de 20 casos, inspección de código y redacción | | LC-ACC-01, EV-ACC-01-001 a 008 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
