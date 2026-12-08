# LC-SUM-02 — Dependencias y procedencia

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-SUM-02 |
| Autor | Amílcar Quispe Santos |
| Revisor asignado | José Luis Quispe Vargas |
| Periodo planificado del trabajo SUM (académico) | 16/11/2026–07/12/2026; referencia de planificación individual, no sustituye las fechas efectivas |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 18:52:29–18:57:47 America/La_Paz (UTC−04:00); evidencia estructurada capturada a las 18:57:47 |
| Objeto y sistema | LAB-A — Chiqui Market; LAB-B — VíaPass |
| Instalación y modalidad | Inspección estática del repositorio técnico en Windows x64 y consulta de resolución de módulos Node; no se iniciaron servidores |
| Versión examinada | `ketanolab-apps`, rama `main`, commit `93a673361d3a254faffdac4c8fd3999271635414`; árbol limpio |
| Modos | Los manifiestos y rutas examinados son comunes; no se ejecutó ni comparó el comportamiento de los modos |
| Referencia de autorización y alcance | Revisión local de solo lectura de manifiestos, lockfile, fuentes y módulos disponibles. Sin instalación de paquetes ni pruebas funcionales |
| Programa y criterio | PL-07, SUM-02; C-11 de PL-06: «Componentes y versiones tienen procedencia verificable»; ISO/IEC 27002:2022 controles 5.21, 8.8 y 8.30; NIST SP 800-218 PW.4 y PS.3; OWASP ASVS 5.0.0; ISO 19011 |
| Riesgo de planificación | R11 de PL-05: ambiente o componente sin identificación verificable |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** identificar dependencias externas y módulos nativos/locales realmente declarados y cargados por LAB-A y LAB-B, su procedencia y la relación de cada uno con el componente que lo usa.

**Control esperado y condición para aceptarlo:** manifiestos y lockfiles coherentes con las rutas de carga; cada dependencia externa debe tener origen identificable y corresponder a código ejecutado. Los módulos nativos y archivos internos se separan de los paquetes de terceros. La falta de un paquete se respalda con el manifiesto, el lockfile y la inspección de las rutas, no se interpreta como vulnerabilidad.

