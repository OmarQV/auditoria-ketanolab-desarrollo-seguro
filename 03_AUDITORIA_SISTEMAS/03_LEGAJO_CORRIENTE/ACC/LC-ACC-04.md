# LC-ACC-04 — CSRF y cierre de sesión

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-ACC-04 |
| Autor | Omar Quispe Vargas |
| Revisor asignado | Alex David Tola Julián |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 18:45 (UTC−4, La Paz); registros técnicos en UTC 22:45 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; puertos de la guía (LAB-A 8081/8181, LAB-B 8082/8182), bases restablecidas desde el seed por modo |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, árbol sin cambios locales |
| Herramientas | Node.js v24.22.1 (node:sqlite 3.53.4); PHP CLI 8.2.12 con pdo_sqlite (SQLite 3.39.2) |
| Modos | Vulnerable (V) y corregido (C), bases independientes |
| Referencia de autorización y alcance | PL-01 y PL-10; pruebas locales con datos sintéticos. La aceptación firmada se conserva en GOB-01 cuando se reciba |
| Programa y criterio | PL-07, LC-ACC-04; C-04 de PL-06. Requisitos v5.0.0-3.5.1, v5.0.0-3.5.3 y v5.0.0-7.4.1 de OWASP ASVS 5.0.0 (N-04). Control 5.15 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05) |
| Riesgo de planificación | R07 de PL-05 (cambio de datos sin verificar la solicitud del usuario; P3 × I3 = 9 Medio) |
| Estado de trabajo | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar que las mutaciones se verifican con un token CSRF, que un método GET no modifica datos, y que al cerrar sesión la operación protegida deja de estar disponible (invalidación real).

**Control esperado y condición para aceptarlo:**
- Una mutación (PATCH/POST) sin token CSRF, o con token inválido, se rechaza con 403; con token válido se acepta.
- Un GET no cambia datos (el cambio de correo por navegación devuelve 405 en el modo corregido).
- Tras cerrar sesión, una consulta protegida devuelve 401.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-04 | Sesión y mutaciones se verifican, con cierre efectivo | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-3.5.1** | Validar con token anti-CSRF o cabeceras adicionales que las solicitudes sensibles se originan en la propia aplicación | Cap. V3 «Web Frontend Security», sección V3.5 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-3.5.3** | Las solicitudes a funcionalidad sensible usan POST/PUT/PATCH/DELETE, no métodos «safe» como GET/HEAD/OPTIONS | Cap. V3, sección V3.5 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-7.4.1** | Al terminar la sesión (logout) la aplicación impide cualquier uso posterior de la misma | Cap. V7 «Session Management», sección V7.4 |
| N-03 ISO/IEC 27002:2022, **control 5.15 «Control de acceso»** | Las reglas de acceso se aplican por recurso y solicitud | Cláusula 5.15 |
| N-05 NIST SP 800-218 (SSDF 1.1), **PW.5.1** | Aplicar prácticas de codificación segura según el lenguaje y entorno | Tabla de prácticas, grupo PW |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | Verificar la evidencia y comparar hallazgo con criterio | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Verificación de mutaciones (CSRF) y cierre de sesión: `PATCH /api/profile` y `POST /api/logout` en ambos sistemas; `GET /api/profile/email` en LAB-A (CM-05) |
| Muestra y selección por riesgo | Mutación de perfil con token válido/ausente/inválido; cambio de correo por GET; logout seguido de consulta protegida. Total: 14 casos (7 LAB-A + 7 LAB-B) |
| Roles y cuentas sintéticas | `lucia@example.test` (LAB-A buyer, LAB-B holder). Contraseña sintética por variable de entorno, no guardada |
| Estado inicial y punto de recuperación | Nombre de Lucía «Lucía Demo», correo `lucia@example.test`; 2 pedidos (LAB-A), 3 vehículos (LAB-B). Bases restablecidas al seed antes y después |
| Exclusiones y limitaciones | Las cabeceras de seguridad (CSP, nosniff) se evalúan en LC-INF-03. No se probaron otras mutaciones más allá del perfil |
| Datos equivalentes entre modos | Mismas cuentas y cargas útiles en V y C; bases independientes sembradas igual |

## 4. Casos y resultados

