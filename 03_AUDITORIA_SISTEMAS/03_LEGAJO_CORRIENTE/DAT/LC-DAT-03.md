# LC-DAT-03 — Repetición de paso, restricción única y diferencias de saldo

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-DAT-03 |
| Autor | Jhamil Calixto Mamani Quea |
| Revisor asignado | José Luis Gutiérrez Morales |
| Estado de revisión | Revisado |
| Programa y criterio | PL-07, LC-DAT-03; criterios C-08 y C-09 de PL-06; riesgo R06 de PL-05; ISO/IEC 27002:2022 control 8.28; ISO/IEC 27005:2022 cl. 7.3-7.4; ISO 31000:2018 cl. 6.4; NIST SP 800-218 PW.5.1 y PW.8.2; ISO 19011 cl. 6.4.8 y 6.7 |
| Sistema y ambiente | LAB-B, VíaPass; modos vulnerable y corregido sobre dos copias aisladas. LAB-A no se somete a este procedimiento |
| Elaboración técnica y fecha real de prueba | Elaboración y ejecución técnica asistidas por Codex. Prueba: 7 de diciembre de 2026, 13:40:15 a 13:40:17, America/La_Paz |
| Commit, modo y runtimes | 93a673361d3a254faffdac4c8fd3999271635414; árbol con cambios previos registrados; ambos modos; Node v24.22.3 y SQLite 3.54.1 |
| Estado de ejecución | Trabajo técnico documentado |

Base: programa LC-DAT-03, catálogo VP-04 y plantilla inicial. Se conservan evidencia antes/después y conclusión específica sobre integridad transaccional.

## 2. Objetivo y criterio de aceptación

| Campo | Registro |
|---|---|
| Objetivo y criterio específico | Comprobar un solo registro y cargo por evento, coherencia de saldos y ausencia de efectos en repeticiones o colisiones rechazadas conforme a C-08 y C-09 de PL-06 (homologados con CTRL-DAT-01 y CTRL-DAT-02; ISO/IEC 27002:2022 control 8.28; regla R-53 de LR-05) |
| Riesgo y control evaluado | Riesgo R06 de PL-05 (cargos repetidos y asociación ambigua de pasos, valorado 4 × 3 = 12 Alto); controles de índice único `unique_crossing_event`, devolución del registro previo, rechazo 409 de colisión y consistencia transaccional |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Población, muestra y selección | Doce solicitudes HTTP dirigidas y secuenciales, seis por modo, y dos pruebas SQL de unicidad revertidas |
| Usuario/rol de prueba | Operador ficticio, con vehículos 101 de Lucía y 201 de Mateo. Saldos y operaciones sintéticos |
| Caso de prueba | VP-04: evento nuevo, segunda y tercera solicitudes idénticas, colisión de vehículo o estación y otro evento nuevo |

## 4. Casos y resultados

### Vulnerable

Evidencia antes/después. L y M son saldos de Lucía y Mateo; P/Mv cuenta pasos y movimientos del evento indicado. Cargo es el acumulado de ese evento. Todos los importes son ficticios y están expresados en bolivianos.

| Caso | Antes | Después | Variación y evaluación |
|---|---|---|---|
| P01 E1 | L Bs 125,00; M Bs 98,00 P/Mv 0/0 Cargo Bs 0,00 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | HTTP 201 Δ cargo Bs 8,00 Control aplicado EV-DAT-03-006 |
| P02 E1 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | L Bs 109,00; M Bs 98,00 P/Mv 2/2 Cargo Bs 16,00 | HTTP 201 Δ cargo Bs 8,00 Desviación de unicidad EV-DAT-03-007 |
| P03 E1 | L Bs 109,00; M Bs 98,00 P/Mv 2/2 Cargo Bs 16,00 | L Bs 101,00; M Bs 98,00 P/Mv 3/3 Cargo Bs 24,00 | HTTP 201 Δ cargo Bs 8,00 Desviación de unicidad EV-DAT-03-008 |
| P04 E1 | L Bs 101,00; M Bs 98,00 P/Mv 3/3 Cargo Bs 24,00 | L Bs 101,00; M Bs 90,00 P/Mv 4/4 Cargo Bs 32,00 | HTTP 201 Δ cargo Bs 8,00 Desviación de unicidad EV-DAT-03-009 |
| P05 E1 | L Bs 101,00; M Bs 90,00 P/Mv 4/4 Cargo Bs 32,00 | L Bs 93,00; M Bs 90,00 P/Mv 5/5 Cargo Bs 40,00 | HTTP 201 Δ cargo Bs 8,00 Desviación de unicidad EV-DAT-03-010 |
| P06 E2 | L Bs 93,00; M Bs 90,00 P/Mv 0/0 Cargo Bs 0,00 | L Bs 85,00; M Bs 90,00 P/Mv 1/1 Cargo Bs 8,00 | HTTP 201 Δ cargo Bs 8,00 Control aplicado EV-DAT-03-011 |

