# LC-INF-04 — Ambiente, versiones y separación

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-INF-04 |
| Autor | Alex David Tola Julian |
| Revisor asignado | Omar Quispe Vargas |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 21:55 (baseline) y 22:00:02 a 22:00:40 (UTC−4, La Paz) |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass; ambiente de ejecución del equipo del autor |
| Instalación y modalidad | Nativa (Windows 11 Pro 10.0.26200 x64). Docker Desktop instalado pero detenido: Compose no ejecutado |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, árbol sin cambios (`git status --short` vacío) |
| Herramientas | Node.js v24.12.0; npm; PHP 8.4.28 NTS; `npm run baseline`; `Get-CimInstance`, `icacls`, `whoami /groups`; scripts EV-INF-04-003 y EV-INF-04-004 |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | Igual que LC-INF-01. Solo se crearon registros sintéticos con un cliente sintético y se respaldó la base antes |
| Independencia | Ver LC-INF-01 |
| Programa y criterio | PL-07, LC-INF-04; C-10 y C-11 de PL-06. N-03 ISO/IEC 27002:2022 controles 8.9 «Gestión de la configuración», 8.31 «Separación de los entornos de desarrollo, prueba y producción» y 8.32 «Gestión de cambios»; N-05 NIST SP 800-218 PO.5.1 (ambientes separados y protegidos); N-11 ISO 19011 |
| Riesgo de planificación | R11 de PL-05 (componente sin procedencia verificable; P3 × I3 = 9 Medio) |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Registrar el ambiente efectivo (sistema, intérpretes, motor de base, usuario de proceso, variables y modo), contrastarlo con la línea base del commit y comprobar que las bases y sesiones de V y C están separadas, de modo que una operación en un modo no altera el otro.

