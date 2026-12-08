# LC-DAT-04 — Copia consistente, integridad y hashes

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-DAT-04 |
| Autor | Jhamil Calixto Mamani Quea |
| Revisor asignado | José Luis Gutiérrez Morales |
| Estado de revisión | Revisado |
| Programa y criterio | PL-07, LC-DAT-04; criterio C-09 de PL-06; riesgo R10 de PL-05; ISO/IEC 27002:2022 control 8.13 «Respaldo de la información»; NIST SP 800-218; ISO 19011 |
| Sistema y ambiente | LAB-A, Chiqui Market, PHP/PDO_SQLite; LAB-B, VíaPass, Node/node:sqlite. Modos vulnerable y corregido, datos sintéticos locales |
| Elaboración técnica y fecha real de prueba | Elaboración y ejecución técnica asistidas por Codex. Prueba: 7 de diciembre de 2026, 13:57:44 a 13:57:49, America/La_Paz |
| Commit, modo y runtimes | 93a673361d3a254faffdac4c8fd3999271635414; cambios previos del árbol registrados; PHP 8.4.28, Node v24.22.3; SQLite 3.54.1 |
| Estado de ejecución | Cuatro copias verificadas técnicamente |

Base documental: programa LC-DAT-04, criterio C-09 de PL-06 (homologado con CTRL-DAT-03), guía de operación y plantilla del papel de trabajo. Restauración aislada reservada a LC-DAT-05.

## 2. Objetivo y criterio de aceptación

| Campo | Registro |
|---|---|
| Objetivo y criterio específico | PL-06 C-09 (componente de copia consistente, CTRL-DAT-03; ISO/IEC 27002:2022 control 8.13; regla R-44 de LR-05): conservar integridad, esquema, conteos y valores seleccionados |
| Riesgo y control evaluado | Riesgo R10 de PL-05 (copia incompleta, inconsistente o mal identificada, 3 × 4 = 12 Alto); copia SQLite consistente con `VACUUM INTO` y comprobación independiente de contenido y huellas SHA-256 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Población, muestra y selección | Censo de cuatro bases y sus seis tablas de usuario por base. Veinticuatro comparaciones de conteos y dieciséis totales seleccionados |
| Usuario/rol de prueba | Operación por CLI local, sin sesión de aplicación ni acceso a información real |
| Caso de prueba | Respaldar ambas bases por modo y verificar las cuatro copias frente a sus originales |

## 4. Casos y resultados

### Chiqui Market

Se esperaba que la copia conservara cada conteo y valor del original, con integridad ok y ninguna excepción de relaciones. Las dos copias de este sistema cumplieron las comprobaciones.

| Tabla | Vul. origen | Vul. copia | Corr. origen | Corr. copia |
|---|---|---|---|---|
| audit_events | 0 | 0 | 0 | 0 |
| order_items | 3 | 3 | 3 | 3 |
| orders | 2 | 2 | 2 | 2 |
| products | 12 | 12 | 12 | 12 |
| reviews | 1 | 1 | 1 | 1 |
| users | 4 | 4 | 4 | 4 |

| Métrica y unidad | Vul. origen | Vul. copia | Corr. origen | Corr. copia |
|---|---|---|---|---|
| Pedidos, Bs | 208,00 | 208,00 | 208,00 | 208,00 |
| Líneas de pedido, Bs | 208,00 | 208,00 | 208,00 | 208,00 |
| Existencias, unidades | 272 | 272 | 272 | 272 |
| Stock a precio de catálogo, Bs | 11.015,00 | 11.015,00 | 11.015,00 | 11.015,00 |

Los pedidos 1001 y 1002 conservaron Bs 113,00 y Bs 95,00, respectivamente; sus líneas conciliaron sin diferencias. Los doce productos mantuvieron precio y stock. La valoración del stock usa precios del catálogo como referencia del ensayo, sin atribuirle una valoración contable.