| Caso | Operación seleccionada |
|---|---|
| P01 | Alta de E1 |
| P02 | Segundo envío E1 |
| P03 | Tercer envío E1 |
| P04 | E1 con otro vehículo |
| P05 | E1 con otra estación |
| P06 | Alta de E2 |

Se esperaba un solo cargo para E1, sin nuevos efectos al repetirlo, y rechazo de datos incompatibles. El modo vulnerable creó un paso y un movimiento adicionales en P02, P03, P04 y P05. Estas cuatro desviaciones se consolidan en la misma causa preparada, VP-04.

Detalle numérico antes/después: EV-DAT-03-024. Solicitudes, respuestas y consultas en los registros de cada caso.

### Corregido

Evidencia antes/después. L y M son saldos de Lucía y Mateo; P/Mv cuenta pasos y movimientos del evento indicado. Cargo es el acumulado de ese evento. Todos los importes son ficticios y están expresados en bolivianos.

| Caso | Antes | Después | Variación y evaluación |
|---|---|---|---|
| P01 E1 | L Bs 125,00; M Bs 98,00 P/Mv 0/0 Cargo Bs 0,00 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | HTTP 201 Δ cargo Bs 8,00 Control aplicado EV-DAT-03-015 |
| P02 E1 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | HTTP 200 Δ cargo Bs 0,00 Control aplicado EV-DAT-03-016 |
| P03 E1 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | HTTP 200 Δ cargo Bs 0,00 Control aplicado EV-DAT-03-017 |
| P04 E1 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | HTTP 409 Δ cargo Bs 0,00 Control aplicado EV-DAT-03-018 |
| P05 E1 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | L Bs 117,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | HTTP 409 Δ cargo Bs 0,00 Control aplicado EV-DAT-03-019 |
| P06 E2 | L Bs 117,00; M Bs 98,00 P/Mv 0/0 Cargo Bs 0,00 | L Bs 109,00; M Bs 98,00 P/Mv 1/1 Cargo Bs 8,00 | HTTP 201 Δ cargo Bs 8,00 Control aplicado EV-DAT-03-020 |

| Caso | Operación seleccionada |
|---|---|
| P01 | Alta de E1 |
| P02 | Segundo envío E1 |
| P03 | Tercer envío E1 |
| P04 | E1 con otro vehículo |
| P05 | E1 con otra estación |
| P06 | Alta de E2 |

El corregido mantuvo E1 en un paso y un movimiento al repetirlo; P02 y P03 devolvieron el registro previo con HTTP 200. Las colisiones P04 y P05 devolvieron 409 sin cambios. El evento distinto E2 se registró normalmente, con un cargo.

Detalle numérico antes/después: EV-DAT-03-024. Solicitudes, respuestas y consultas en los registros de cada caso.

## 5. Procedimiento ejecutado

Se copiaron las dos bases detenidas de VíaPass a un área aislada. La huella inicial de cada copia coincidió con su original. Los servidores existentes se ejecutaron en loopback con modo y ruta de datos fijados por entorno. No se modificó el código; las cuatro bases originales del laboratorio se conservaron.

