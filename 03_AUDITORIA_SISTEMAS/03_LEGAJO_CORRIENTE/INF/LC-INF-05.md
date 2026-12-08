# LC-INF-05 — Despliegue de demostración

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-INF-05 |
| Autor | Alex David Tola Julian |
| Revisor asignado | Omar Quispe Vargas |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 22:01:12 a 22:01:47 (UTC−4, La Paz) |
| Objeto y sistema | Vista estática de demostración de ketanolab-apps (LAB-A y LAB-B en modo demostración) publicada en Vercel |
| Instalación y modalidad | Compilación local con `npm run build:preview` → `dist/`; despliegue Vercel del proyecto `ketanolab`, `https://ketanolab.vercel.app`, despliegue `dpl_D6bVpyasVnAgE1Z2U9hV3ptzF8Hb` |
| Versión examinada | Commit `93a673361d3a254faffdac4c8fd3999271635414` (local y origen del despliegue) |
| Herramientas | Node.js v24.12.0; script propio EV-INF-05-003 (compilación, búsqueda de contenido privado, descarga de lo publicado y comparación de SHA-256) |
| Modos | Demostración (sin backend). Los modos V y C no se publican |
| Referencia de autorización y alcance | Igual que LC-INF-01. Solo lectura (GET) sobre el dominio propio del laboratorio en Vercel; sin pruebas a Ketanolab |
| Independencia | El autor es titular del proyecto Vercel y del repositorio. Ver LC-INF-01 |
| Programa y criterio | PL-07, LC-INF-05; C-10 y C-11 de PL-06. N-03 ISO/IEC 27002:2022 controles 8.31 y 8.32; N-04 OWASP ASVS 5.0.0 v5.0.0-13.4.1, 13.4.7, 3.4.1 a 3.4.6; N-11 ISO 19011. Regla del laboratorio: documentación base («la vista publicada es estática; el backend vulnerable no se publica») |
| Riesgo de planificación | R08 y R11 de PL-05 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar que la compilación de demostración y lo publicado en Vercel contienen solo la vista estática, sin servidor, base, esquema, sesiones, variables, código de depuración ni secretos, y que lo publicado coincide con lo compilado desde el commit examinado.