| Indicador | Vulnerable | Corregido |
|---|---|---|
| Integridad SQLite | ok | ok |
| Excepciones de relaciones | 0 | 0 |
| Diferencias de conteos | 0 | 0 |
| Diferencias de valores seleccionados | 0 | 0 |
| Datos y esquema equivalentes | Sí | Sí |

Comparaciones de origen y copia: EV-DAT-04-012 y EV-DAT-04-014. Tablas completas de conteos y valores en sus registros CSV.

### VíaPass

Se esperaba que la copia conservara cada conteo y valor del original, con integridad ok y ninguna excepción de relaciones. Las dos copias de este sistema cumplieron las comprobaciones.

| Tabla | Vul. origen | Vul. copia | Corr. origen | Corr. copia |
|---|---|---|---|---|
| audit_events | 0 | 0 | 0 | 0 |
| crossings | 2 | 2 | 2 | 2 |
| ledger | 5 | 5 | 5 | 5 |
| tariffs | 3 | 3 | 3 | 3 |
| users | 4 | 4 | 4 | 4 |
| vehicles | 3 | 3 | 3 | 3 |

| Métrica y unidad | Vul. origen | Vul. copia | Corr. origen | Corr. copia |
|---|---|---|---|---|
| Suma de saldos, Bs | 223,00 | 223,00 | 223,00 | 223,00 |
| Movimientos netos, Bs | 223,00 | 223,00 | 223,00 | 223,00 |
| Cargos de pasos, Bs | 16,00 | 16,00 | 16,00 | 16,00 |
| Débitos por pasos, Bs | 16,00 | 16,00 | 16,00 | 16,00 |

Las cuentas 1 y 2 conservaron Bs 125,00 y Bs 98,00; las cuentas de operador y administrador conservaron cero. Los tres vehículos, tres tarifas, dos pasos y cinco movimientos coincidieron con los originales. La suma de saldos y movimientos fue Bs 223,00.

| Indicador | Vulnerable | Corregido |
|---|---|---|
| Integridad SQLite | ok | ok |
| Excepciones de relaciones | 0 | 0 |
| Diferencias de conteos | 0 | 0 |
| Diferencias de valores seleccionados | 0 | 0 |
| Datos y esquema equivalentes | Sí | Sí |

Comparaciones de origen y copia: EV-DAT-04-013 y EV-DAT-04-015. Tablas completas de conteos y valores en sus registros CSV.

## 5. Procedimiento ejecutado

Se comprobó que no había listeners en los cuatro puertos previstos de los laboratorios ni archivos auxiliares SQLite junto a los originales. Se registraron las huellas iniciales y se abrieron las bases en modo de solo lectura para obtener integridad, esquema, conteos y valores de referencia.

| Paso | Actividad efectivamente ejecutada | Soporte |
|---|---|---|
| 1 | Registrar commit, cambios locales, runtimes, fuentes y precondiciones | EV-DAT-04-003 y EV-DAT-04-004 |
| 2 | Leer cuatro originales y ejecutar el comando existente de copia una vez por modo | EV-DAT-04-010 y EV-DAT-04-011 |
| 3 | Abrir cuatro copias con readOnly; comparar nueve comprobaciones por copia | EV-DAT-04-012 a EV-DAT-04-015 |
| 4 | Conservar SHA-256, 24 conteos, 16 totales y detalle de operaciones seleccionadas | EV-DAT-04-016 a EV-DAT-04-018 |
| 5 | Releer originales y verificar conservación de archivos, fuentes y copias | EV-DAT-04-019 |

Se invocó el ejecutor existente como node scripts/lab.mjs backup con --mode=vulnerable y --mode=secure, equivalente a los comandos npm documentados. Cada ejecución creó las dos copias mediante VACUUM INTO. Se registraron salida, código de retorno, manifiesto y duración.

Cada comparación cubrió integridad SQLite, relaciones, esquema, conteos, huellas de todas las filas y valores seleccionados; además, se comprobó que el original no cambió. Las huellas de filas cubren todas las columnas almacenadas; los hashes de contraseñas no se imprimen en los registros.