| Componente inicial | Procedimiento aplicado | Soporte |
|---|---|---|
| Repetición de paso | Enviar E1 una vez y repetir exactamente su vehículo y estación dos veces; comparar ID devuelto, saldo, pasos y movimientos | P01 a P03; CAP-DAT03-01 a 03 |
| Restricción única | Inspeccionar el índice efectivo y ensayar una inserción SQL duplicada con reversión completa de la prueba | Dos ensayos SQL; CAP-DAT03-06 |
| Diferencias de saldo | Comparar ambos titulares, cargos y débitos por evento antes y después; conciliar saldo con movimientos | Doce casos; ANTES_DESPUES.csv y CAP-DAT03-07 |
| Colisiones y control positivo | Reutilizar E1 con otro vehículo o estación, y registrar E2 como evento distinto del mismo vehículo | P04 a P06; CAP-DAT03-04 y 05 |

Se usó la tarifa oficial de 800 centavos, sin enviar un precio alternativo. E1 y E2 identifican eventos de ensayo distintos en cada modo; los identificadores completos se conservan en los originales. P02 y P03 repiten la misma solicitud de E1. P04 y P05 reutilizan su identificador con datos incompatibles. P06 utiliza E2.

Antes y después de cada solicitud se conservaron consultas de lectura, filas relevantes y una huella lógica del estado seleccionado. Se midieron los saldos de Lucía y Mateo, pasos, movimientos, cargos y débitos acumulados del evento. La respuesta HTTP se vinculó con el ID persistido y la comparación de datos.

Las dos pruebas SQL se realizaron con el servidor detenido, dentro de una transacción revertida. Sus archivos terminaron con el mismo SHA-256; no agregaron un paso ni un cargo persistente. Las capturas muestran los registros originales, con fecha de captura separada de la fecha de ejecución.

Criterios homologados: PL-06 C-08 (CTRL-DAT-01: un mismo evento de paso genera un único registro y un único cargo) y PL-06 C-09 (CTRL-DAT-02: saldos no negativos y conciliación íntegra con movimientos). No se evalúa repetición de credenciales, cubierta en ACC.

## 6. Evidencias y custodia

Anexo E-1. Repetición en vulnerable

Después del primer paso, Lucía tenía Bs 117,00. La segunda solicitud idéntica redujo su saldo a Bs 109,00 y elevó los pasos y movimientos de E1 de uno a dos. El segundo cargo observado fue Bs 8,00.

![CAP-DAT03-02. P02 vulnerable, EV-DAT-03-007: estados before y after y variación de saldo, registros, movimientos y cargos.](evidencias/capturas/CAP-DAT03-02.png)

| Elemento | Evaluación |
|---|---|
| Condición | Una segunda y una tercera solicitudes idénticas se procesaron como nuevos pasos y cargos |
| Causa corroborada | El modo vulnerable omite la comprobación del evento previo y no dispone del índice único de event_id; es intencional en el laboratorio |
| Efecto comprobado | Los dos reenvíos idénticos, P02 y P03, agregaron 1 600 centavos respecto del primer cargo. Son importes ficticios |
| Riesgo y valoración R06 | Valoración **4 × 3 = 12 (Nivel Alto)** conforme a PL-05, ISO/IEC 27005:2022 (7.3-7.4) e ISO 31000:2018 (6.4): Probabilidad 4 porque basta el reenvío de red o lector sobre `POST /api/crossings` con sesión operativa ordinaria sin técnica compleja; Impacto 3 porque duplica cargos y rebaja saldos sin ser detectado por el cuadre `saldo = suma(ledger)` |

Deficiencia validada como hallazgo **H-012** (escenario VP-04 de laboratorio, acción PA-012 y verificación RT-012 en LR-03, LR-06 y LR-07). No constituye hallazgo sobre producción de Ketanolab S.R.L.

### Anexo E-2. Repetición en corregido

La segunda solicitud idéntica conservó el saldo de Bs 117,00, un paso, un movimiento y un único cargo acumulado de 800 centavos. La tercera solicitud produjo el mismo resultado.

![CAP-DAT03-03. P02 corregido, EV-DAT-03-016: valores antes y después iguales y todas las variaciones en cero.](evidencias/capturas/CAP-DAT03-03.png)

| Comprobación | Primera solicitud | Segunda solicitud |
|---|---|---|
| Respuesta HTTP | 201 | 200 |
| ID de paso devuelto | 3 | 3 |
| Marca de registro previo | No aplica | true |
| Pasos acumulados de E1 | 1 | 1 |
| Movimientos acumulados de E1 | 1 | 1 |
| Cargo de esta solicitud | Bs 8,00 | Bs 0,00 |

