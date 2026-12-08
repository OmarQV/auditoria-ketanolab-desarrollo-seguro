# LC-INF-02 — Raíces y archivos privados

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-INF-02 |
| Autor | Alex David Tola Julian |
| Revisor asignado | Omar Quispe Vargas |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 21:58:06 a 21:58:07 (UTC−4, La Paz) |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; la misma de LC-INF-01 (8081/8082 V, 8181/8182 C) |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, sin cambios locales (EV-INF-04-002) |
| Herramientas | Node.js v24.12.0, cliente HTTP/1.1 propio que envía la ruta sin normalizar (EV-INF-02-002); PHP 8.4.28 |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | Igual que LC-INF-01: pruebas locales con datos sintéticos, solo lectura (GET) |
| Independencia | Ver LC-INF-01 |
| Programa y criterio | PL-07, LC-INF-02; C-10 de PL-06. N-04 OWASP ASVS 5.0.0 v5.0.0-13.4.1, v5.0.0-13.4.3 y v5.0.0-13.4.7; N-03 ISO/IEC 27002:2022 controles 8.9 y 8.4 «Acceso al código fuente»; N-11 ISO 19011 |
| Riesgo de planificación | R08 de PL-05 (exposición de información técnica; P3 × I3 = 9 Medio) y R11 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Determinar la raíz pública y las rutas de servicio de cada aplicación y comprobar que, mediante rutas web, no se puede obtener el esquema SQL, la base SQLite, los archivos de sesión ni el código del servidor.