Un SHA-256 distinto entre archivo de origen y copia es compatible con VACUUM INTO, que reorganiza el almacenamiento. La conservación del contenido se evaluó con datos y esquema, y cada archivo recibió su propia huella para custodia.

Sin restauración ni inicio de servidores. No se modificaron el código auditado ni las cuatro bases originales; los cambios previos constan en el baseline.

## 6. Evidencias y custodia

Identificación de las cuatro copias

A-V y B-V pertenecen al respaldo vulnerable de 7 de diciembre de 2026, 17:57:46.945 UTC. A-C y B-C pertenecen al respaldo corregido de 17:57:47.338 UTC. Los nombres internos son chiqui.sqlite para LAB-A y viapass.sqlite para LAB-B; las rutas exactas figuran en el inventario CSV y en el expediente.

| Copia | Sistema y modo | SHA-256 original | SHA-256 copia |
|---|---|---|---|
| A-V | LAB-A Vulnerable | eb331fbb6fd4fdbed182b6d6b718f900 4a72618fcde06324fd15f0f21696ec1d | 7bf96ab34a3874b56fdc474a7427c071 39f15fd8f25eefe76e3b5e18302540b6 |
| B-V | LAB-B Vulnerable | 59e4d1d7aad2d5b9343f5f87ca86f963 28f2e8001b89ff1411d2d836bb355342 | 47364673df56ae812661cbe58ffdfa33 ef9daf2032b241c68cda53362b247d06 |
| A-C | LAB-A Corregido | 1ce441a2a21851500c799ba998c1e8e4 90f4c4f24b19abc41c87d6720816f159 | d1448a53853bebd156f1a8b9fdf4c3ba ff4225fdb7abe5f7148aafd7f5a513fb |
| B-C | LAB-B Corregido | 4ebf2b6ba35be2cc687f1e1e8828a6b8 5a94af146918dc04aa0edcd4e4f249aa | bc3dd8895247da6a60955e6011b93520 ed4afbd9fc4b4c0a9147b9ac9c251b80 |

Las dos líneas de cada huella se concatenan. La diferencia entre huellas físicas no fue una discrepancia de contenido: las cuatro copias conservaron esquema y filas. Las huellas identifican los archivos concretos que se conservarán para la prueba de restauración.

| Copia | Archivo | Bytes | Tablas | Resultado |
|---|---|---|---|---|
| A-V | chiqui.sqlite | 32768 | 6 | Verificada |
| B-V | viapass.sqlite | 40960 | 6 | Verificada |
| A-C | chiqui.sqlite | 32768 | 6 | Verificada |
| B-C | viapass.sqlite | 45056 | 6 | Verificada |

Inventario completo: EV-DAT-04-016. El manifiesto de custodia incorpora también los dos manifiestos nativos y los cuatro archivos de copia.

### Anexo E-1. Ejecución de la copia

La ejecución vulnerable terminó con código cero y dos mensajes de copia creada. La ejecución corregida tuvo el mismo resultado. Las duraciones observadas corresponden al comando completo de cada par; no representan tiempo de restauración ni una garantía de servicio.

![CAP-DAT04-01. EV-DAT-04-010: invocación real, salida satisfactoria y manifiesto del par vulnerable.](evidencias/capturas/CAP-DAT04-01.png)

| Modo | Bases copiadas | Retorno | Duración observada |
|---|---|---|---|
| Vulnerable | LAB-A y LAB-B | 0 | 390 ms |
| Corregido | LAB-A y LAB-B | 0 | 379 ms |

La captura es documental del registro original en el navegador, sin modificación de contenido. Su fecha de captura es posterior a la ejecución y se registra por separado.

### Anexo E-2. Chiqui Market vulnerable

La copia A-V pasó las nueve comprobaciones documentadas: conservación física y lógica del origen, integridad y relaciones de la copia, conteos, filas, esquema, referencias y huella lógica.

![CAP-DAT04-02. EV-DAT-04-012: archivos, huellas y resultado de cada comprobación de copia.](evidencias/capturas/CAP-DAT04-02.png)