**Fuente y localizador del requisito:** PL-06, C-11; PL-07, SUM-02; documentación base y documento de arquitectura del baseline, que identifican PHP/PDO_SQLite y Node.js/node:sqlite, sin frameworks ni paquetes npm de aplicación.

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Manifiestos, lockfiles, módulos y rutas de carga de las aplicaciones activas y sus recursos de navegador |
| Muestra y selección por riesgo | `package.json`, `package-lock.json`; entradas `router.php`/`manage.php`, PHP `src/app.php`; `server.mjs`, `manage.mjs`, `src/database.mjs`; `public/index.html`, `public/app.js` y `public/client.js` de LAB-A/B; configuración declarada de CI y Docker |
| Roles y cuentas sintéticas | No aplica: no se inició sesión ni se accedió a las aplicaciones |
| Estado inicial y punto de recuperación | Commit completo y árbol de trabajo limpios en el repositorio técnico. Inspección de solo lectura; sin instalación o actualización de paquetes |
| Exclusiones y limitaciones | `legacy/` excluido por pertenecer a la aplicación anterior. No se resolvieron las versiones exactas de acciones CI ni paquetes del sistema dentro de Docker; no se ejecutaron CI ni contenedores |
| Datos equivalentes entre modos | No aplica; no se ejecutaron operaciones de laboratorio |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| SUM02-A | LAB-A / nativo, rutas comunes a ambos modos | Manifiestos Composer/npm, puntos de entrada PHP y acceso a base | Revisar manifiestos, directorios de paquetes y `require`/`PDO` | Dependencias externas declaradas y cargadas identificables | No hay `composer.json`, `composer.lock` ni directorio `vendor/` en la aplicación. `router.php` y `manage.php` cargan el módulo local `src/app.php`, que usa PDO con el controlador SQLite. No se observó paquete Composer | EV-SUM-02-003; EV-SUM-01-002 | Conforme en la muestra |
| SUM02-B | LAB-B / nativo, rutas comunes a ambos modos | Manifiestos npm/lockfile y módulos de servidor, persistencia y navegador | Revisar paquete/lock, árbol npm, imports y resolución Node | Dependencias de terceros bloqueadas y con fuente; módulos nativos/locales diferenciados | El manifiesto raíz no declara `dependencies`, `devDependencies` ni `optionalDependencies`; lockfile v3 contiene solo la entrada raíz; el árbol npm está vacío. Imports de servidor resuelven a `node:` o a archivos locales; los frontends importan `./client.js` | EV-SUM-02-001 a 003 | Conforme en la muestra |
| SUM02-W | LAB-A/B / configuración de construcción e integración | Dockerfiles y workflow CI versionados | Identificar componentes externos declarados fuera de Composer/npm | Origen declarado separado de versión/digest efectivamente resueltos | Dockerfiles declaran imágenes base `php:8.4-cli` y `node:24-bookworm-slim`; el Dockerfile PHP declara instalar `libsqlite3-dev` y compilar `pdo_sqlite`. CI referencia `actions/checkout@v4`, `actions/setup-node@v4` y `shivammathur/setup-php@v2`. No se resolvieron digests, commits de acciones ni versiones transitivas | EV-SUM-02-003; archivos del commit | No evaluado por limitación respecto a versiones exactas de imágenes/acciones y ejecución CI |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | SUM02-A / SUM02-B | Confirmé commit y estado Git; examiné `package.json` y `package-lock.json`, y consulté `npm pkg get dependencies devDependencies optionalDependencies` | 07/12/2026, antes de 18:57:47 UTC−04:00 | EV-SUM-02-001, EV-SUM-02-002 y EV-SUM-02-003 |
| 2 | SUM02-A | Comprobé ausencia de manifiestos Composer y `vendor/`; seguí `router.php` y `manage.php` hasta `src/app.php`, y confirmé `PDO`/SQLite con el PHP seleccionado por el lanzador | 07/12/2026, antes de 18:57:47 UTC−04:00 | EV-SUM-02-003; runtime también identificado en EV-SUM-01-002 |
| 3 | SUM02-B | Ejecuté `npm ls --all --depth=0`; revisé los imports del servidor, módulo de base y administración; resolví `node:http`, `node:crypto`, `node:fs`, `node:path`, `node:url` y `node:sqlite` con `import.meta.resolve` | 07/12/2026, antes de 18:57:47 UTC−04:00 | EV-SUM-02-003 |
| 4 | SUM02-B | Revisé las referencias locales de `index.html` y `app.js`, además de `client.js`; busqué URL externas en las entradas web examinadas | 07/12/2026, antes de 18:57:47 UTC−04:00 | EV-SUM-02-003 |
| 5 | SUM02-W | Revisé Dockerfiles y workflow CI versionados; separé las etiquetas declaradas de una dependencia efectivamente instalada o resuelta | 07/12/2026, antes de 18:57:47 UTC−04:00 | EV-SUM-02-003 y configuración del commit |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-SUM-02-001 | SUM02-B / LAB-B / común a modos | `SUM/evidencias/EV-SUM-02-001_package.json` | Copia del manifiesto raíz del baseline, Amílcar Quispe Santos, 07/12/2026 | `672c7d7d42a965b4da0d0bf4818e6a82417382e542430b325a7663204a15bba5` | Soporte técnico de auditoría; autor y revisor |
| EV-SUM-02-002 | SUM02-B / LAB-B / común a modos | `SUM/evidencias/EV-SUM-02-002_package-lock.json` | Copia del lockfile raíz del baseline, Amílcar Quispe Santos, 07/12/2026 | `a499f2430fb845d634c16adbc5cd652cc839f5d1aab579a96525e2b57558fce9` | Soporte técnico de auditoría; autor y revisor |
| EV-SUM-02-003 | SUM02-A, SUM02-B, SUM02-W / LAB-A y LAB-B | `SUM/evidencias/EV-SUM-02-003_dependency-map.json` | Captura estructurada de manifiestos, presencia de paquetes, resolución de módulos, rutas de carga y hashes de fuentes; 07/12/2026 a las 18:57:47 UTC−04:00 | `a8b160a0a1763e8d94c1b93fbb4b6387b051bf9b66c82d34949fef52c58baca9` | Soporte técnico de auditoría; autor y revisor |

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / rutas nativas | C-11; procedencia y carga de dependencias de PHP | Conforme en la muestra | No se identifican paquetes externos PHP. Las entradas usan `require` local; el acceso a SQLite usa PDO y `pdo_sqlite` del runtime identificado en EV-SUM-01-002 | Fuentes activas y manifiestos ausentes comprobados; no se inspeccionó una imagen Docker ejecutada |
| LAB-B / rutas nativas | C-11; manifiesto/lockfile, origen de imports y módulos cargados | Conforme en la muestra | Cero dependencias de terceros declaradas o bloqueadas. La aplicación carga módulos estándar de Node y archivos locales del repositorio, identificados por commit y hashes | Fuentes activas y árbol npm inspeccionados; no se instaló ni ejecutó una instalación limpia |
| LAB-A/B / CI y Docker | C-11; procedencia de componentes externos de construcción | No evaluado por limitación | Los nombres y etiquetas de acciones/imágenes están declarados en la configuración, pero no se verificaron sus commits/digests ni componentes transitivos | Solo configuración estática; no se ejecutaron CI o contenedores. No se atribuye vulnerabilidad a las etiquetas observadas |

**Conclusión global del procedimiento y efecto de las limitaciones:** en las rutas activas examinadas no se encontró dependencia de terceros de Composer o npm; los componentes de base de datos identificados son PDO_SQLite del runtime PHP y el módulo integrado `node:sqlite`. Las rutas de código y front-end revisadas cargan archivos locales. Por ello, no se propone hallazgo de paquete vulnerable o sin procedencia en el alcance examinado. Las acciones CI y componentes de imágenes Docker quedan identificados solo por las referencias declaradas; precisar versiones y dependencias transitivas requiere inspeccionar sus revisiones/digests efectivos.

**Referencias relacionadas:** R11; EV-SUM-02-001 a EV-SUM-02-003; evidencia de runtime EV-SUM-01-002. Sin hallazgo H ni nueva prueba RT originados por este papel.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Amílcar Quispe Santos | 07/12/2026, 18:52:29–18:59:07 UTC−04:00 | Verificación de manifiestos y lockfile, rutas de carga y procedencia de módulos; documentación de resultados y evidencia | 0.11 h | LC-SUM-02; EV-SUM-02-001 a 003 |