| Caso | Sistema / modo | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|
| A-CSRF-V | LAB-A / V | `PATCH /api/profile` `{"name":"Lucia V-Audit"}` sin token | 403 (mutación sin token) | **200**; nombre `Lucía Demo` → `Lucia V-Audit` | EV-ACC-04-002 | **D** |
| A-CSRF-C-sin | LAB-A / C | `PATCH /api/profile` sin token | 403 | 403 «Token CSRF inválido.»; sin cambio | EV-ACC-04-003 | **V** |
| A-CSRF-C-inv | LAB-A / C | `PATCH /api/profile` con token inválido | 403 | 403; sin cambio | EV-ACC-04-003 | **V** |
| A-CSRF-C-val | LAB-A / C | `PATCH /api/profile` con token válido | 200 (legítimo) | 200; nombre → `Lucia C-Valido` | EV-ACC-04-003 | **V** |
| A-GET-V | LAB-A / V | `GET /api/profile/email?email=cambio@example.test` | Sin cambio (o 405) | **200**; correo `lucia@example.test` → `cambio@example.test` | EV-ACC-04-002 | **D** |
| A-GET-C | LAB-A / C | `GET /api/profile/email?email=…` | 405 | 405 «Utiliza PATCH con token CSRF.»; sin cambio | EV-ACC-04-003 | **V** |
| A-LOGOUT-V | LAB-A / V | login → `GET /api/orders` → logout → `GET /api/orders` | 200 antes, 401 después | 200 → 401 | EV-ACC-04-002 | **V** |
| A-LOGOUT-C | LAB-A / C | Igual (con token en logout) | 200 → 401 | 200 → 401 | EV-ACC-04-003 | **V** |
| B-CSRF-V | LAB-B / V | `PATCH /api/profile` `{"name":"Lucia B-V"}` sin token | 403 | **200**; nombre → `Lucia B-V` | EV-ACC-04-004 | **D** |
| B-CSRF-C-sin | LAB-B / C | `PATCH /api/profile` sin token | 403 | 403; sin cambio | EV-ACC-04-005 | **V** |
| B-CSRF-C-inv | LAB-B / C | `PATCH /api/profile` con token inválido | 403 | 403; sin cambio | EV-ACC-04-005 | **V** |
| B-CSRF-C-val | LAB-B / C | `PATCH /api/profile` con token válido | 200 (legítimo) | 200; nombre → `Lucia B-Valido` | EV-ACC-04-005 | **V** |
| B-LOGOUT-V | LAB-B / V | login → `GET /api/vehicles` → logout → `GET /api/vehicles` | 200 → 401 | 200 → 401 | EV-ACC-04-004 | **V** |
| B-LOGOUT-C | LAB-B / C | Igual (con token en logout) | 200 → 401 | 200 → 401 | EV-ACC-04-005 | **V** |

## 5. Procedimiento realmente ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | `npm run reset` (vulnerable y secure); `npm run lab` y `npm run secure`; `/api/health` `ok` en los cuatro puertos | 07/12/2026 22:45 UTC | Salida de consola del autor |
| 2 | Todos | Inspección del código: `app.php:58` y `:62` (mutation_guard solo en C), `app.php:120-123` (GET cambia correo en V), `app.php:76` (logout); `server.mjs:41` (CSRF solo en C) y `:50` (logout) | 22:45 UTC | EV-ACC-04-006 |
| 3 | Todos | Script `EV-ACC-04-001`: `GET /api/session` → `POST /api/login` → `PATCH /api/profile` (sin/ inválido/ válido token), `GET /api/profile/email` y logout + consulta protegida. Se lee la base (solo lectura) antes y después | 22:45 UTC | EV-ACC-04-002 a 005 |
| 4 | Todos | Los casos de logout se ejecutaron primero para no verse afectados por el cambio de correo del caso CM-05 | 22:45 UTC | EV-ACC-04-007 |
| 5 | Todos | `npm run reset` para restablecer las bases al seed al terminar | 22:46 UTC | Salida de consola del autor |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-ACC-04-001 | Todos | Script de ejecución de los 14 casos | Omar Quispe Vargas, 07/12/2026 | 4c14f1523d85646cd55fd897f267144be10ce62409a802a27deede8d894fb63e | Pública |
| EV-ACC-04-002 | LAB-A / vulnerable | Casos LAB-A V (CSRF, GET correo, logout) | Script, 22:45 UTC | 55506077298c1774254811ebdcd70725e9a7ceaa85a897e8dab449fd95d23035 | Pública (datos sintéticos) |
| EV-ACC-04-003 | LAB-A / corregido | Casos LAB-A C | Script, 22:45 UTC | 1b26548a36dcbf48a9ce07c7d0a3763e94c5c407bd3eb50ea60ab6ec5558d14f | Pública |
| EV-ACC-04-004 | LAB-B / vulnerable | Casos LAB-B V | Script, 22:45 UTC | d6c1eb762e3c2c92160730dd5e78d6b66897d1c70f1146a8427ef23d8e6ca088 | Pública |
| EV-ACC-04-005 | LAB-B / corregido | Casos LAB-B C | Script, 22:45 UTC | d5827f8c042bd05fab0254cf503dad764a6c3a6a2b2008f49ac04ee2d0f4f56c | Pública |
| EV-ACC-04-006 | Todos | Líneas de código (CSRF, GET correo, logout) | Lectura con grep, 22:45 UTC | 052899377695dbcc3dfcad5a383d6a774a63d92dc8b77f8ff6f8d08abafd904d | Pública |
| EV-ACC-04-007 | Todos | Resumen de los 14 casos | Script, 22:45 UTC | 9d5964975f631a1e2a5c04622c22eba0e6975b1805a6cccbf59ad746f5d73003 | Pública |