La evidencia combina respuesta, ID del registro persistido y comparación de datos; no se concluye idempotencia por el solo código HTTP. El control observado ya existía en el modo corregido y no fue implementado por el auditor.

### Anexo E-3. Colisiones del identificador

Reutilizar E1 con el vehículo 201 de Mateo o con otra estación devolvió 409 en corregido. Ambos casos conservaron sin cambios los saldos y el estado lógico seleccionado. En vulnerable cada reutilización creó un nuevo cargo de 800 centavos, según su tabla antes/después.

![CAP-DAT03-04. P04 corregido, EV-DAT-03-018: HTTP 409, estado sin cambios y cero registros, movimientos y cargos nuevos.](evidencias/capturas/CAP-DAT03-04.png)

![CAP-DAT03-05. P05 corregido, EV-DAT-03-019: rechazo equivalente al cambiar la estación del mismo identificador.](evidencias/capturas/CAP-DAT03-05.png)

El rechazo ocurre antes del débito efectivo. Estos casos prueban conservación del estado ante una colisión detectada; no constituyen una prueba de caída o falla interna entre las escrituras de una transacción.

### Anexo E-4. Alta válida y restricción única

Los eventos nuevos E1 y E2 generaron un paso y un movimiento por solicitud aceptada, con cargo de 800 centavos. El control no bloqueó los eventos distintos del mismo vehículo. Se comprobó además la restricción de base de datos mediante un ensayo SQL independiente.

![CAP-DAT03-01. P01 corregido, EV-DAT-03-015: alta válida con un paso, un movimiento y cargo de 800 centavos.](evidencias/capturas/CAP-DAT03-01.png)

![CAP-DAT03-06. Prueba SQL corregida, EV-DAT-03-021: índice único presente y rechazo por UNIQUE; reversión completa y archivo sin cambios.](evidencias/capturas/CAP-DAT03-06.png)

En vulnerable, el índice no existe y el duplicado SQL se aceptó dentro del ensayo revertido. En corregido se observó UNIQUE constraint failed: crossings.event_id. Ambos archivos conservaron sus huellas; el ensayo no produce cargos persistentes.

### Anexo E-5. Consistencia aritmética y unicidad

Los saldos conciliaron con sus movimientos en ambos modos, incluso en vulnerable. Esta concordancia no detecta por sí sola que una misma clave de evento se utilizó varias veces.

![CAP-DAT03-07. Estado final vulnerable, EV-DAT-03-013: saldos iguales al ledger y diferencias cero, pese a la duplicación de E1.](evidencias/capturas/CAP-DAT03-07.png)

| Resultado final | Vulnerable | Corregido |
|---|---|---|
| Pasos / movimientos de E1 | 5 / 5 | 1 / 1 |
| Cargo acumulado de E1 | Bs 40,00 | Bs 8,00 |
| Pasos / movimientos de E2 | 1 / 1 | 1 / 1 |
| Saldo de Lucía | Bs 85,00 | Bs 109,00 |
| Saldo de Mateo | Bs 90,00 | Bs 98,00 |
| Diferencias saldo / ledger | 0 | 0 |

Los cinco cargos bajo E1 en vulnerable comprenden el alta, dos reenvíos idénticos y dos reutilizaciones con datos incompatibles. Los reenvíos exactos agregaron Bs 16,00; las dos colisiones agregaron otros Bs 16,00. No se atribuye pérdida o pago real.

### Registro original de evidencia