| Componente | Resultado corroborado |
|---|---|
| Origen después del respaldo | Mismo SHA-256 y mismo contenido lógico que antes |
| Copia abierta con readOnly | PRAGMA integrity_check: ok; foreign_key_check sin filas |
| Contenido comparado | Seis tablas, esquema y filas equivalentes; valores seleccionados iguales |

### Anexo E-3. VíaPass vulnerable

La copia B-V pasó las nueve comprobaciones documentadas: conservación física y lógica del origen, integridad y relaciones de la copia, conteos, filas, esquema, referencias y huella lógica.

![CAP-DAT04-03. EV-DAT-04-013: archivos, huellas y resultado de cada comprobación de copia.](evidencias/capturas/CAP-DAT04-03.png)

| Componente | Resultado corroborado |
|---|---|
| Origen después del respaldo | Mismo SHA-256 y mismo contenido lógico que antes |
| Copia abierta con readOnly | PRAGMA integrity_check: ok; foreign_key_check sin filas |
| Contenido comparado | Seis tablas, esquema y filas equivalentes; valores seleccionados iguales |

### Anexo E-4. Chiqui Market corregido

La copia A-C pasó las nueve comprobaciones documentadas: conservación física y lógica del origen, integridad y relaciones de la copia, conteos, filas, esquema, referencias y huella lógica.

![CAP-DAT04-04. EV-DAT-04-014: archivos, huellas y resultado de cada comprobación de copia.](evidencias/capturas/CAP-DAT04-04.png)

| Componente | Resultado corroborado |
|---|---|
| Origen después del respaldo | Mismo SHA-256 y mismo contenido lógico que antes |
| Copia abierta con readOnly | PRAGMA integrity_check: ok; foreign_key_check sin filas |
| Contenido comparado | Seis tablas, esquema y filas equivalentes; valores seleccionados iguales |

### Anexo E-5. VíaPass corregido

La copia B-C pasó las nueve comprobaciones documentadas: conservación física y lógica del origen, integridad y relaciones de la copia, conteos, filas, esquema, referencias y huella lógica.

![CAP-DAT04-05. EV-DAT-04-015: archivos, huellas y resultado de cada comprobación de copia.](evidencias/capturas/CAP-DAT04-05.png)

| Componente | Resultado corroborado |
|---|---|
| Origen después del respaldo | Mismo SHA-256 y mismo contenido lógico que antes |
| Copia abierta con readOnly | PRAGMA integrity_check: ok; foreign_key_check sin filas |
| Contenido comparado | Seis tablas, esquema y filas equivalentes; valores seleccionados iguales |

### Anexo E-6. Valores de Chiqui Market

La copia corregida conservó 20 800 centavos en pedidos y sus líneas, 272 unidades de stock y 1 101 500 centavos de stock a precio de catálogo. Los dos pedidos mantuvieron diferencias de conciliación iguales a cero. El modo vulnerable conservó los mismos valores de referencia.

![CAP-DAT04-06. EV-DAT-04-014: totales y conciliación de pedidos en el estado de la copia.](evidencias/capturas/CAP-DAT04-06.png)

El detalle original/copia también identifica cada producto y línea de pedido. La coincidencia de totales se corroboró con huellas de todas las filas y esquema, para evitar concluir conservación por una sola suma agregada.

Antes/después explícito y valores por modo en EV-DAT-04-018; consultas y registros seleccionados en las verificaciones individuales.

### Anexo E-7. Valores de VíaPass

La copia corregida conservó 22 300 centavos de saldo y de movimientos netos. Los pasos y sus débitos sumaron 1 600 centavos. Los dos titulares mantuvieron saldos de 12 500 y 9 800 centavos, sin diferencias frente a sus movimientos. El modo vulnerable conservó los mismos valores.

![CAP-DAT04-07. EV-DAT-04-015: totales y conciliación de saldos en la copia.](evidencias/capturas/CAP-DAT04-07.png)

