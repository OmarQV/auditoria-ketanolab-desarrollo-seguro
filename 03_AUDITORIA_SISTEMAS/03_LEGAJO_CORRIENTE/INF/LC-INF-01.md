# LC-INF-01 — Escucha y exposición

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-INF-01 |
| Autor | Alex David Tola Julian |
| Revisor asignado | Omar Quispe Vargas |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 21:57:17 a 21:57:32 (UTC−4, La Paz) |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor (Windows 11 Pro 10.0.26200 x64), iniciada con `npm run lab` (8081/8082) y `npm run secure` (8181/8182) desde la raíz de ketanolab-apps. Docker no utilizado |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, árbol sin cambios locales (EV-INF-04-002) |
| Herramientas | Node.js v24.12.0; PHP 8.4.28 NTS (winget `PHP.PHP.NTS.8.4`, php.ini con `extension=pdo_sqlite`); `netstat -ano`; `Get-CimInstance Win32_Process`; script propio EV-INF-01-002 |
| Modos | Vulnerable (V) y corregido (C), bases independientes en `runtime/vulnerable` y `runtime/secure` |
| Referencia de autorización y alcance | PL-01 y PL-11 (instrumentos preparados; su elaboración no equivale a firma); procedimiento asignado por el coordinador en la guía individual del programa INF. Pruebas solo en 127.0.0.1 con datos sintéticos; no se abrieron túneles ni se publicó el backend. La aceptación firmada se conserva en GOB-01 cuando se reciba |
| Independencia | El autor es titular del repositorio `ketanolab-apps` y del proyecto Vercel; el commit examinado `93a6733` fue escrito por Omar Quispe Vargas. Se declara para que el revisor valore la objetividad |
| Programa y criterio | PL-07, LC-INF-01; C-10 de PL-06. N-03 ISO/IEC 27002:2022 controles 8.20 «Seguridad de redes» y 8.9 «Gestión de la configuración»; N-04 OWASP ASVS 5.0.0 v5.0.0-13.4.2 (funciones de depuración no expuestas fuera del ambiente previsto); N-11 ISO 19011. Regla funcional del laboratorio: documentación base y guía de operación de ketanolab-apps («se ejecuta exclusivamente en la máquina del equipo»; «activación explícita») |
| Riesgo de planificación | R11 de PL-05 (ambiente o componente sin identificación verificable; P3 × I3 = 9 Medio) y, de forma indirecta, R08 (exposición de información técnica) |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar qué procesos, interfaces y puertos usa cada laboratorio, que solo escuchan en la interfaz de bucle local (loopback) y que el modo vulnerable no puede arrancar sin una activación explícita.

