# LC-SUM-01 — Inventario técnico de LAB-A y LAB-B

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-SUM-01 |
| Autor | Amílcar Quispe Santos |
| Revisor asignado | José Luis Quispe Vargas |
| Periodo planificado del trabajo SUM (académico) | 16/11/2026–07/12/2026; referencia de planificación individual, no sustituye las fechas efectivas |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 18:43–18:45, America/La_Paz (UTC−04:00); baseline y runtime capturados respectivamente a las 18:43:19 y 18:45:36 |
| Objeto y sistema | LAB-A — Chiqui Market; LAB-B — VíaPass |
| Instalación y modalidad | Entorno nativo local Windows x64; se inspeccionó la ruta de inicio nativa. No se inició ningún servidor ni contenedor |
| Versión examinada | `ketanolab-apps`, rama `main`, commit `93a673361d3a254faffdac4c8fd3999271635414`; árbol limpio |
| Modos | El inventario no depende del modo vulnerable/corregido. No se inició ni probó funcionalmente ninguno |
| Referencia de autorización y alcance | Inspección local de solo lectura de runtimes y configuración. No se ejecutaron pruebas funcionales; confirmar la autorización PL-01 antes de iniciarlas |
| Programa y criterio | PL-07, SUM-01; C-11 de PL-06: «Componentes y versiones tienen procedencia verificable»; ISO/IEC 27002:2022 controles 8.8, 8.9 y 5.21; NIST SP 800-218 PW.4; OWASP ASVS 5.0.0; ISO 19011 |
| Riesgo de planificación | R11 de PL-05: ambiente o componente sin identificación verificable |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** identificar la versión efectiva del runtime, SQLite y módulos requeridos para LAB-A y LAB-B, así como los componentes de integración y las imágenes declaradas para la alternativa Docker.

**Control esperado y condición para aceptarlo:** identificar cada componente utilizado, su versión, función y fuente verificable; diferenciar lo observado en el entorno nativo de las versiones declaradas para CI o Docker. La falta de un runtime o imagen no comprobados se registra como limitación, no se completa por inferencia.