Se preservó el índice único de eventos que ya estaba presente en el esquema corregido. El respaldo vulnerable mantuvo su propio esquema, sin incorporar controles del otro modo. La equivalencia se evaluó entre cada original y su propia copia.

### Registro original de evidencia

Formato de la plantilla inicial. Cada huella en dos líneas se concatena como una sola secuencia. El registro CSV conserva también sistema, modo, commit, fecha real, autor, custodia y revisión.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-04-001 | Plan, criterio, poblacion y seleccion | plan.json | fe4def11843a40c127a06367f7dcf3ba c80ea6fac412804ccf2812c0252cb773 |
| EV-DAT-04-002 | Fuentes, version y huellas del procedimiento | fuentes.json | a8c4061f472d9be645462806f18afa59 61e74fa41b5c237917491ecc14b3ef3b |
| EV-DAT-04-003 | Baseline real y cambios previos del arbol | baseline.json | 9b88e83ded9f9afca2dd4f6a0db26acb e708d0e16e2754e4df095fc2bc7d8074 |
| EV-DAT-04-004 | Precondiciones y huellas iniciales de las cuatro bases | PRECONDICIONES.json | ef1b2b3c88b4c5b4ea3cdf06c6f37bb1 f935d82469268a0af6b3d24254878d4c |
| EV-DAT-04-005 | Procedimiento de auditoria ejecutado | procedimiento.mjs | 7eb709c5279bae570fc8a57ec831fc72 667b89fd315285772b3c3c3fa9bc0c7a |
| EV-DAT-04-006 | Estado y valores de referencia del original | LAB-A-vulnerable-original.json | 8006e6328b2a30725cff795fdedcb5f8 ad8f30067ff5d2313203fa1892d9b3f2 |
| EV-DAT-04-007 | Estado y valores de referencia del original | LAB-B-vulnerable-original.json | 509a54e6f594c7526e9c640b77084047 c9fee15afbbd09ac685418c7bfcb4c99 |
| EV-DAT-04-008 | Estado y valores de referencia del original | LAB-A-secure-original.json | 3da41becf870d92d9d9cf37ff55aeb7d 50c3f772a401358a7dbd17371dc6eb62 |
| EV-DAT-04-009 | Estado y valores de referencia del original | LAB-B-secure-original.json | 5e85a49cc4c1963a603b36cf66071e1b e1b581d930d7fe8b9de5fdaa8e6f128d |
| EV-DAT-04-010 | Ejecucion del comando existente y manifiesto de respaldo | COMANDO-vulnerable.json | 5898e82ceb057c79da99062abc1d38b3 513bcf695149bddbe327aa4c28a7a063 |

Lote 2026-12-07T17-57-44-286Z. Las cuatro copias, manifiestos y evidencia original se mantienen fuera de Git.

### Registro original de evidencia (continuación)