**Control esperado y condición para aceptarlo:**
- El commit y las huellas del código coinciden con la línea base publicada por el laboratorio; las diferencias de versión de las herramientas quedan documentadas.
- Cada proceso corre con el modo que declara y sin privilegios elevados.
- V y C usan archivos de base y carpetas de sesión distintos; una escritura en V no aparece en C.
- No hay `.env` ni secretos en el árbol.
- Si se usa Compose, puertos publicados en `127.0.0.1` y contenedores sin privilegios.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-10 y C-11 | Ambientes acordes al alcance; componentes y versiones con procedencia verificable | Legajo de planificación |
| N-03 ISO/IEC 27002:2022, 8.9 | Configuraciones establecidas, documentadas y monitoreadas | Cap. 8 |
| N-03 ISO/IEC 27002:2022, 8.31 | Entornos de desarrollo, prueba y producción separados y protegidos | Cap. 8 |
| N-03 ISO/IEC 27002:2022, 8.32 | Cambios sujetos a gestión | Cap. 8 |
| N-02 NIST SP 800-218, PO.5.1 | Separar y proteger cada ambiente de desarrollo | Práctica PO.5 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Las 4 instancias en ejecución, los archivos de `runtime/` y la configuración declarada (`package.json`, `scripts/lab.mjs`, `compose.yaml`, Dockerfiles) |
| Muestra y selección por riesgo | Las 4 instancias completas. Prueba de separación: 1 escritura por sistema en V (vehículo en LAB-B y reseña en LAB-A), con conteo antes y después en V y C |
| Roles y cuentas sintéticas | `lucia@example.test` (cliente) en ambos sistemas, contraseña sintética del README |
| Estado inicial y punto de recuperación | Respaldo `backups/vulnerable/2026-12-08T02-00-11-181Z` con `node scripts/lab-data.mjs backup vulnerable` (estado 0) antes de escribir. Para restaurar: `npm run reset` o restaurar el respaldo |
| Exclusiones y limitaciones | Compose/Docker no ejecutado (daemon detenido): sin digest de imágenes ni prueba de contenedores, solo revisión estática. Las variables de entorno de un proceso en Windows no se leen directamente: el modo efectivo se determinó por `GET /api/session` y la línea de comandos. Las versiones de Node y PHP del autor difieren de las de la línea base |
| Datos equivalentes entre modos | Misma operación y conteo en V y C |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| X-01 | Código | — | `git rev-parse HEAD`, `git status`, `npm run baseline` | Commit 93a6733 limpio; huellas iguales a la línea base | Commit 93a6733 sin cambios; las huellas de los archivos fuente coinciden con la línea base del laboratorio (ambos clonados en Windows con CRLF) | EV-INF-04-002 | **V** |
| X-02 | Herramientas | — | Versiones efectivas | Documentadas y compatibles | Node v24.12.0 (base: v24.22.1); PHP 8.4.28 con SQLite 3.54.1 (base: PHP 8.2.12); SQLite de Node 3.50.4. `npm test` 44/44 aprobadas con estas versiones | EV-INF-04-001 `versions`; EV-INF-04-002 | **D** — diferencia documentada |
| X-03 | 4 instancias | — | Propietario del proceso y elevación | Usuario sin privilegios elevados | Procesos de `Windows\[usuario-local]`; consola **no elevada**. El usuario pertenece al grupo local Administradores (con UAC, el token del proceso es filtrado) | EV-INF-04-001 `processes`, `shell_elevated`, `user_in_local_administrators` | **V** |
| X-04 | 4 instancias | Anónimo | Modo declarado vs. efectivo | Coinciden | 8081/8082 `vulnerable`, 8181/8182 `secure` | EV-INF-04-001 `declared`, `effective` | **V** |
| X-05 | `runtime/` | — | Archivos por modo y permisos | Bases y sesiones distintas | `runtime/vulnerable` y `runtime/secure` con `chiqui.sqlite`, `viapass.sqlite` y `sessions/` propios. Permisos heredados del perfil: usuario F, SYSTEM F, Administradores F, CodexSandboxUsers RX y un SID de AppContainer F. El `mkdir` con modo 0700 no tiene efecto en Windows | EV-INF-04-001 `data_separation` | **V** (permisos: ver §7) |
| B-01 | LAB-B / V → C | lucia | `POST /api/vehicles` en V con placa `LAB-INF04` | 201 en V; C sin cambio | Antes: V y C = [LAB-101, LAB-102]. Después: V = [LAB-101, LAB-102, LAB-INF04]; C sin cambio | EV-INF-04-001 `data_separation.write_test` | **V** |
| A-01 | LAB-A / V → C | lucia | `POST` reseña del producto 1 en V | 201 en V; C sin cambio | Antes: 1 reseña en V y en C. Después: V = 2, C = 1 | EV-INF-04-001 | **V** |
| X-06 | Árbol | — | Buscar `.env` y secretos | Ninguno | Sin `.env`; únicas credenciales: la contraseña sintética documentada | EV-INF-04-001 | **V** |
| X-07 | Compose (estático) | — | Revisión de `compose.yaml` y Dockerfiles | Puertos en loopback; sin privilegios | Puertos `127.0.0.1:…`, `read_only`, `cap_drop: [ALL]`, `no-new-privileges`, usuarios no root, volúmenes separados por modo. Imágenes base por etiqueta, **sin digest** fijado | EV-INF-04-001 `compose` | **I** — no ejecutado |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | X-01, X-02 | `git rev-parse HEAD`; `git status --short`; `npm ci --ignore-scripts`; `npm run baseline`; `npm run check`; `npm test` | 21:55 | EV-INF-04-002 |
| 2 | X-02 a X-06 | `node inf04.mjs`: versiones, procesos (`Get-CimInstance Win32_Process` con propietario), elevación (`whoami /groups`), modo efectivo, `icacls` de `runtime/<modo>` | 22:00:02 | EV-INF-04-001 |
| 3 | B-01, A-01 | Respaldo de V; conteo antes; escritura en V como lucia; conteo después en V y C | 22:00:11–22:00:40 | EV-INF-04-001 `data_separation` |
| 4 | — | Anonimización: rutas absolutas, nombre de usuario y SID reemplazados por marcadores con `scrub.py` | 07/12/2026 | EV-INF-04-004 |
| 5 | X-07 | Lectura de `compose.yaml` y `docker/*.Dockerfile` en el commit | 07/12/2026 | EV-INF-04-001 `compose` |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-INF-04-001 | X-02 a X-07, A-01, B-01 | `evidencias/EV-INF-04-001_configuracion_ambiente.json` | Script del autor, 07/12/2026 22:00 | `a0ae7919…` (completo en el índice de evidencias INF) | Derivada: rutas, usuario y SID anonimizados · Alex |
| EV-INF-04-002 | X-01 | `evidencias/EV-INF-04-002_baseline_ketanolab-apps.json` | `npm run baseline`, 07/12/2026 21:55 | `f52a91c4…` | Pública · Alex |
| EV-INF-04-003 | Script | `evidencias/EV-INF-04-003_script_inf04.mjs` | Alex | `a398db3f…` | Pública · Alex |
| EV-INF-04-004 | Anonimización | `evidencias/EV-INF-04-004_script_anonimizacion.py` | Alex | `7010a5b6…` | Pública · Alex |

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / V y C | Ambiente identificado; separación de datos | **Conforme en la muestra** | Commit limpio; modo efectivo correcto; la reseña creada en V no aparece en C | Instalación nativa; 1 escritura |
| LAB-B / V y C | Ídem | **Conforme en la muestra** | El vehículo creado en V no aparece en C | Ídem |
| Compose (ambos) | Contenedores restringidos | **No evaluado por limitación** | Docker detenido; solo revisión estática favorable, con imágenes sin digest | Sin ejecución |

**Conclusión global del procedimiento y efecto de las limitaciones:** El ambiente queda identificado y es reproducible: el código coincide con la línea base y las diferencias de versión de Node (24.12 frente a 24.22) y PHP (8.4 frente a 8.2) se documentan; las pruebas del laboratorio pasan igual. La separación entre modos es efectiva: una escritura en V no altera C.

Dos puntos para el revisor, sin hallazgo propuesto:
1. En Windows los permisos de `runtime/` son los heredados del perfil del usuario. El `0700` del código no restringe nada, y en este equipo otras identidades locales (CodexSandboxUsers, un AppContainer) tienen acceso. En un laboratorio local de un solo usuario el efecto es bajo, pero conviene documentarlo en la guía de operación del repositorio técnico.
2. Las imágenes base de Compose se fijan por etiqueta y no por digest, lo que reduce la procedencia verificable (C-11). Debe confirmarse si el coordinador ejecuta Compose.

**Referencias relacionadas:** LC-INF-01 (escucha en contenedor); LC-INF-05 (versión de Node en Vercel).

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Omar Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Alex David Tola Julian | 07/12/2026 | Baseline, inventario de ambiente, permisos, prueba de separación, anonimización, redacción | *(anotar)* | LC-INF-04, EV-INF-04-001 a 004 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