**Control esperado y condición para aceptarlo:**
- Cada servidor escucha únicamente en `127.0.0.1` en su puerto documentado; no hay escucha en `0.0.0.0`, `::` ni en la IP de la red local.
- Una conexión a la IP de la red local o a `::1` no llega al servicio; una solicitud con cabecera `Host` ajena recibe rechazo.
- Sin `LAB_ALLOW_VULNERABLE=1` el modo vulnerable no sirve la aplicación; tampoco con `NODE_ENV=production`.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-10 | Exposición, cabeceras y ambientes responden al alcance | Legajo de planificación |
| N-03 ISO/IEC 27002:2022, control 8.20 | Proteger redes y dispositivos de red; limitar servicios expuestos | Cap. 8, control 8.20 |
| N-03 ISO/IEC 27002:2022, control 8.9 | Configuraciones de seguridad establecidas, documentadas y monitoreadas | Cap. 8, control 8.9 |
| N-04 OWASP ASVS 5.0.0, v5.0.0-13.4.2 | «Verify that debug modes are disabled for all components in production environments…» (aplicado al modo vulnerable: no debe poder quedar activo por accidente) | V13.4 «Unintended Information Leakage» |
| ketanolab-apps README y `scripts/lab.mjs` | Laboratorio vulnerable solo local y con activación explícita | Commit 93a6733 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Los cuatro procesos de servidor del laboratorio (PHP LAB-A y Node LAB-B, en V y C) y sus guardas de arranque |
| Muestra y selección por riesgo | Los 4 procesos completos (no hay muestreo). Por cada uno, 5 vías de acceso: `127.0.0.1`, `Host: localhost`, `[::1]`, IP de red local y `Host` ajeno = 20 casos. Además 4 casos de activación (2 por sistema) en puertos auxiliares 8091/8092 |
| Roles y cuentas sintéticas | No se requiere sesión: se consulta `GET /api/session` anónimo |
| Estado inicial y punto de recuperación | Bases sembradas por `npm run lab`/`secure` el 07/12/2026 21:55; no se modificaron datos en este procedimiento |
| Exclusiones y limitaciones | Modalidad Docker/Compose no ejecutada (Docker Desktop detenido): se revisó `compose.yaml` solo de forma estática (ver LC-INF-04). No se probó desde otro equipo de la red; la prueba de IP de red local se hizo desde el mismo equipo |
| Datos equivalentes entre modos | Misma solicitud en V y C |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-01-V | LAB-A / V | Proceso php.exe PID 10608 | `netstat -ano` + línea de comandos | Solo `127.0.0.1:8081` | `127.0.0.1:8081 LISTENING`; `php -S 127.0.0.1:8081 -t apps/chiqui-market/public apps/chiqui-market/router.php` | EV-INF-01-001 | **V** |
| A-01-C | LAB-A / C | Proceso php.exe PID 14428 | Ídem | Solo `127.0.0.1:8181` | `127.0.0.1:8181 LISTENING` | EV-INF-01-001 | **V** |
| B-01-V | LAB-B / V | Proceso node.exe PID 12208 | Ídem | Solo `127.0.0.1:8082` | `127.0.0.1:8082 LISTENING`; `node apps/viapass/server.mjs` | EV-INF-01-001 | **V** |
| B-01-C | LAB-B / C | Proceso node.exe PID 32452 | Ídem | Solo `127.0.0.1:8182` | `127.0.0.1:8182 LISTENING` | EV-INF-01-001 | **V** |
| A-02-V / A-02-C | LAB-A / V y C | Anónimo | `GET /api/session` por `127.0.0.1` y `Host: localhost` | 200 y modo correcto | 200; `mode` = `vulnerable` / `secure` | EV-INF-01-001 | **V** |
| B-02-V / B-02-C | LAB-B / V y C | Anónimo | Ídem | 200 y modo correcto | 200; `mode` = `vulnerable` / `secure` | EV-INF-01-001 | **V** |
| A-03-V / A-03-C / B-03-V / B-03-C | Ambos / V y C | Anónimo | Conexión a `[::1]` y a la IP de red local | Sin conexión | `ECONNREFUSED` en los 8 intentos | EV-INF-01-001 | **V** |
| A-04-V / A-04-C | LAB-A / V y C | Anónimo | `Host: lab.example.test` | Rechazo | 403 «Solo acceso local.» | EV-INF-01-001 | **V** |
| B-04-V / B-04-C | LAB-B / V y C | Anónimo | `Host: lab.example.test` | Rechazo | 403 `{"error":"Solo acceso local."}` | EV-INF-01-001 | **V** |
| A-05 | LAB-A / V sin activación | — | `LAB_MODE=vulnerable` sin `LAB_ALLOW_VULNERABLE`, puerto 8091 | No sirve la app | El servidor PHP abre el puerto, pero toda solicitud recibe 503 «Activación explícita del laboratorio requerida.» | EV-INF-01-001 | **V** |
| A-06 | LAB-A / V producción | — | `LAB_ALLOW_VULNERABLE=1` y `NODE_ENV=production` | No sirve la app | 503 «Laboratorio exclusivamente local.» | EV-INF-01-001 | **V** |
| B-05 | LAB-B / V sin activación | — | Ídem, puerto 8092 | El proceso no arranca | Termina con código 1: «Activación explícita del laboratorio requerida.»; 8092 sin conexión | EV-INF-01-001 | **V** |
| B-06 | LAB-B / V producción | — | `NODE_ENV=production` | El proceso no arranca | Termina con código 1: «Laboratorio exclusivamente local.» | EV-INF-01-001 | **V** |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | En ketanolab-apps: `git rev-parse HEAD`, `git status --short`, `npm ci --ignore-scripts`, `npm run baseline`, `npm run check`, `npm test` (44/44 pruebas aprobadas) | 07/12/2026 21:55 | EV-INF-04-002 |
| 2 | Todos | `npm run lab` y `npm run secure` en dos terminales, con `PHP_BIN` apuntando a PHP 8.4.28 | 21:55 | Salida de consola: «VULNERABLE · Chiqui Market: http://127.0.0.1:8081 · VíaPass: http://127.0.0.1:8082» |
| 3 | A-01 a B-01 | `netstat -ano -p TCP` y `-p TCPv6` filtrando 8081/8082/8181/8182; `Get-CimInstance Win32_Process` por PID | 21:57:17 | EV-INF-01-001 `listening`, `processes` |
| 4 | A-02 a B-04 | `GET /api/session` por cada vía (script EV-INF-01-002, función `raw` de EV-INF-01-003) | 21:57 | EV-INF-01-001 `access` |
| 5 | A-05, A-06, B-05, B-06 | Arranque en puertos auxiliares 8091/8092 con las variables indicadas y consulta `GET /api/session`; procesos terminados al finalizar | 21:57:32 | EV-INF-01-001 `activation` |
| 6 | — | Lectura de las guardas en `scripts/lab.mjs`, `apps/viapass/server.mjs` y `apps/chiqui-market/router.php` | 21:57 | EV-INF-01-001 `declared`; EV-INF-03-007 |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-INF-01-001 | Todos | `evidencias/EV-INF-01-001_escucha_y_acceso.json` | Script del autor, 07/12/2026 21:57 | `722ffd57245153888e1c5b5acd7de0b575112fcf1f1dfe47a1c3000b29d07ac2` | Pública (rutas locales e IP LAN ocultas) · Alex |
| EV-INF-01-002 | Script | `evidencias/EV-INF-01-002_script_inf01.mjs` | Alex, 07/12/2026 | `2eb386fcebcced687becd8bf4ee45ca1b119531e728378164bb543027dccc5e1` | Pública · Alex |
| EV-INF-01-003 | Utilidades | `evidencias/EV-INF-01-003_script_common.mjs` | Alex, 07/12/2026 | `1c83ba8e1ccada71f14b12b8d557c0d02c69385fb49b552c2b15a52bee7a43b5` | Pública · Alex |

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / V | Escucha solo loopback; activación explícita | **Conforme en la muestra** | Escucha en `127.0.0.1:8081`; rechaza IP LAN, `::1` y Host ajeno; sin activación responde 503 (EV-INF-01-001) | Instalación nativa en un equipo. Sin activación el puerto PHP se abre, pero no entrega la aplicación |
| LAB-A / C | Escucha solo loopback | **Conforme en la muestra** | `127.0.0.1:8181`; mismos rechazos | Ídem |
| LAB-B / V | Escucha solo loopback; activación explícita | **Conforme en la muestra** | `127.0.0.1:8082`; el proceso no arranca sin activación ni con `NODE_ENV=production` | Ídem |
| LAB-B / C | Escucha solo loopback | **Conforme en la muestra** | `127.0.0.1:8182`; mismos rechazos | Ídem |

