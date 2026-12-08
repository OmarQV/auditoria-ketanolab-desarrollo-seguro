# LC-COD-01 — Entradas y persistencia

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-COD-01 |
| Autor | José Luis Quispe Vargas |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 14:15 a 14:18 (UTC−4, La Paz); registros técnicos en UTC 18:15–18:18. Ampliación con capturas: 07/12/2026, 17:56 a 18:02 (UTC−4); UTC 21:56–22:02 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; LAB-A 127.0.0.1:8081 / 8181; LAB-B 127.0.0.1:8082 / 8182 |
| Versión examinada | ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414, árbol sin cambios locales (EV-001) |
| Herramientas | Node.js v24.12.0 (node:sqlite 3.50.4); PHP CLI 8.4.12 con pdo_sqlite (SQLite 3.49.2), indicado mediante PHP_BIN; bases recién inicializadas desde el seed |
| Modos | Vulnerable (V) y corregido (C), bases independientes |
| Referencia de autorización y alcance | PL-1 y PL-10; pruebas locales con datos sintéticos. La aceptación firmada del alcance se conserva en LC-6/1 cuando se reciba |
| Programa y criterio | PL-7, LC-COD-01; C-01 y C-05 de PL-6. Requisitos v5.0.0-1.2.4, v5.0.0-2.2.1 y v5.0.0-2.2.2 de OWASP ASVS (N-04). Control 8.28 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05). Códigos N-xx del índice de NORMATIVA |
| Riesgo de planificación | R01 (manipulación de consulta) y R04 (dato alterado que llega a la operación) de PL-5 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Seguir entradas del usuario desde la API hasta la consulta SQL y el dato persistido en cada laboratorio. Comprobar que la consulta está parametrizada y que el servidor valida la entrada antes de escribirla.

**Control esperado y condición para aceptarlo:**
- Toda entrada que llega a SQL se pasa como parámetro enlazado, no concatenada.
- Una entrada inválida se rechaza antes de escribir y la base no cambia.
- Una entrada válida se persiste tal como el servidor la normaliza.

**Fuente y localizador del requisito:**

