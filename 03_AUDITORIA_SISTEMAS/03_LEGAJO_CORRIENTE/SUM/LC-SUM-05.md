# LC-SUM-05 — Reproducibilidad

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-SUM-05 |
| Autor | Amílcar Quispe Santos |
| Revisor asignado | José Luis Quispe Vargas |
| Periodo planificado del trabajo SUM (académico) | 16/11/2026–07/12/2026; referencia de planificación individual, no sustituye las fechas efectivas |
| Fecha real de ejecución; zona | 07/12/2026, 19:37–19:42, America/La_Paz (UTC−04:00); intervalos redondeados al minuto |
| Objeto y sistema | LAB-A — Chiqui Market; LAB-B — VíaPass |
| Instalación y modalidad | Clon local desechable del baseline; instalación npm, chequeo estático, pruebas locales y build del preview. Sin despliegue ni acceso a sistemas externos |
| Versión examinada | `ketanolab-apps`, rama `main`, commit `93a673361d3a254faffdac4c8fd3999271635414`; árbol Git rastreado limpio antes y después |
| Modos | Pruebas ejecutadas en `vulnerable` y `secure` dentro de procesos y bases temporales de la copia aislada; sin activar un laboratorio persistente |
| Programa y criterio | PL-07, SUM-05; C-11 y C-12 de PL-06; ISO/IEC 27002:2022 controles 8.29 y 8.32; NIST SP 800-218 PS.2, PW.4 y PW.8; OWASP ASVS 5.0.0; ISO 19011 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** comprobar si una copia limpia del baseline puede preparar sus dependencias declaradas, superar los chequeos, iniciar los laboratorios durante las pruebas y generar el preview; contrastar el manifiesto, el lockfile, las fuentes y las pruebas.

**Criterio:** registrar baseline y versiones del entorno, comandos y resultados; verificar que la instalación desde lockfile y los chequeos finalizan correctamente, que las pruebas cubren ambos laboratorios/modos y que el build se limita a recursos estáticos. Distinguir reproducibilidad npm/pruebas del pinning de runtimes nativos, imágenes de contenedor y despliegue.

**Fuentes del requisito:** PL-07, LC-SUM-05; PL-06, C-12.

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo | Código, manifiesto/lockfile, scripts, suite de pruebas, runtimes nativos y salida de preview del baseline técnico |
| Muestra | `package.json`, `package-lock.json`, `tests/labs.test.mjs`, `scripts/check.mjs`, `scripts/build-preview.mjs`, fuentes de LAB-A/B y manifiesto de baseline |
| Baseline | Commit `93a673361d3a254faffdac4c8fd3999271635414`, rama `main`; árbol limpio; copia temporal clonada desde el repositorio local |
| Entorno | Windows AMD64; Node.js v24.23.0, compatible con `engines.node` `>=24.0.0 <25`; PHP 8.2.12 con PDO_SQLite; SQLite PHP 3.39.2 y SQLite integrado en Node 3.54.1 |
| Preparación | La copia no contenía estado runtime ni salida de build antes de iniciar. Se generó allí el baseline y se ejecutaron los comandos de npm registrados en EV-SUM-05-001 |
| Limitaciones | El lockfile no instala ni fija PHP/Node/SQLite del sistema. No se verificaron imágenes Docker ni otros sistemas operativos; no se desplegó la vista previa. El resultado demuestra la reproducción en este host, no una construcción hermética universal |

## 4. Casos y resultados

| Caso | Acción | Resultado observado | Evaluación |
|---|---|---|---|
| SUM05-BASE | Capturar el baseline dentro del clon y verificar HEAD/estado Git | HEAD `93a673361d3a254faffdac4c8fd3999271635414`, rama `main`, manifiesto `working_tree_dirty: false`; la copia permaneció sin cambios rastreados | **Conforme** para identificar el código reproducido |
| SUM05-INSTALL | Ejecutar `npm ci --ignore-scripts --no-audit --no-fund` y `npm ls --depth=0` | Instalación finalizada correctamente; árbol de paquetes vacío, coherente con el manifiesto y lockfile que solo describen el paquete raíz | **Conforme** para el grafo npm declarado; no equivale a instalar runtimes nativos |
| SUM05-CHECK | Ejecutar `npm run check` | Código de salida 0; el script informó «Sintaxis y enlaces locales correctos» | **Conforme** |
| SUM05-TEST | Ejecutar `npm test` | 44 pruebas aprobadas, 0 fallidas, 0 omitidas. Incluye recorridos de LAB-A/B en modos `vulnerable` y `secure`, guardia de activación vulnerable y contenido del preview. Los servidores se vincularon a `127.0.0.1` en puertos efímeros y las pruebas usaron bases temporales | **Conforme** en esta plataforma y configuración |
| SUM05-PREVIEW | Ejecutar `npm run build:preview` y revisar archivos generados | Build completado; 28 archivos estáticos. No se encontraron extensiones `.php`, `.sqlite`, `.sql` ni `server.mjs` en `dist/` | **Conforme** con el alcance del preview estático observado; no se verificó un despliegue remoto |
| SUM05-POST | Verificar estado Git, listeners de puertos nativos y procesos asociados al clon | `git status --short` no informó cambios; las salidas generadas quedaron en rutas ignoradas (`artifacts/`, `runtime/tests/`, `dist/`). Sin listener en 8081, 8082, 8181 o 8182 y sin proceso Node asociado al clon al terminar | **Conforme** para el cierre observado; los resultados no representan un monitoreo continuo |