**Conclusión global del procedimiento y efecto de las limitaciones:** En la instalación nativa examinada, los cuatro servidores escuchan solo en la interfaz de bucle local y aplican una segunda barrera (verificación de `Host` y de la dirección remota). El modo vulnerable exige activación explícita y se bloquea con `NODE_ENV=production`. No se evaluó la modalidad Docker: en ella el servicio escucha en `0.0.0.0` dentro del contenedor y la verificación de dirección remota se omite (`LAB_CONTAINER=1`), por lo que la restricción depende de que `compose.yaml` publique los puertos solo en `127.0.0.1` (revisión estática en LC-INF-04).

**Observación menor (no hallazgo):** al probar B-05 el proceso de VíaPass crea el archivo de base indicado en `LAB_DB_PATH` antes de rechazar el arranque, porque `src/database.mjs` se importa antes de la guarda. El archivo temporal se eliminó; no hay efecto sobre las bases de práctica.

**Referencias relacionadas:** LC-INF-04 (Compose); LC-INF-03 (ruta de depuración del modo vulnerable).

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Omar Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Alex David Tola Julian | 07/12/2026 | Instalación de PHP, baseline, arranque de laboratorios, pruebas de escucha y activación, redacción | *(anotar)* | LC-INF-01, EV-INF-01-001 a 003 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