| Referencia                                                      | Requisito aplicado                                                                                                                                                                                                             | Localizador                                                                       |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| PL-6 C-01 y C-05                                                | La entrada no altera una consulta; el dato persistido procede del valor validado                                                                                                                                               | Legajo de planificación                                                           |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-1.2.4** (nivel 1)               | «Verify that data selection or database queries (e.g., SQL…) use parameterized queries, ORMs, entity frameworks, or are otherwise protected from SQL Injection…»                                                               | Cap. V1 «Encoding and Sanitization», sección V1.2 «Injection Prevention», pág. 26 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-2.2.1** y **v5.0.0-2.2.2**      | Validación positiva de la entrada (lista de valores, patrones y rangos), aplicada en una capa de servicio confiable y no solo en el cliente                                                                                    | Cap. V2 «Validation and Business Logic», sección V2.2 «Input Validation»          |
| N-03 ISO/IEC 27002:2022, **control 8.28 «Codificación segura»** | «Los principios de codificación segura deben aplicarse al desarrollo de software». La guía «Durante la codificación», incisos a) y d), pide prácticas seguras por lenguaje y eliminar los defectos de programación explotables | Págs. 132–133 de la traducción                                                    |
| N-05 NIST SP 800-218 (SSDF 1.1), **PW.5.1**                     | «Follow all secure coding practices that are appropriate to the development languages and environment»                                                                                                                         | Tabla de prácticas, grupo PW                                                      |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8**                          | La información se verifica antes de aceptarla como evidencia, y el hallazgo compara la evidencia con el criterio                                                                                                               | Cláusula 6.4                                                                      |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Rutas de API de LAB-A (app.php) y LAB-B (server.mjs) que reciben datos del cliente y los llevan a SQLite |
| Muestra y selección por riesgo | Seis entradas, cada una en los dos modos (12 casos):<br>• LAB-A: búsqueda `q` de `/api/products` (única consulta de lectura con texto libre del usuario), perfil `PATCH /api/profile` y cantidad de `/api/checkout`.<br>• LAB-B: alta `POST /api/vehicles`, recarga `POST /api/topups` y correo de `POST /api/login`.<br>Elegidas porque escriben en tablas de negocio o forman SQL con texto libre |
| Roles y cuentas sintéticas | Compradores lucia@example.test y mateo@example.test (LAB-A); titular mateo@example.test (LAB-B). La contraseña sintética de la guía técnica se suministró por variable de entorno y no se guardó |
| Estado inicial y punto de recuperación | Bases creadas desde el seed al iniciar (no existía `runtime/`). LAB-A: 12 productos, 2 pedidos. LAB-B: 3 vehículos, saldo del titular 2 = 9800 |
| Exclusiones y limitaciones | La consulta de login de LAB-A (CM-01) y la alteración de precio o tarifa (CM-04, VP-03) quedan solo como inspección de código: se prueban en LC-1/1 y LC-COD-03. La sintaxis SQL se usó solo en consultas de lectura o rechazadas; no se intentaron escrituras destructivas |
| Datos equivalentes entre modos | Mismas entradas, cuentas y productos en V y C; las placas difieren solo en el sufijo (LAB-C01V / LAB-C01C) para no colisionar |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado y dato antes/después | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-01-V | LAB-A / V | Sin sesión; tabla products (12) | `q=Miel` y `q=zz%' OR 1=1 --` | Contraste devuelve 0 filas | Legítima: 1 fila (Miel de altura). Contraste: HTTP 200 con **12 de 12** productos | EV-003 | **D** |
| A-01-C | LAB-A / C | Igual | Mismas entradas | Contraste devuelve 0 filas | Legítima: 1 fila. Contraste: HTTP 200 con 0 filas | EV-004 | **V** |
| A-01-V (re-ejecución) | LAB-A / V | Igual | `Miel`, `zz%' OR 1=1 --` y `Miel%' AND 1=0 --` | Los dos contrastes devuelven 0 filas | Legítima: 1 fila. `OR 1=1`: **12 filas**, se repite el resultado. `AND 1=0`: 0 filas | EV-018 | **D** |
| A-01-C (re-ejecución) | LAB-A / C | Igual | Mismas tres entradas | Igual | Legítima: 1 fila. Ambos contrastes: 0 filas | EV-018 | **V** |
| A-01-CAP-V | LAB-A / V | Sin sesión; tabla products (12) | `GET /api/products?q=zz%' OR 1=1 --` en el navegador | Contraste devuelve 0 filas | HTTP 200 con los **12 productos** en `items`; la captura muestra el JSON completo | EV-019 | **D** |
| A-01-CAP-C | LAB-A / C | Igual | Misma URL en el navegador | Contraste devuelve 0 filas | HTTP 200 con `items: []`; sin mensaje de error | EV-020 | **V** |
| A-02-V | LAB-A / V | mateo; users id 2 | `name` válido y luego correo `no-es-un-correo` | Válido persiste; inválido rechazado sin cambio | Válido: 200, nombre persistido. Inválido: 400 «Nombre o correo inválidos.», correo sin cambio. Nombre restituido al final | EV-005 | **V** |
| A-02-C | LAB-A / C | Igual, con token CSRF | Mismas entradas | Igual | Mismo resultado | EV-006 | **V** |
| A-03-V | LAB-A / V | lucia; producto 10 | `quantity` 0, `"uno"` y 1 | Inválidas rechazadas sin tocar stock ni pedidos | Inválidas: 409 «Producto o cantidad inválidos.», stock 32 y pedidos 2 sin cambio. Válida: 201, pedido 1003, stock 32→31, ítem 1 × 2500 | EV-007 | **V** |
| A-03-C | LAB-A / C | Igual | Mismas entradas | Igual | Mismo resultado (pedido 1003, stock 32→31) | EV-008 | **V** |
| B-01-V | LAB-B / V | mateo; vehicles (3) | `plate=lab-c01v` y `plate=LAB-X'); DROP TABLE vehicles;--` | Válida persiste normalizada; inválida rechazada | Válida: 201, persistida como LAB-C01V (id 202). Inválida: 400, vehículos 3→4→4 | EV-009 | **V** |
| B-01-C | LAB-B / C | Igual, con token CSRF | `plate=lab-c01c` y mismo contraste | Igual | Mismo resultado (LAB-C01C) | EV-010 | **V** |
| B-02-V | LAB-B / V | mateo; saldo y ledger | `amount_cents` "mil", 500, 50001, 1000.5 y 1000 | Inválidos sin cambio; válido suma y registra | Cuatro inválidos: 400, saldo 9800 sin cambio. Válido: 201, saldo 9800→10800 y movimiento `recarga` +1000 | EV-011 | **V** |
| B-02-C | LAB-B / C | Igual | Mismas entradas | Igual | Mismo resultado | EV-012 | **V** |
| B-03-V | LAB-B / V | mateo; consulta de login | Correo legítimo y `' OR 1=1 --` | Contraste rechazado | Legítimo: 200. Contraste: 401 | EV-013 | **V** |
| B-03-C | LAB-B / C | Igual | Mismas entradas | Igual | Mismo resultado | EV-014 | **V** |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | En ketanolab-apps: `git rev-parse HEAD`, `git status --short` (sin cambios), `npm ci --ignore-scripts`, `npm run baseline` con PHP_BIN | 07/12/2026 18:15 UTC | EV-001 |
| 2 | Todos | `npm run lab` y `npm run secure`; `/api/health` respondió `ok` en los cuatro puertos | 18:16 UTC | Salida de consola del autor |
| 3 | Todos | Inspección del código con `grep -n`: consultas, validaciones y restricciones de esquema | 18:17 UTC | EV-015 |
| 4 | A-01 a B-03 | Script `EV-002` con LAB_REPO y LAB_PASSWORD. Por caso:<br>• llama a la API con `fetch`;<br>• lee la base del modo en solo lectura (node:sqlite) antes y después;<br>• guarda un JSON sin cookies, tokens ni contraseña | 18:17–18:18 UTC | EV-003 a EV-014, resumen EV-016 |
| 5 | A-02 | El script restituye el nombre original del usuario 2 al terminar el caso | 18:17 UTC | Campo `final` de EV-005/EV-006 |
| 6 | A-01 | Re-ejecución del caso determinante con el script EV-017, sin reiniciar las bases (la búsqueda solo lee), para confirmar que el resultado se repite | 19:29 UTC | EV-017, EV-018 |
| 7 | A-01-CAP | Captura visual en navegador Chromium: se abrió la URL con la entrada `zz%' OR 1=1 --` codificada en 8081 y 8181 y se guardó la respuesta completa como PNG | 21:56 UTC | EV-019, EV-020 |