## 5. Procedimiento ejecutado

| Paso | Acción reproducible | Resultado / evidencia |
|---|---|---|
| 1 | Crear un clon local desechable del repositorio técnico y confirmar `git rev-parse HEAD`, rama y `git status --short` | Commit y rama indicados; estado limpio; no había `runtime/` ni `artifacts/` al inicio |
| 2 | Ejecutar `npm run baseline` | Baseline generado para el commit limpio; registró runtimes y hashes de archivos, sin modificar archivos rastreados |
| 3 | Ejecutar `npm ci --ignore-scripts --no-audit --no-fund` y `npm ls --depth=0` | Instalación exitosa; no hay dependencias npm externas declaradas ni instaladas |
| 4 | Ejecutar `npm run check` | Sintaxis y enlaces Markdown locales correctos |
| 5 | Ejecutar `npm test` | 44/44 pruebas aprobadas; la suite inició y cerró servidores locales efímeros y generó bases de prueba bajo `runtime/tests` |
| 6 | Ejecutar `npm run build:preview`; enumerar y filtrar los archivos de `dist/` | 28 archivos de salida; ninguno con extensiones de backend/base de datos examinadas |
| 7 | Confirmar `git status --short`, listeners/procesos de la copia y estado del repositorio técnico original | Git no informó cambios; las salidas generadas estaban en rutas ignoradas. No quedaron listeners ni procesos asociados y el repositorio técnico original siguió sin cambios. Después de guardar la evidencia se eliminó el clon temporal |

## 6. Evidencias y custodia

| Código EV | Casos | Archivo | Origen y fecha | SHA-256 | Custodia |
|---|---|---|---|---|---|
| EV-SUM-05-001 | SUM05-BASE a SUM05-POST | `SUM/evidencias/EV-SUM-05-001_reproducibility.json` | Captura estructurada de baseline, comandos, resultados y hashes; Amílcar Quispe Santos, 07/12/2026 | `c689949705c1fc4ce4dd5688d7e0e99b74aeddf8f7bc597714e26089d035e379` | Soporte técnico de auditoría; autor y revisor |

La evidencia conserva resultados resumidos y hashes de los insumos relevantes. No incorpora datos de usuario ni el contenido de bases temporales. La copia desechable se eliminó después de comprobar que no quedaran procesos/listeners asociados; el baseline y los resultados quedan representados por este papel y EV-SUM-05-001.

## 7. Análisis y conclusión por objeto

En una copia limpia del baseline, la preparación npm, el chequeo de sintaxis/enlaces, la suite funcional y el build estático finalizaron correctamente. La suite confirmó los recorridos previstos de ambos laboratorios y modos, con 44 pruebas aprobadas. El preview generado contuvo únicamente los archivos estáticos esperados según el filtro de extensiones aplicado.

**Conclusión global:** reproducibilidad **conforme en el host Windows AMD64 examinado** para los comandos y condiciones registrados. `package.json` requiere Node.js `>=24.0.0 <25`, y el entorno tenía Node v24.23.0; el lockfile resuelve un árbol npm vacío. Las pruebas también requieren PHP con PDO_SQLite y ambos runtimes nativos se observaron en este host, pero no son instalados ni fijados por `npm ci`. Por tanto, no se concluye reproducibilidad hermética entre equipos, arquitecturas o configuraciones Docker distintas.

No se ejecutó el comando de inicio manual `npm start`; el arranque se verificó mediante las pruebas automatizadas, que levantan servidores locales temporales y esperan una respuesta de salud. No hubo despliegue ni interacción con sistemas externos. Revisión de José Luis Quispe Vargas pendiente; sin identificador H o prueba RT asignados por este papel.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto |
|---|---|---|---|---|
| Amílcar Quispe Santos | 07/12/2026, 19:37–19:42 UTC−04:00 | Preparación aislada, instalación, chequeos, pruebas, build y documentación de resultados | 0.08 h (estimación por intervalo registrado) | LC-SUM-05; EV-SUM-05-001 |