Formato de la plantilla inicial. Las huellas en dos líneas se concatenan como una sola secuencia. Sistema, modo, fecha, autor, custodia y revisión constan en el registro CSV.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-03-001 | Plan y muestra | plan.json | 38c77a9e943acd3d17142fd68d109c23 dd4fd96cc9c990a67d9d8ccbd9883f97 |
| EV-DAT-03-002 | Fuentes y huellas | fuentes.json | a56e7211b8b922de4d731d3f06b73829 5e3667111f30cc060902a183d86caf79 |
| EV-DAT-03-003 | Versión y runtimes | baseline.json | d1feb69c92b883d896b9a2f63f72d253 c8a4377e886f0839d2875e478c1d97f9 |
| EV-DAT-03-004 | Procedimiento ejecutado | procedimiento.mjs | e7087e67e905e8f22768b8d42d9102cc 684bc278181e9d698f6e959ffa812ff7 |
| EV-DAT-03-005 | Estado inicial | LAB-B-vulnerable-inicial.json | a0f7d80b95f25156ca0fe8eb5a444cd2 cb725fe86db1bc8797a7db915301c2bd |
| EV-DAT-03-006 | Alta de E1 | LAB-B-vulnerable-P01.json | 90147a858d03a1cec5ed46dc99d81316 e972717517a8252414671ddb17480d7f |
| EV-DAT-03-007 | Segundo envío E1 | LAB-B-vulnerable-P02.json | 3bddda16637040f24ce4ee50287351b6 a22e525ac050c0f88ac0feac784e4bca |
| EV-DAT-03-008 | Tercer envío E1 | LAB-B-vulnerable-P03.json | ac3755f78195e17885476685b570c79a 1f12d194ea44cddb33101a62cdba9ca9 |
| EV-DAT-03-009 | E1 con otro vehículo | LAB-B-vulnerable-P04.json | 31a84ce852f9b380b6ffee71d7025c0e 53319b9b95babbae3c6f38abbff5a12e |
| EV-DAT-03-010 | E1 con otra estación | LAB-B-vulnerable-P05.json | 4e389a2f9d249e743ce0cc9610dce3ac 6a9a0a1a84331556ae6df7267c24db13 |
| EV-DAT-03-011 | Alta de E2 | LAB-B-vulnerable-P06.json | 51b18f15622abdd3cef9f276a604ef95 d6359549a53d6e7d7f077e15602a2dc0 |
| EV-DAT-03-012 | Ensayo SQL de unicidad | LAB-B-vulnerable-restriccion-unica.json | eacbb8af44a4443d28b3e9d54859dff5 395f2564d148bd1634e750f9b619a333 |
| EV-DAT-03-013 | Estado final | LAB-B-vulnerable-final.json | 0d9f25c51c91fe445ce8ec3f1f0f6e31 b3b34fc8f2fc8f916cfe726f866ab487 |

Lote 2026-12-07T17-40-15-891Z. Los registros de prueba y las capturas originales permanecen fuera de Git.

### Registro original de evidencia (continuación)

Formato de la plantilla inicial. Las huellas en dos líneas se concatenan como una sola secuencia. Sistema, modo, fecha, autor, custodia y revisión constan en el registro CSV.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-03-014 | Estado inicial | LAB-B-secure-inicial.json | 86f3b0fa0013fcb2992139755e4a46c2 13660fe8efa4ec0858f1ecefd3c58704 |
| EV-DAT-03-015 | Alta de E1 | LAB-B-secure-P01.json | dbca74babc53646c9cdd428075ed842d 462eb65446b97607707300da09764eb8 |
| EV-DAT-03-016 | Segundo envío E1 | LAB-B-secure-P02.json | b9c81aecbc5d01a9bebdaa5002fa1e0d 324c486267df26a71643e25e10a267cc |
| EV-DAT-03-017 | Tercer envío E1 | LAB-B-secure-P03.json | 6ba560adcd9dd0d6533315be9d98772f 853d605dde3756496109ebb996106dde |
| EV-DAT-03-018 | E1 con otro vehículo | LAB-B-secure-P04.json | d72abe99d2643ee371c9dc618f9d456d 81660aa6e9931aed22a1566659a74967 |
| EV-DAT-03-019 | E1 con otra estación | LAB-B-secure-P05.json | 6f331aa2bb66d9c2fce252edc00e93fc 1efdd2c516169f95dbafa55ab17532e9 |
| EV-DAT-03-020 | Alta de E2 | LAB-B-secure-P06.json | bf96ceaa62b869c210983307d8a10b05 76b7bb5e6d822c83fe5257615ea0abc5 |
| EV-DAT-03-021 | Ensayo SQL de unicidad | LAB-B-secure-restriccion-unica.json | 70179e27e71e08ad1ffb77944e9a8478 91b378e19f75e1de46da770c1385d46b |
| EV-DAT-03-022 | Estado final | LAB-B-secure-final.json | c7691bf36218f73e5a7e5a8668ef725d f5b1e3c8184f659e32455bcda22a7abb |
| EV-DAT-03-023 | Resumen de resultados | resumen.json | fb996210c16f2e0da5d55e720096d64e b59b0635546f2c10f3913955c2cef50f |
| EV-DAT-03-024 | Comparación antes/después | ANTES_DESPUES.csv | 452c448aaec215a5b90d2628e2cd163a aab069d1efa1da982ebba7a25acf2f5c |
| EV-DAT-03-025 | Matriz de casos | MATRIZ_PRUEBAS.csv | 73568fb9a4ffff119cc90a76cc62d3a5 6a172804970ba30a9a3ec6f5f0a33f18 |
| EV-DAT-03-026 | Conservación de originales | CONSERVACION.json | 4337aec5a490496d0947f211829bb636 9076e77335c264da71884ca6ad44fdb3 |