Desviaciones respecto de la guía:
- El PHP de XAMPP que el script de arranque elige por defecto no carga sus extensiones en este equipo. Se definió `PHP_BIN` con el PHP de Laragon, que reporta 8.4.12 con pdo_sqlite, aunque su carpeta se llama php-8.3.16.
- Un primer `npm run baseline` sin PHP válido se descartó y se repitió.
- Las versiones de Node y SQLite difieren de las de LP-5 (Node v24.22.1, PHP 8.2.12): **D**. Se comunica a LC-3/1 para conciliar el inventario.

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-001 | Todos | Registro de baseline (commit, versiones, huellas de fuentes) | `npm run baseline`, J. L. Quispe, 07/12/2026 | 05db4f2d7137b0ef66ca71c3b84fdb193df4f35b29404a6a971c00df7eccbfb4 | Pública; original en artifacts/ de ketanolab-apps |
| EV-002 | Todos | Script de ejecución de casos | J. L. Quispe, 07/12/2026 | 425e8bed1aa299867ea8edc8c28fb1ca6e842834b29211e5c9409f294c66adef | Pública |
| EV-003 | A-01-V | Respuesta y conteo | Script, 18:17 UTC | 5037df960758458cbf030003da0a3c5dcb8be0b1a5c6704a0514ef61fa638ea8 | Pública |
| EV-004 | A-01-C | Respuesta y conteo | Script, 18:17 UTC | 9922a0c67c2078aa6247bbacbf72f22fb4a653a4b55d1a9407b5275ed382d9c4 | Pública |
| EV-005 | A-02-V | Respuestas y fila users antes/después | Script, 18:17 UTC | e7380e8aab02050863948ce390406b615bb883d811b28cdf87f15db09aa20bad | Pública (datos sintéticos) |
| EV-006 | A-02-C | Ídem | Script, 18:17 UTC | 820d766e1db65ae966e32c3e7e3953728c9b9fb39e3bc68762ffdb47ca2ef272 | Pública |
| EV-007 | A-03-V | Stock, pedidos y pedido persistido | Script, 18:17 UTC | 46b33320d4a5f0fda8588bd105d8c8d54434fd493e230f12e361ba47715dcf49 | Pública |
| EV-008 | A-03-C | Ídem | Script, 18:17 UTC | 8c5f7cd79ff01af767e9bd9a8197ac9475ea46950aaa24431575238557463fb4 | Pública |
| EV-009 | B-01-V | Respuestas y fila vehicles | Script, 18:17 UTC | abaa5d447c1550262411d084913b6ecb1b9e318938b17724921c000f70300a5b | Pública |
| EV-010 | B-01-C | Ídem | Script, 18:18 UTC | 431e70fc53714aed2caed2c641e25467aacb10409d65a112257f470cab1a645f | Pública |
| EV-011 | B-02-V | Saldo y ledger antes/después | Script, 18:17 UTC | 35898e65139ed777a43c858acd48c4b0ece1abb79ffedbda3adedba66edbd59c | Pública |
| EV-012 | B-02-C | Ídem | Script, 18:18 UTC | 49e667571ec7660583507e52f4dd0273c9b1ff232e93c94e3365052580f92770 | Pública |
| EV-013 | B-03-V | Respuestas de login | Script, 18:17 UTC | 2287594e96f11f41ee61d1d9865b5fa35af6a7884049003c077310206652d6f6 | Pública |
| EV-014 | B-03-C | Ídem | Script, 18:18 UTC | 1ebbfbcf5f9198e8c243811e3e1e50c50c7a2c388c8ce01994c27eebfca46221 | Pública |
| EV-015 | Todos | Líneas de código con consultas y validaciones, y esquemas | `grep -n`, 18:17 UTC | bf6986ce5ff89857c4cab40396e74274934c3a421fc6fa8796e1660d0cb9158d | Pública |
| EV-016 | Todos | Resumen de los 12 casos | Script, 18:18 UTC | 52a524c42ccba6504c9a64a37c2c6a8933e9cfd1ab82cba4d5e65414f9a13b37 | Pública |
| EV-017 | A-01 | Script de re-ejecución | J. L. Quispe, 07/12/2026 | b1f817233b86253e4809c76d5af788c2b321dec57ec7192d9e8f1f074f0ef5e0 | Pública |
| EV-018 | A-01-V y A-01-C | Resultado de la re-ejecución (6 consultas) | Script, 19:29 UTC | 04f5a3363b47da6774d8db99b8e8a7094deb91bc93f94df1877745b727fc0156 | Pública |
| EV-019 | A-01-CAP-V | Captura del JSON con los 12 productos devueltos por la consulta concatenada | Navegador Chromium, 07/12/2026 21:56 UTC | b8e97775d21cd4080ec48748cdad4989a562ad51cfdc9978dbcfd9a7504ea55b | Pública (datos sintéticos) |
| EV-020 | A-01-CAP-C | Captura del JSON con `items: []` en modo corregido | Navegador Chromium, 07/12/2026 21:56 UTC | 4acf1b1d4f096815b40e3b29a2a774642fa12d2a225374f1b3442f5c7f8683f6 | Pública |