**Control esperado y condición para aceptarlo:**
- `dist/` y lo publicado no contienen código de servidor, SQLite, esquema, sesiones, variables `LAB_`, `/api/debug` ni secretos.
- Las rutas privadas del repositorio responden 404 (o rechazo genérico) en el despliegue.
- Las huellas de lo publicado coinciden con las de `dist/`.
- La configuración de publicación (`vercel.json`, `.vercelignore`) excluye explícitamente el backend y envía cabeceras de seguridad.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-10 y C-11 | Exposición acorde al alcance; procedencia verificable de lo publicado | Legajo de planificación |
| N-03 ISO/IEC 27002:2022, 8.31 y 8.32 | Separar el ambiente de práctica del publicado y controlar el cambio | Cap. 8 |
| N-04 ASVS 5.0.0, v5.0.0-13.4.1 y 13.4.7 | Sin metadatos de repositorio; solo extensiones previstas | V13.4 |
| N-04 ASVS 5.0.0, v5.0.0-3.4.1 a 3.4.6 | HSTS, CSP, nosniff, Referrer-Policy, frame-ancestors | V3.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Los 28 archivos de `dist/` y el despliegue de producción del proyecto Vercel |
| Muestra y selección por riesgo | Los 28 archivos (sin muestreo) para búsqueda y huellas; 18 rutas privadas representativas (API `/api/*` incluida `/api/debug`, `runtime/` y bases, `legacy/`, código de servidor, esquema, `package.json`, `compose.yaml`, documentación y pruebas) |
| Roles y cuentas sintéticas | Anónimo |
| Estado inicial y punto de recuperación | Sin cambios: la compilación es local y no se volvió a desplegar |
| Exclusiones y limitaciones | El historial de despliegues anteriores no se revisó. La configuración del proyecto Vercel (versión de Node) se leyó en el panel del titular, no por API |
| Datos equivalentes entre modos | No aplica (un solo modo publicado) |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| D-01 | Compilación | — | `npm run build:preview` | Termina sin error; solo archivos estáticos | Código de salida 0; 28 archivos html, css, js y svg (lista con tamaños) | EV-INF-05-001 `build`, `output_files` | **V** |
| D-02 | `dist/` | 28 archivos | Búsqueda de `.php`, `.sqlite`, firma SQLite, `<?php`, `CREATE TABLE`, `SYNTHETIC-NOT-A-SECRET`, `$2y$`, `LAB_`, `/api/debug`, originales institucionales y patrones de clave | Sin coincidencias | Sin coincidencias, salvo la contraseña sintética documentada precargada en `chiqui-market/client.js` y `viapass/client.js` (campo de solo lectura de la demostración) | EV-INF-05-001 `scan`; EV-INF-05-002 `demo_password_note` | **V** |
| D-03 | `dist/` | — | Referencias a `/api` en el cliente | Atendidas sin backend | Los clientes llaman a `/api/...`; `demo.js` intercepta y simula las respuestas en el navegador | EV-INF-05-001 `client_api_references` | **V** |
| D-04 | Configuración | — | `vercel.json`, `.vercelignore`, `engines` | Exclusión del backend y cabeceras | `vercel.json`: `buildCommand npm run build:preview`, `outputDirectory dist`, cabeceras de seguridad. `.vercelignore` excluye runtime, legacy, docs, tests, src, database, router, server, etc. | EV-INF-05-001 `publish_config` | **V** |
| D-05 | Configuración | — | Versión de Node declarada vs. proyecto Vercel | Coinciden | `package.json` `engines.node >=24.0.0 <25` y `.node-version` 24 (EV-INF-05-001). En el panel del proyecto Vercel, la versión de Node configurada es **26.x** (observación del autor, sin captura archivada) | EV-INF-05-001 `publish_config` | **I** — diferencia por confirmar con captura |
| D-06 | Despliegue | 28 archivos | Descarga de lo publicado y comparación SHA-256 con `dist/` | Iguales | 16 idénticos en bruto; 12 idénticos tras normalizar CRLF→LF (el clon local usa `core.autocrlf=true`, Vercel compila en LF); 0 diferentes | EV-INF-05-001 `deployment`; EV-INF-05-002 | **V** |
| D-07 | Despliegue | 18 rutas | `GET` a rutas privadas | 404 o rechazo genérico | 404 en 17; `app.php` 403 genérico de Vercel, sin contenido fuente | EV-INF-05-001 `deployment` | **V** |
| D-08 | Despliegue | `/` | Cabeceras en vivo | Cabeceras de seguridad | CSP, `X-Frame-Options: DENY`, `nosniff`, `no-referrer`, `Strict-Transport-Security` | EV-INF-05-001 `deployment` | **V** |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | D-01 a D-04 | `node inf05.mjs`: `npm run build:preview`, inventario y búsqueda en `dist/`, lectura de `vercel.json`, `.vercelignore` y `package.json` | 22:01:12 | EV-INF-05-001; script EV-INF-05-003 |
| 2 | D-06 a D-08 | Mismo script: descarga de los 28 archivos desde `https://ketanolab.vercel.app`, SHA-256, 18 rutas privadas y cabeceras de `/` | 22:01:20 | EV-INF-05-001 `deployment` |
| 3 | D-06 | Explicación de las 12 diferencias: `git ls-files --eol` (`i/lf w/crlf`) y nueva comparación con CRLF→LF | 22:01:47 | EV-INF-05-002 |
| 4 | D-05 | Lectura de la versión de Node en la configuración del proyecto Vercel (panel del titular) | 07/12/2026 | Sin captura: pendiente añadir EV si el revisor la requiere |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-INF-05-001 | D-01 a D-08 | `evidencias/EV-INF-05-001_build_y_despliegue.json` | Script del autor, 07/12/2026 22:01 | `798d8419…` (completo en el índice de evidencias INF) | Pública · Alex |
| EV-INF-05-002 | D-06 | `evidencias/EV-INF-05-002_contraste_huellas_despliegue.json` | Script del autor, 07/12/2026 22:01 | `9c876a47…` | Pública · Alex |
| EV-INF-05-003 | Script | `evidencias/EV-INF-05-003_script_inf05.mjs` | Alex | `f42097d9…` | Pública · Alex |

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| Demostración LAB-A y LAB-B (Vercel) | Solo vista estática; coincidencia con el commit | **Conforme en la muestra** | 28/28 archivos coinciden con `dist/`; sin contenido privado; rutas privadas 404; cabeceras presentes | Despliegue vigente; 18 rutas privadas; sin historial |
| Modos V y C | Publicación | **No aplicable justificado** | El backend no se publica (`.vercelignore`, `outputDirectory dist`); verificado por D-02 y D-07 | — |

**Conclusión global del procedimiento y efecto de las limitaciones:** La publicación de demostración no expone el backend vulnerable ni datos privados, y lo publicado corresponde al commit examinado (las 12 diferencias de huella se explican por los finales de línea). La única diferencia es la versión de Node del proyecto Vercel (26.x), distinta de la declarada en `engines` (24). La compilación es estática y no usa APIs de Node en ejecución, así que el efecto es bajo, pero afecta la reproducibilidad (C-11). Se recomienda fijar Node 24.x en el proyecto Vercel; queda como observación, sin hallazgo.

**Referencias relacionadas:** LC-INF-04 (versiones del ambiente).

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Omar Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Alex David Tola Julian | 07/12/2026 | Compilación, búsqueda, comparación de huellas con el despliegue, redacción | *(anotar)* | LC-INF-05, EV-INF-05-001 a 003 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