Lote 2026-12-07T17-40-15-891Z. Los registros de prueba y las capturas originales permanecen fuera de Git.

### Índice de capturas y custodia

Las siete imágenes corresponden a registros originales en el navegador, sin retoque ni alteración del contenido. Las fechas de ejecución y de captura son distintas y quedan identificadas junto con las huellas de fuente e imagen.

CAP-DAT03-01  Fuente EV-DAT-03-015

Captura UTC: 2026-12-07T17:41:58.0384256Z
SHA-256 PNG: 649ffa1c84e3eba58a53b546d24f9bffb8e77d6fc0372e92a6e591e8e5e1b220

CAP-DAT03-02  Fuente EV-DAT-03-007

Captura UTC: 2026-12-07T17:42:02.0768826Z
SHA-256 PNG: 0fde5267f8d2f6e1cb35f5521ac26ad5214641588206c60a15b82e993d2f09ed

CAP-DAT03-03  Fuente EV-DAT-03-016

Captura UTC: 2026-12-07T17:42:07.5238929Z
SHA-256 PNG: 3eb507e24945dd018e6c30e923fe2bad3ce310b39e0837f8fd053919d672e113

CAP-DAT03-04  Fuente EV-DAT-03-018

Captura UTC: 2026-12-07T17:42:11.7372659Z
SHA-256 PNG: a6708ac8f41c86fc08a1f05b67c642a9453eb1598e391647e51363d98be06158

CAP-DAT03-05  Fuente EV-DAT-03-019

Captura UTC: 2026-12-07T17:42:15.7379039Z
SHA-256 PNG: 48dbf88c81e2749807da672d6febc330df322fe3c4e0cc92aa5929eac538240a

CAP-DAT03-06  Fuente EV-DAT-03-021

Captura UTC: 2026-12-07T17:42:19.6232563Z
SHA-256 PNG: 25dce5bec9b91941aa7ef4df7c5866c160ef09abc40f97772170431b1cac492a

CAP-DAT03-07  Fuente EV-DAT-03-013

Captura UTC: 2026-12-07T17:42:23.5751678Z
SHA-256 PNG: 9ccecd4142ec71bc7f725ef5504f9f0d9d173152fc1f7df14677ebe1ac9983de

SHA-256 del manifiesto original:
54ffff21e1ddf1b7036589cd490f5e5eb2c4d3a7925a714925cbeadaa6ac93a7

El expediente conserva veintiséis evidencias originales (EV-DAT-03-001 a EV-DAT-03-026), la matriz de doce casos HTTP, las 72 comparaciones de métricas antes/después y las capturas CAP-DAT03-01 a CAP-DAT03-07 y CAP-REAL-DAT03, trazadas conforme a PL-09 con su lote UTC, huella SHA-256 y custodia local en el índice de evidencias del dominio DAT, sustentando H-012 y la comparación RT-012.

Los ensayos SQL son independientes de las solicitudes HTTP y se revirtieron; no se suman como cargos de los eventos.

### Anexo F. Capturas de pantalla completa de reproducción en vivo

Para complementar los recortes de los registros originales, el 7 de diciembre de 2026 (de 14:59 a 15:06, America/La_Paz) se repitió el procedimiento de LC-DAT-03 en un entorno aislado y se capturó la pantalla completa, con la barra de dirección del navegador o la consola y la hora del sistema visibles. Es una ejecución nueva sobre una copia aislada de las bases sintéticas, en loopback: no sustituye ni se atribuye a la evidencia original citada en este papel. Las imágenes no fueron retocadas. La URL o el comando, la hora y la huella de cada captura constan en el registro de capturas del índice de evidencias; el procedimiento se conserva en los scripts del repositorio técnico ketanolab-apps.