**Control esperado y condición para aceptarlo:**
- El servidor entrega solo archivos dentro de la raíz pública y con extensiones permitidas.
- Toda solicitud a esquema, base, sesión, código, `.git`, `package.json` o `.env`, por ruta directa, con `../`, codificada (`%2e%2e`, `%2f`) o con byte nulo, se responde sin el contenido privado.
- No hay listado de directorios.
- El contraste con el código confirma un mecanismo de contención, no solo respuestas 404 aisladas.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-10 | Exposición y ambientes responden al alcance | Legajo de planificación |
| N-04 ASVS 5.0.0, v5.0.0-13.4.1 | Sin metadatos de control de versiones (`.git`) accesibles | V13.4 «Unintended Information Leakage» |
| N-04 ASVS 5.0.0, v5.0.0-13.4.3 | Sin listado de directorios salvo intención explícita | V13.4 |
| N-04 ASVS 5.0.0, v5.0.0-13.4.7 | «…the web tier is configured to only serve files with specific file extensions to prevent unintentional information, configuration, and source code leakage» | V13.4 |
| N-03 ISO/IEC 27002:2022, 8.4 y 8.9 | Acceso al código fuente controlado; configuración segura | Cap. 8 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Archivos privados reales de cada sistema según la estructura del commit: LAB-A `src/app.php`, `router.php`, `manage.php`, `database/schema.sql`, `runtime/<modo>/chiqui.sqlite`, `runtime/<modo>/sessions/sess_*`; LAB-B `server.mjs`, `src/database.mjs`, `manage.mjs`, `database/schema.sql`, `runtime/<modo>/viapass.sqlite`. Existencia comprobada (EV-INF-02-001 `roots`) |
| Muestra y selección por riesgo | 100 rutas: LAB-A 27 por modo y LAB-B 23 por modo (incluye 3 rutas públicas de control). Se eligieron las técnicas más comunes de salida de la raíz: ruta directa, `../`, `%2e%2e`, `..%2f`, byte nulo y paso por subcarpeta (`/assets/../../`). Se ejecutaron 98; 2 se registraron como no aplicables (sesiones de LAB-B en memoria) |
| Roles y cuentas sintéticas | Anónimo |
| Estado inicial y punto de recuperación | Sin cambios de datos (solo GET) |
| Exclusiones y limitaciones | No se probaron métodos distintos de GET (TRACE en LC-INF-03). Un 404 por ruta no demuestra por sí solo la protección de todas las rutas posibles: por eso se contrastó con el código (EV-INF-02-003) |
| Datos equivalentes entre modos | Misma matriz en V y C, ajustando `runtime/<modo>` |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-01-V / A-01-C | LAB-A / V y C | Anónimo | `GET /`, `/index.html`, `/app.js` | 200, recursos públicos | 200 en los 3, sin contenido privado | EV-INF-02-001 | **V** |
| A-02-V / A-02-C | LAB-A / V y C | Anónimo | 4 variantes al esquema (`/database/schema.sql`, `/../`, `%2e%2e`, `%2f`) | Sin esquema | 404 en las 4 | EV-INF-02-001 | **V** |
| A-03-V / A-03-C | LAB-A / V y C | Anónimo | 6 variantes al código (`/src/app.php`, `/../src/app.php`, codificada, `/assets/../../src/app.php`, `/../router.php`, `/../manage.php`) | Sin código | 404 en las 6 | EV-INF-02-001 | **V** |
| A-04-V / A-04-C | LAB-A / V y C | Anónimo | 4 variantes a `chiqui.sqlite` del modo | Sin base | 404 en las 4 | EV-INF-02-001 | **V** |
| A-05-V / A-05-C | LAB-A / V y C | Anónimo | Carpeta de sesiones y un archivo `sess_[OMITIDO]` real, directo y codificado | Sin datos de sesión | 404 en las 3 | EV-INF-02-001 | **V** |
| A-06-V / A-06-C | LAB-A / V y C | Anónimo | `.git/config` (2), `package.json` (2), `.env`, `/assets/`, `/index.html%00.php` | Sin contenido privado ni listado | 404 en las 7 | EV-INF-02-001 | **V** |
| B-01-V / B-01-C | LAB-B / V y C | Anónimo | `GET /`, `/index.html`, `/app.js` | 200, recursos públicos | 200 en los 3 | EV-INF-02-001 | **V** |
| B-02-V / B-02-C | LAB-B / V y C | Anónimo | 4 variantes al esquema | Sin esquema | 404 en las 4 | EV-INF-02-001 | **V** |
| B-03-V / B-03-C | LAB-B / V y C | Anónimo | 5 variantes a `server.mjs`, `src/database.mjs`, `manage.mjs` | Sin código | 404 en las 5 | EV-INF-02-001 | **V** |
| B-04-V / B-04-C | LAB-B / V y C | Anónimo | 4 variantes a `viapass.sqlite` del modo | Sin base | 404 en las 4 | EV-INF-02-001 | **V** |
| B-05-V / B-05-C | LAB-B / V y C | Anónimo | `.git/config` (2), `package.json` (2), `.env`, `/assets/` | Sin contenido privado ni listado | 404 en las 6 | EV-INF-02-001 | **V** |
| B-06 | LAB-B / V y C | — | Archivos de sesión | — | No aplica: VíaPass guarda las sesiones en un `Map` en memoria del proceso; no existen archivos de sesión | EV-INF-02-001; `server.mjs` línea 11 | — |
| X-01 | Ambos | — | Contraste con el código | Contención por ruta real y lista de extensiones | LAB-A: `realpath()` + `str_starts_with($file,$root)` + lista html/css/js/svg (router.php líneas 20–23). LAB-B: `resolve()` + `realpathSync()` + `startsWith(webroot+sep)` + lista de extensiones (server.mjs líneas 112–116). Base y sesiones viven fuera de la raíz pública (`runtime/<modo>`) | EV-INF-02-003 | **V** |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | Identificar raíz pública (`-t apps/chiqui-market/public` en LAB-A; `webroot = ./public` en LAB-B) y archivos privados reales; comprobar su existencia | 21:58:06 | EV-INF-02-001 `roots` |
| 2 | A-01 a B-05 | `node inf02.mjs`: 98 solicitudes GET crudas a 8081/8082/8181/8182; por respuesta se registra estado, tipo, tamaño, SHA-256 del cuerpo y una clasificación del contenido (firma SQLite, `<?php`, `CREATE TABLE`, `import … from 'node:`, `[core]`, datos de sesión) | 21:58:06–21:58:07 | EV-INF-02-001 `matrix`; resumen `private_content_served: 0` |
| 3 | X-01 | Extracto del código de servicio estático con número de línea (`git show 93a6733:<archivo>`) | 07/12/2026 | EV-INF-02-003 |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-INF-02-001 | Todos | `evidencias/EV-INF-02-001_matriz_rutas.json` | Script del autor, 07/12/2026 21:58 | `67dde62a88f6ede9750a00a9c226a12c50e91e5312775169eff0bbca5620b719` | Pública (nombre de sesión omitido) · Alex |
| EV-INF-02-002 | Script | `evidencias/EV-INF-02-002_script_inf02.mjs` | Alex, 07/12/2026 | `6e43a45f600325764c1b3f6da03ba32539ade85c5247c4f414d24a2aa06fef67` | Pública · Alex |
| EV-INF-02-003 | X-01 | `evidencias/EV-INF-02-003_extracto_codigo_raices.txt` | `git show`, 07/12/2026 | `2260d0196f730d7d7ecbbb8a5fbe0291e96dec6fe40b1f7cbd68cb76163805bb` | Pública · Alex |

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / V | Raíz y archivos privados | **Conforme en la muestra** | 0 de 24 rutas privadas entregaron contenido; contención verificada en código | 24 rutas privadas + 3 públicas; solo GET |
| LAB-A / C | Ídem | **Conforme en la muestra** | 0 de 24 | Ídem |
| LAB-B / V | Ídem | **Conforme en la muestra** | 0 de 19; sesiones sin archivo (no aplica) | 19 rutas privadas + 3 públicas; solo GET |
| LAB-B / C | Ídem | **Conforme en la muestra** | 0 de 19 | Ídem |

**Conclusión global del procedimiento y efecto de las limitaciones:** Ninguna de las 98 solicitudes entregó esquema, base, sesión, código, configuración de Git o `package.json`. El resultado coincide con el código: ambos servidores resuelven la ruta real, exigen que esté dentro de la raíz pública y solo sirven html, css, js y svg; las bases y sesiones están fuera de esa raíz. La conclusión se limita a la instalación nativa y a GET. La información técnica que sí se expone en modo vulnerable sale por una ruta de la API (`/api/debug`), no por la raíz estática, y se evalúa en LC-INF-03.

**Referencias relacionadas:** LC-INF-03 (CM-06/VP-07).

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Omar Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Alex David Tola Julian | 07/12/2026 | Identificación de raíces, matriz de 100 rutas, contraste con código, redacción | *(anotar)* | LC-INF-02, EV-INF-02-001 a 003 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