Todos los soportes son originales, sin transformación posterior. Cookies, tokens CSRF y contraseñas omitidos.

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / vulnerable | C-04; v5.0.0-3.5.1; v5.0.0-3.5.3 | **Deficiencia comprobada** | **CSRF:** `app.php:58` solo verifica el token en modo corregido; en V, el `PATCH` sin token devolvió 200 y persistió el nombre. **GET que cambia estado:** `app.php:120-123` permite cambiar el correo con `GET /api/profile/email` en V (correo cambió a `cambio@example.test`), incumpliendo v5.0.0-3.5.3. El logout sí invalidó la sesión (200→401) | Perfil y correo de un usuario; no se probaron otras mutaciones |
| LAB-A / corregido | C-04 | Conforme en la muestra | El token se exige (`mutation_guard`); `PATCH` sin/inválido token → 403, con token válido → 200. El `GET` de correo devuelve 405. Logout invalida (200→401) | Mutación de perfil, GET de correo y logout |
| LAB-B / vulnerable | C-04; v5.0.0-3.5.1 | **Deficiencia comprobada** | `server.mjs:41` solo exige token en C; en V el `PATCH` sin token devolvió 200 y persistió el nombre. El logout sí invalidó la sesión (200→401) | Mutación de perfil y logout |
| LAB-B / corregido | C-04 | Conforme en la muestra | `server.mjs:41` exige `X-CSRF-Token`; sin/inválido token → 403, con token válido → 200. Logout invalida (200→401) | Mutación de perfil y logout |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **ambos laboratorios en modo vulnerable** las mutaciones se aceptan sin token CSRF (VP-08 en LAB-B y su equivalente en LAB-A), lo que incumple C-04 y v5.0.0-3.5.1. Además, en LAB-A vulnerable un **GET** cambia el correo (CM-05), incumpliendo v5.0.0-3.5.3.
- El **cierre de sesión es efectivo en ambos sistemas y modos**: tras el logout la consulta protegida devuelve 401.
- Los modos corregidos verifican el token y bloquean el cambio por GET.
- El resultado se refiere al laboratorio en el commit indicado; no describe sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se proponen dos hallazgos: H-005 (mutaciones sin verificación de token CSRF, LAB-A y LAB-B) y H-006 (cambio de estado por GET, LAB-A), ambos con riesgo R07.
- Las correcciones observadas servirán para las nuevas pruebas RT y las reglas de CSRF y métodos HTTP del manual.

## 8. Revisión y resolución

| Revisor real | Fecha real | Alcance de revisión y caso reproducido | Observación | Respuesta y evidencia adicional | Resultado de revisión |
|---|---|---|---|---|---|
| Alex David Tola Julián | 07/12/2026 | Revisó la cédula, sus evidencias (EV-ACC-04-001 a 007) y los casos determinantes de CSRF, GET y logout | Sin observaciones | — | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Omar Quispe Vargas | 07/12/2026 | Ejecución de 14 casos de CSRF y cierre de sesión, inspección de código y redacción | | LC-ACC-04, EV-ACC-04-001 a 007 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