Todos los soportes son originales generados en esta ejecución, sin transformación posterior. Las capturas 019 y 020 son la imagen exacta de la respuesta del servidor en el navegador; no se editaron.

### 6.1 Capturas de la diferencia

**A-01-CAP-V — LAB-A vulnerable.** La URL contiene `q=zz%' OR 1=1 --`; la respuesta devuelve los 12 productos.

![EV-019: LAB-A vulnerable devuelve los 12 productos](evidencias/EV-019_LAB-A_vulnerable_SQLi.png)

**A-01-CAP-C — LAB-A corregido.** La misma entrada devuelve `items: []`; la consulta parametrizada no cambia de estructura.

![EV-020: LAB-A corregido devuelve 0 productos](evidencias/EV-020_LAB-A_corregido_SQLi.png)

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / vulnerable | C-01; v5.0.0-1.2.4; ISO/IEC 27002 8.28; PW.5.1 | **Deficiencia comprobada** | **Condición:** `app.php:80` arma la consulta concatenando el texto del usuario: `"SELECT * FROM products WHERE name LIKE '%$term%' ORDER BY id"`.<br>**Prueba:** con `zz%' OR 1=1 --` la consulta devolvió los 12 productos en vez de 0. El resultado se repitió en la re-ejecución (EV-003, EV-015, EV-018).<br>**Lectura:** la comilla cerró el literal y `OR 1=1` pasó a formar parte de la condición; `--` comentó el resto. La entrada alteró la estructura de la consulta.<br>**Criterio incumplido:** v5.0.0-1.2.4 exige consultas parametrizadas, y 8.28 exige aplicar prácticas de codificación segura del lenguaje (en PHP, `PDO::prepare` con parámetros).<br>`app.php:70` concatena también el correo del login; esa ruta se prueba en LC-1/1 | Consulta de lectura sobre products; no se intentó leer otras tablas ni escribir. El contraste `AND 1=0` devolvió 0 filas en ambos modos, así que no distingue y no se usa como sustento |
| LAB-A / vulnerable | C-05: perfil y cantidad | Conforme en la muestra | `filter_var` y longitud en `app.php:97` y `:127` rechazan antes de escribir. Las escrituras usan `prepare` con parámetros (`:102`, `:106`, `:107`, `:128`). No hubo cambio de datos ante entradas inválidas (EV-005, EV-007) | Dos entradas; la alteración de precio se evalúa en LC-COD-03 |
| LAB-A / corregido | C-01 y C-05 | Conforme en la muestra | La búsqueda usa `query()` con `?` (`app.php:47`, `:80`) y el contraste devolvió 0 filas. Las validaciones dan el mismo resultado que en V (EV-004, EV-006, EV-008) | Tres entradas |
| LAB-B / vulnerable y corregido | C-01 y C-05 | Conforme en la muestra | Todas las consultas de las rutas examinadas usan `db.prepare(...)` con `?` (`server.mjs:45`, `:56`, `:76`). Las validaciones `:55` (placa) y `:75` (`Number.isSafeInteger`, rango 1000–50000) rechazaron todas las entradas inválidas sin cambiar la base, y las válidas se persistieron normalizadas (EV-009 a EV-014) | Tres entradas; la tarifa y el evento de paso se evalúan en LC-COD-03 y LC-4/3 |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **LAB-A modo vulnerable** existe una consulta SQL formada por concatenación con texto del usuario (búsqueda de catálogo). Esa entrada altera el resultado de la consulta, lo que incumple C-01 y la regla de consultas parametrizadas de ASVS V1.
- La misma construcción existe en el login (línea 70). Se deja para LC-1/1 y no se duplica.
- En **LAB-A modo corregido** y en **LAB-B** (ambos modos), las entradas de la muestra llegan a SQL como parámetros y se validan antes de persistir.
- Las capturas EV-019 y EV-020 reproducen la misma diferencia de forma visual: 12 productos frente a lista vacía. Confirman la conclusión, no la amplían a otras tablas.
- El resultado se refiere al laboratorio en el commit indicado; no describe sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se propone un hallazgo por la consulta concatenada de LAB-A (vulnerable), con riesgo R01. Pendiente del correlativo H que asigna Omar Quispe Vargas.
- La corrección observada en `app.php:80` (modo corregido) servirá de base para la nueva prueba RT en LC-COD-05 y para la regla R-14 del manual (consultas parametrizadas).

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Amílcar Quispe Santos | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| José Luis Quispe Vargas | 07/12/2026 | Preparación del laboratorio, ejecución de 12 casos, inspección de código y redacción | | LC-COD-01, EV-001 a EV-016 |
| José Luis Quispe Vargas | 07/12/2026 | Ampliación: captura visual de la consulta concatenada en ambos modos y actualización del papel | | LC-COD-01, EV-019 y EV-020 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