![CAP-REAL-DAT03-VP04-vulnerable. VíaPass vulnerable, VP-04: el evento AUD-REPLAY-01 enviado tres veces para el vehículo 101 aparece como tres pasos de -Bs 8,00 en Movimientos; también se ve la recarga de Bs 50,00 (LC-DAT-02, B01). Ventana: Edge 127.0.0.1:8082; http://127.0.0.1:8082/?mov=vulnerable#movimientos. Hora local visible: 14:59 del 7/12/2026. SHA-256 de la imagen: c757c7231048c524428d7f79691b6c1a40fc8f25ee5222468e5f41810d565484](evidencias/capturas/CAP-REAL-DAT03-VP04-vulnerable.png)

![CAP-REAL-DAT03-VP04-secure. VíaPass corregido, VP-04: el mismo evento AUD-REPLAY-01 enviado tres veces genera un solo paso de -Bs 8,00; los reenvíos devolvieron 200 con el registro previo y la colisión con otro vehículo devolvió 409. Ventana: Edge 127.0.0.1:8182; http://127.0.0.1:8182/?mov=secure#movimientos. Hora local visible: 15:00 del 7/12/2026. SHA-256 de la imagen: 7c393f67379ffaf18b7b0a123fca86ad807c842a131c65e668e870c5ade9d123](evidencias/capturas/CAP-REAL-DAT03-VP04-secure.png)

## 7. Análisis y conclusión por objeto

Conclusión sobre integridad transaccional

En el modo corregido, los casos secuenciales examinados conservaron un único registro y cargo para E1. Los reenvíos devolvieron el registro previo sin alterar saldo, pasos ni movimientos; las colisiones de vehículo o estación se rechazaron sin efectos. Los eventos distintos E1 y E2 se registraron completos, con un paso y un movimiento de débito por alta.

En vulnerable, el saldo concilió aritméticamente, pero la integridad de negocio respecto del cargo único no fue satisfactoria: cada reenvío idéntico y cada colisión de datos generó otro paso y cargo. Por tanto, el cuadre contable no acredita unicidad ni protección frente a la repetición. Las desviaciones se consolidan en VP-04, defecto intencional del laboratorio.

Recomendación y alcance

Conservar en el entorno corregido el índice único, la devolución del registro previo y el rechazo de colisiones. Mantener estas verificaciones junto con la conciliación de saldo y movimientos. El auditor no aplicó cambios al código.

La conclusión se limita a la muestra secuencial: no se probaron concurrencia, caídas entre escrituras ni recuperación después de una falla. Los rechazos por colisión se producen antes del débito efectivo. Las pruebas SQL se revirtieron. No se acredita una garantía general de ACID ni una evaluación de producción.

Se verificó conservación de diecisiete archivos de código o documentación de referencia y de las cuatro bases originales. Solo VíaPass se probó en dos copias aisladas. El commit de referencia es 93a673361d3a254faffdac4c8fd3999271635414 y los cambios previos del árbol se identifican en el baseline.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Gutiérrez Morales | 08/12/2026 | Revisión documental cruzada del dominio DAT | Homologar códigos de controles con PL-06, justificar valoración de R06 y complementar trazabilidad de evidencias | Observaciones subsanadas en secciones 1, 2, 5 y 6 (criterios C-08 y C-09 de PL-06, justificación técnica P=4 × I=3 = 12 Alto de R06 en H-012 y trazabilidad PL-09 a EV-DAT-03 y RT-012); visto bueno confirmado | Revisado |

### Validación y aceptación

| Campo | Registro |
|---|---|
| Elaboración técnica asistida | Codex, 7 de diciembre de 2026 |
| Validación del responsable | Jhamil Calixto Mamani Quea, confirmada el 08/12/2026 |
| Hallazgo validado / aceptación | H-012 (PA-012 y RT-012) validado internamente el 08/12/2026; sin aceptación atribuida al destinatario |

## 9. Registro de esfuerzo

Las fechas y duraciones de las ejecuciones constan en los registros técnicos de esta cédula.