**Fuente y localizador del requisito:** PL-06, C-11; PL-07, LC-SUM-01; requisitos técnicos de la documentación base del repositorio técnico. La guía del proyecto declara Node.js 24.x y PHP 8.2 o posterior con `pdo_sqlite`.

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Runtimes, módulos y configuración de ejecución, construcción e integración de las aplicaciones activas LAB-A y LAB-B en el baseline |
| Muestra y selección por riesgo | Ruta de inicio nativa de ambos sistemas; `package.json`, `package-lock.json`, `.node-version`, `scripts/lab.mjs`, fuentes de persistencia, Dockerfiles, `compose.yaml` y workflow de CI |
| Roles y cuentas sintéticas | No aplica: no se inició sesión ni se accedió a las aplicaciones |
| Estado inicial y punto de recuperación | Inspección de solo lectura; commit completo registrado y árbol de trabajo limpio. No se modificaron datos de laboratorio |
| Exclusiones y limitaciones | Sin proceso de aplicación activo; Docker Desktop/Linux engine no accesible, por lo que no se inspeccionaron imágenes instaladas, digest ni versiones dentro de contenedores |
| Datos equivalentes entre modos | No aplica al inventario estático de runtimes; no se compararon operaciones entre modos |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado y dato antes/después | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| SUM01-A-N | LAB-A / nativo | Ruta de PHP seleccionada por el lanzador | Consultar la versión y los controladores PDO/SQLite del ejecutable seleccionado | PHP >= 8.2 y controlador `pdo_sqlite` disponible | `C:\xampp\php\php.exe`: PHP 8.2.12; `pdo_sqlite` habilitado; PDO SQLite 3.39.2. Sin cambios de datos | EV-SUM-01-001, EV-SUM-01-002 | Conforme en la muestra |
| SUM01-B-N | LAB-B / nativo | Runtime Node y módulo de persistencia | Consultar versión de Node, SQLite embebido y dependencias npm instaladas | Node 24.x y SQLite integrado identificados; procedencia reproducible | Node v24.23.0; `node:sqlite` usa SQLite 3.54.1; `npm ls --all --depth=0` no presenta paquetes instalados. Sin cambios de datos | EV-SUM-01-001, EV-SUM-01-002 | Conforme en la muestra |
| SUM01-CFG | LAB-A y LAB-B / configuración | Dockerfiles, Compose y CI | Revisar imágenes base, perfiles y runtimes declarados | Distinguir declaraciones de imagen de una imagen ejecutada e identificada por digest | Dockerfile LAB-A declara `php:8.4-cli`; LAB-B declara `node:24-bookworm-slim`. CI declara Node 24, PHP 8.4 y `pdo_sqlite`. No se verificó digest ni ejecución de CI | EV-SUM-01-001; configuración del commit | No evaluado por limitación respecto a contenedores y CI ejecutada |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | SUM01-A-N / SUM01-B-N | Consulté `git rev-parse HEAD` y `git status --short` en `ketanolab-apps`; registré la versión de referencia y el estado del árbol | 07/12/2026 18:43, UTC−04:00 | EV-SUM-01-001 y EV-SUM-01-002 |
| 2 | SUM01-A-N / SUM01-B-N | Ejecuté `npm run baseline` en la raíz técnica para obtener commit, versiones y hashes de archivos relevantes | 07/12/2026 18:43:19, UTC−04:00 | EV-SUM-01-001 |
| 3 | SUM01-A-N | Revisé `scripts/lab.mjs`, que selecciona `C:/xampp/php/php.exe` en Windows si existe; consulté ese ejecutable con `--version` y PDO en memoria para identificar versión, drivers y SQLite | 07/12/2026 18:43–18:45, UTC−04:00 | EV-SUM-01-002 |
| 4 | SUM01-B-N | Consulté Node.js, `process.versions.sqlite`, `package.json`, `package-lock.json` y el nivel superior instalado con `npm ls --all --depth=0`; revisé los imports de `apps/viapass` | 07/12/2026 18:43–18:45, UTC−04:00 | EV-SUM-01-001 y EV-SUM-01-002 |
| 5 | SUM01-CFG | Revisé los Dockerfiles, `compose.yaml` y `.github/workflows/ci.yml`. Consulté `docker compose ps -a` y `docker image ls --digests`; el cliente no pudo conectar con `//./pipe/dockerDesktopLinuxEngine` | 07/12/2026 18:43–18:45, UTC−04:00 | EV-SUM-01-002; archivos de configuración en el commit |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-SUM-01-001 | SUM01-A-N, SUM01-B-N / LAB-A y LAB-B / nativo | `SUM/evidencias/EV-SUM-01-001_baseline.json` | Salida de `npm run baseline`; capturada por Amílcar Quispe Santos el 07/12/2026 a las 18:43:19 UTC−04:00. Copia idéntica del artefacto local generado en `ketanolab-apps/artifacts/baselines/` | `0e7c858c71a9990f88d90ce05da9fe827ee3e9ab00e87d495026391b5ecc0671` | Soporte técnico de auditoría; custodia del autor y acceso para el revisor |
| EV-SUM-01-002 | SUM01-A-N, SUM01-B-N, SUM01-CFG / entorno nativo y configuración | `SUM/evidencias/EV-SUM-01-002_runtime.json` | Captura estructurada de consultas de versión, runtime seleccionado, paquetes y disponibilidad Docker; elaborada por Amílcar Quispe Santos el 07/12/2026 a las 18:45:36 UTC−04:00 | `6c5c624aef09c263effad403369cf377fe7037df3f75bc0b8b272dfb7a74094` | Soporte técnico de auditoría; custodia del autor y acceso para el revisor |

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / ruta nativa | C-11; versión PHP y SQLite, procedencia del ejecutable y módulo requerido | Conforme en la muestra | El lanzador selecciona `C:/xampp/php/php.exe` si está presente. Ese ejecutable reporta PHP 8.2.12, `pdo_sqlite` habilitado y SQLite 3.39.2; cumple el requisito documentado | Versión del ejecutable y módulo comprobados; no se inició el servidor ni se verificó un proceso en ejecución |
| LAB-B / ruta nativa | C-11; versión Node y SQLite, procedencia del runtime y módulos usados | Conforme en la muestra | Node v24.23.0 satisface el rango `>=24.0.0 <25`; el módulo nativo `node:sqlite` reporta SQLite 3.54.1. El lockfile no declara paquetes de aplicación de terceros y npm no muestra paquetes instalados | Runtime y módulos inspeccionados; no se inició el servidor ni se probaron funciones |
| LAB-A y LAB-B / Docker y CI | C-11; imagen, digest y runtime efectivo | No evaluado por limitación | Los archivos declaran `php:8.4-cli`, `node:24-bookworm-slim` y runtimes de CI, pero Docker no pudo conectar al motor; no se atribuyen esas versiones a una imagen ejecutada ni se afirma que CI haya corrido | Configuración declarada revisada; sin digest, inspección de contenedor ni ejecución CI |

**Nota de conciliación del entorno:** el comando `php` encontrado primero en `PATH` corresponde a PHP 8.3.31 y no tiene `pdo_sqlite`; el lanzador del laboratorio selecciona primero `C:/xampp/php/php.exe`, que sí lo tiene. Para iniciar LAB-A debe conservarse esa selección o configurarse correctamente `PHP_BIN`; la inspección no probó el arranque.

**Conclusión global del procedimiento y efecto de las limitaciones:** para la ruta nativa configurada, las versiones de runtime y SQLite de LAB-A y LAB-B quedaron identificadas con fuentes y evidencia reproducibles; no se comprobó una deficiencia de inventario en esa muestra. No se emite conclusión sobre contenedores Docker ni CI ejecutada porque no estaban disponibles para inspección. Este inventario no es una prueba funcional ni una conclusión sobre vulnerabilidades.

**Referencias relacionadas:** R11; EV-SUM-01-001; EV-SUM-01-002. Sin hallazgo H ni nueva prueba RT originados por este papel.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Amílcar Quispe Santos | 07/12/2026, 18:42:03–18:48:31 UTC−04:00 | Identificación del baseline, consulta de runtimes y módulos, revisión de configuración y documentación de evidencia | 0.11 h | LC-SUM-01; EV-SUM-01-001 y EV-SUM-01-002 |