Formato de la plantilla inicial. Cada huella en dos líneas se concatena como una sola secuencia. El registro CSV conserva también sistema, modo, commit, fecha real, autor, custodia y revisión.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-04-011 | Ejecucion del comando existente y manifiesto de respaldo | COMANDO-secure.json | cd9c3383dcefad042592c7b53a219434 8792192b863374879ad732b9a0aac8ce |
| EV-DAT-04-012 | Verificacion de copia frente al original | LAB-A-vulnerable-verificacion.json | c22b8e049182089156f9ad7e5543af8d 4c18d8429d153491601d2f3d931546c1 |
| EV-DAT-04-013 | Verificacion de copia frente al original | LAB-B-vulnerable-verificacion.json | 092331531285b35bd7b7a84d7f729293 b440911e14c8f8591e80d067580365ca |
| EV-DAT-04-014 | Verificacion de copia frente al original | LAB-A-secure-verificacion.json | 89b4a85a85cb823d37240a7caceed7d5 e0133ffe9f2d5fd72185ee2a02f6bf8d |
| EV-DAT-04-015 | Verificacion de copia frente al original | LAB-B-secure-verificacion.json | 8db75cbd696dcec7236eff4606c88636 33b2502d63b20cc554177b813db30181 |
| EV-DAT-04-016 | Inventario de copias identificadas y verificadas | INVENTARIO_COPIAS.csv | acdb78620c688b3049cb3298cc7fdef6 5e86d8047de03157f624333c3127abe4 |
| EV-DAT-04-017 | Conteos de todas las tablas: origen y copia | CONTEOS_ANTES_DESPUES.csv | 647fe2ada8b6bdbc7c91c54b904752ac b321f124092c0173eb83fd01df642426 |
| EV-DAT-04-018 | Totales y valores seleccionados: origen y copia | VALORES_REFERENCIA.csv | 4ac5c1f9049052288ad87a18dd51fbf8 01fafd62c61247d34ee81181e6f6359a |
| EV-DAT-04-019 | Conservacion de originales, fuentes y copias al cierre | CONSERVACION.json | efe293e852f7e0b096f9049813ecb80e 54919ba1995f4c2c0a35f508f121ba61 |
| EV-DAT-04-020 | Resumen de resultados y conclusion del procedimiento | resumen.json | 088e8eed0a17547cf0175969346d8d8a 63eaf308547af753fe0f8e5b704e8980 |

Lote 2026-12-07T17-57-44-286Z. Las cuatro copias, manifiestos y evidencia original se mantienen fuera de Git.

### Índice de capturas y custodia

Las siete capturas muestran registros originales en el navegador. No son pantallas de una restauración ni repiten una ejecución. Se preservan imagen, archivo fuente, fecha UTC y ambas huellas. Las capturas no recibieron retoque de píxeles.

CAP-DAT04-01  Fuente EV-DAT-04-010

Captura UTC: 2026-12-07T17:59:18.7587847Z
SHA-256 PNG: fcef80676c0223248c498a5501a50dce310a83fdbef94703915b1095b8bcc5bc

CAP-DAT04-02  Fuente EV-DAT-04-012

Captura UTC: 2026-12-07T17:59:22.7498120Z
SHA-256 PNG: 5012d4a084e80b1e4d3df5e42e63b2e67ac09fe5ce8df20b9de82043b27389af

CAP-DAT04-03  Fuente EV-DAT-04-013

Captura UTC: 2026-12-07T17:59:27.4373965Z
SHA-256 PNG: 5a43201986851be3c6a936308481db1f544b31d80865288d5a4c698d36c3b1db

CAP-DAT04-04  Fuente EV-DAT-04-014

Captura UTC: 2026-12-07T17:59:32.0069698Z
SHA-256 PNG: 0279b458c740bf4ce88a94382457710b716c25c03bb18670b64ebb85d06b3c15

CAP-DAT04-05  Fuente EV-DAT-04-015

Captura UTC: 2026-12-07T17:59:36.9620009Z
SHA-256 PNG: ff44af1342b089e5427467c280e1e6a8086d395e1c69329a6308189db7be58bf

CAP-DAT04-06  Fuente EV-DAT-04-014

Captura UTC: 2026-12-07T17:59:41.5531366Z
SHA-256 PNG: 9f6c75553f5bfac0d1590485104d09e26228b0118a19bfa5ae8840fff3d3de4e

CAP-DAT04-07  Fuente EV-DAT-04-015

Captura UTC: 2026-12-07T17:59:45.6465009Z
SHA-256 PNG: b9a63d6160061f573a3f81a947e6234c070fa1e19ffb14c535d61b227f334da4

SHA-256 del manifiesto de custodia:
6b493af5dcafd46d2f5fe113c20b885de24396d955af09130f47647a75e38516

El expediente contiene los veinte registros de evidencia (EV-DAT-04-001 a EV-DAT-04-020), las capturas CAP-DAT04-01 a CAP-DAT04-07 y CAP-REAL-DAT04-copia, los dos manifiestos nativos y las cuatro copias SQLite verificadas, trazados conforme a PL-09 por lote UTC y huella SHA-256 en el índice de evidencias del dominio DAT.

Los nombres y huellas de las copias serán la referencia de entrada para LC-DAT-05. No se atribuye una recuperación completada en esta cédula.

### Anexo F. Capturas de pantalla completa de reproducción en vivo

Para complementar los recortes de los registros originales, el 7 de diciembre de 2026 (de 14:59 a 15:06, America/La_Paz) se repitió el procedimiento de LC-DAT-04 en un entorno aislado y se capturó la pantalla completa, con la barra de dirección del navegador o la consola y la hora del sistema visibles. Es una ejecución nueva sobre una copia aislada de las bases sintéticas, en loopback: no sustituye ni se atribuye a la evidencia original citada en este papel. Las imágenes no fueron retocadas. La URL o el comando, la hora y la huella de cada captura constan en el registro de capturas del índice de evidencias; el procedimiento se conserva en los scripts del repositorio técnico ketanolab-apps.

![CAP-REAL-DAT04-copia. Cuatro copias SQLite creadas con el comando existente, con su SHA-256, integrity_check=ok, 0 violaciones de FK y conteos por tabla. Ventana: Terminal; node scripts/lab.mjs backup --mode=vulnerable|secure; Get-FileHash; node ../pasos/verificar_copia.mjs backups. Hora local visible: 15:02 del 7/12/2026. SHA-256 de la imagen: 2d63397c4c8429ec61ef4a761cca834394fa0680424364112e02f0dab2d1544c](evidencias/capturas/CAP-REAL-DAT04-copia.png)

## 7. Análisis y conclusión por objeto

Conclusión sobre las copias

Las cuatro copias examinadas satisfacen el componente de respaldo del criterio C-09 de PL-06 (CTRL-DAT-03; ISO/IEC 27002:2022 control 8.13) para este laboratorio local. Se identificaron por sistema, modo, lote y SHA-256. Todas presentaron integridad SQLite ok y ninguna excepción de relaciones; conservaron el esquema, las filas, los veinticuatro conteos y los dieciséis totales de referencia seleccionados.

Las consultas de pedidos, existencias, vehículos, pasos, saldos y movimientos coincidieron con sus originales. Los originales conservaron sus huellas físicas y lógicas después de la copia. Se documenta un resultado satisfactorio de copia, sujeto a validación y revisión del equipo; no se emite un hallazgo firmado.

Alcance y siguiente procedimiento

La evidencia corresponde a dos comandos de copia con las aplicaciones detenidas y datos sintéticos. No se probaron escrituras concurrentes, frecuencia de respaldo, retención, cifrado, almacenamiento externo ni operación Docker. La ausencia de listeners y de auxiliares, junto con huellas estables, sustenta las condiciones observadas sin afirmar un bloqueo general de todo proceso externo.

LC-DAT-05 deberá restaurar estas copias en un destino aislado, comprobar consultas y operaciones seleccionadas, conciliar con las referencias y medir el tiempo de recuperación. La integridad de una copia por sí sola no acredita restauración exitosa. Veinte fuentes auditadas y las cuatro bases originales permanecieron inalteradas.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Gutiérrez Morales | 08/12/2026 | Revisión documental cruzada del dominio DAT | Homologar códigos de controles con PL-06, justificar valoración de R06 y complementar trazabilidad de evidencias | Observaciones subsanadas en secciones 1, 2, 6 y 7 (homologación con C-09 de PL-06, R10 de PL-05, ISO/IEC 27002:2022 8.13 y trazabilidad PL-09 al índice DAT y LC-DAT-05); visto bueno confirmado | Revisado |

### Validación y aceptación

| Campo | Registro |
|---|---|
| Elaboración técnica asistida | Codex, 7 de diciembre de 2026 |
| Validación del responsable | Jhamil Calixto Mamani Quea, confirmada el 08/12/2026 |
| Firma y aceptación | Control conforme en muestra local; sin aceptación atribuida al destinatario |

## 9. Registro de esfuerzo

Las fechas y duraciones de las ejecuciones constan en los registros técnicos de esta cédula.
