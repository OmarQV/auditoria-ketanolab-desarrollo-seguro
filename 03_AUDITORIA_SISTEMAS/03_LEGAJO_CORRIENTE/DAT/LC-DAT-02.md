# LC-DAT-02 — Inventario, saldos, total de pedido y movimiento transaccional

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-DAT-02 |
| Autor | Jhamil Calixto Mamani Quea |
| Revisor asignado | José Luis Gutiérrez Morales |
| Estado de revisión | Revisado |
| Programa y criterio | PL-07, LC-DAT-02; criterios C-05 y C-09 de PL-06; riesgos R04 y R10 de PL-05; ISO/IEC 27002:2022 control 8.28; OWASP ASVS 5.0.0 v5.0.0-2.2.2 y 8.2.3; NIST SP 800-218 PW.5.1; ISO 19011 |
| Sistema y ambiente | LAB-A, Chiqui Market, y LAB-B, VíaPass; modos vulnerable y corregido; cuatro copias locales aisladas |
| Elaboración técnica y fecha real de prueba | Elaboración y ejecución técnica asistidas por Codex. Prueba: 7 de diciembre de 2026, 13:17:22 a 13:17:25, America/La_Paz |
| Commit, modo y runtimes | 93a673361d3a254faffdac4c8fd3999271635414; árbol con cambios previos registrados; ambos modos; PHP 8.4.28, Node v24.22.3 y SQLite 3.54.1 |
| Estado de ejecución | Trabajo técnico ejecutado |

Base: programa LC-DAT-02 y plantilla inicial. Los importes son ficticios y se expresan en bolivianos o centavos BOB, según se indique.

## 2. Objetivo y criterio de aceptación

| Campo | Registro |
|---|---|
| Objetivo y criterio específico | Verificar consistencia de inventario, pedidos, saldo y movimientos, y ausencia de efectos parciales en los rechazos seleccionados conforme a C-09 y C-05 de PL-06 (homologados con CTRL-DAT-02 y CTRL-COD-02; OWASP ASVS 5.0.0 v5.0.0-2.2.2 y 8.2.3; ISO/IEC 27002:2022 control 8.28) |
| Riesgo y control evaluado | Riesgos R04 y R10 de PL-05 (totales no autorizados, inventario o saldo negativo, diferencias de conciliación y persistencia parcial); validaciones, precio autorizado en servidor y atomicidad transaccional |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Población, muestra y selección | Veinte casos dirigidos, cinco por aplicación y modo; ocho operaciones aceptadas y doce rechazadas. Cuarenta pasos distintos para preparar saldo insuficiente |
| Usuario/rol de prueba | Lucía, compradora en LAB-A y titular en LAB-B; operador para pasos. Solo identidades y operaciones ficticias |
| Caso de prueba | Cinco casos por sistema y modo: compras, CM-04, cantidades inválidas, recargas, pasos y rechazos transaccionales |

## 4. Casos y resultados

| Caso | Resultado de control esperado | Vulnerable | Corregido |
|---|---|---|---|
| A01 | Compra de dos líneas; total Bs 178,00; descuento de 2 y 1 unidades | 201; total y existencias correctos | 201; total y existencias correctos |
| A02 | CM-04: tomar precio del catálogo, Bs 65,00 | 201; Bs 0,01; desviación | 201; Bs 65,00; control aplicado |
| A03 | Falta de existencias en segunda línea: rechazo sin pedido ni descuento parcial | 409; sin cambios | 409; sin cambios |
| A04 | Cantidad cero: rechazo sin nuevo pedido | 409; sin cambios | 409; sin cambios |
| A05 | Cantidad fraccionaria: rechazo sin nuevo pedido | 409; sin cambios | 409; sin cambios |
| B01 | Recarga de Bs 50,00; saldo Bs 175,00; un movimiento | 201; conciliado | 201; conciliado |
| B02 | Paso de Bs 8,00; un paso y un débito | 201; conciliado | 201; conciliado |
| B03 | Recarga negativa: rechazo sin saldo ni movimiento nuevo | 400; sin cambios | 400; sin cambios |
| B04 | Recarga de 50 001 centavos, superior al máximo: rechazo | 400; sin cambios | 400; sin cambios |
| B05 | Saldo Bs 7,00 menor que tarifa Bs 8,00: rechazo | 409; sin cambios | 409; sin cambios |

Los veinte resultados coincidieron con el comportamiento preparado del laboratorio. Esto incluye la desviación intencional CM-04 en vulnerable y no equivale a veinte controles satisfactorios. Los doce casos rechazados conservaron el estado lógico seleccionado. Las ocho respuestas 201 corresponden a operaciones aceptadas.

En las cuatro copias la integridad final fue ok, no hubo excepciones FK ni existencias o saldos negativos. Todos los totales de pedido conciliaron aritméticamente con sus líneas; todos los saldos conciliaron con sus movimientos. La concordancia aritmética de CM-04 no convierte en autorizado el precio manipulado.

Matriz completa: EV-DAT-02-036. Resumen: EV-DAT-02-035.

## 5. Procedimiento ejecutado

Se copiaron las cuatro bases detenidas de la práctica en un área aislada de auditoría. Las copias conservaron inicialmente la misma huella que sus originales. Se inició el código existente con rutas de datos y modos fijados por entorno, solo en loopback. No se modificaron aplicaciones, herramientas auditadas ni bases originales.

| Componente inicial | Procedimiento aplicado | Evidencia y captura |
|---|---|---|
| Inventario | Comprar dos líneas y contrastar cantidades, existencias y persistencia. Provocar falta de existencias en la segunda línea y comprobar el estado final | A01 y A03 a A05; CAP-DAT02-01 y 02 |
| Total de pedido | Conciliar cabecera y detalle. Enviar un precio de un centavo y contrastar el total contra el catálogo en ambos modos | A01 y A02, CM-04; CAP-DAT02-03 y 04 |
| Saldos | Recargar, registrar un paso y conciliar saldo con la suma de movimientos. Preparar saldo inferior a la tarifa mediante pasos legítimos distintos | B01, B02 y B05; CAP-DAT02-05, 06, 08 y 09 |
| Movimiento transaccional | Comprobar registro completo de compra, recarga y paso; rechazar cantidades e importes inválidos sin cambios parciales en los datos seleccionados | A03 a A05 y B03 a B05; CAP-DAT02-02, 07 y 08 |

Antes y después de cada solicitud se conservaron consultas SQL de lectura, filas relevantes y huellas lógicas del estado seleccionado. Cada caso vincula solicitud HTTP, respuesta, actor, datos persistidos y evaluación. Se consultó la integridad y se conciliaron todos los pedidos o saldos existentes en cada copia.

El estado lógico compara las consultas registradas, no la identidad binaria de una base que sí recibió operaciones válidas. En los originales se verificó la huella del archivo completo. Cookies, contraseñas y tokens de sesión no se incorporan a los registros de caso.

Se prepararon veinte pasos distintos por modo de VíaPass para alcanzar saldo insuficiente. No se repitió un event_id: la repetición de eventos y los cargos únicos permanecen en LC-DAT-03.

Criterios homologados: PL-06 C-09 (CTRL-DAT-02) para integridad y conciliación; PL-06 C-05 (CTRL-COD-02) para precio autorizado en servidor. Referencia cruzada de CM-04 con LC-COD-03 y hallazgo consolidado H-009 en LR-03.

## 6. Evidencias y custodia

Anexo E-1. Compra e integridad del inventario

Las imágenes muestran registros originales de ejecución. Se distinguen fecha de prueba y fecha de captura; no se presentan como nuevas operaciones ni se retocan sus píxeles.

![CAP-DAT02-01. A01 corregido, EV-DAT-02-021: pedido de dos líneas, total de 17 800 centavos y descuento de existencias.](evidencias/capturas/CAP-DAT02-01.png)

![CAP-DAT02-02. A03 corregido, EV-DAT-02-023: rechazo 409; existencias iguales, cero pedidos y líneas nuevos.](evidencias/capturas/CAP-DAT02-02.png)

El primer producto tenía existencias para una unidad; el segundo solicitó trece frente a doce disponibles. El flujo revisado procesa las líneas en orden. La comparación persistida es consistente con reversión de la operación completa; no se capturó una traza del estado intermedio dentro de la transacción.

### Anexo E-2. CM-04 en vulnerable

Condición comprobada

Al enviar un precio de un centavo para el producto 1, el pedido y su detalle se registraron por Bs 0,01 frente al catálogo de Bs 65,00. El inventario disminuyó una unidad. La diferencia de valoración comprobada es Bs 64,99.

![CAP-DAT02-03. A02 vulnerable, EV-DAT-02-007: precio de catálogo 6 500, precio recibido y total registrado 1; control_satisfactory=false.](evidencias/capturas/CAP-DAT02-03.png)

| Elemento | Evaluación |
|---|---|
| Criterio | PL-06 C-05 (CTRL-COD-02; OWASP ASVS 5.0.0 v5.0.0-2.2.2 y 8.2.3): precio obtenido del dato autorizado del servidor; correspondencia con total y detalle del pedido |
| Causa corroborada | La rama vulnerable toma price_cents del cliente. La condición es intencional en el diseño del laboratorio |
| Efecto observado | Pedido y línea infravalorados en 6 499 centavos, con salida de una unidad de inventario; importes ficticios |
| Riesgo potencial | Registro de ventas por debajo del precio autorizado en un entorno equivalente. No se demuestra pérdida o pago real |

Observación DAT02-O1 corroborada en persistencia y consolidada bajo el hallazgo validado H-009 (origen principal LC-COD-03, riesgo R04 con valoración 4 × 3 = 12 Alto en LR-03), evitando duplicar causas entre dominios.

### Anexo E-3. Contraste en corregido

Se repitió el caso sobre la copia equivalente del modo corregido: mismo producto, cantidad y precio recibido de un centavo. La aplicación conservó el precio autorizado y registró el pedido y su detalle por Bs 65,00.

![CAP-DAT02-04. A02 corregido, EV-DAT-02-022: catálogo, total y detalle de 6 500 centavos; control_satisfactory=true.](evidencias/capturas/CAP-DAT02-04.png)

| Comparación | Vulnerable | Corregido |
|---|---|---|
| Precio enviado | 1 centavo | 1 centavo |
| Precio de catálogo | 6 500 centavos | 6 500 centavos |
| Total de pedido | 1 centavo | 6 500 centavos |
| Precio de la línea | 1 centavo | 6 500 centavos |
| Descuento de inventario | 1 unidad | 1 unidad |

El control preexistente del modo corregido funcionó en el caso seleccionado. El auditor no aplicó una corrección de código. Se recomienda conservar el cálculo a partir del catálogo y las verificaciones de cantidades y transacción, documentando conjuntamente con COD la condición y su contraste.

### Anexo E-4. Saldo y movimiento válido

La recarga incrementó el saldo y generó un movimiento. El paso posterior aplicó la tarifa autorizada y persistió un paso con su débito. Los resultados equivalentes se verificaron en ambos modos.

![CAP-DAT02-05. B01 corregido, EV-DAT-02-028: saldo de 12 500 a 17 500 centavos; un movimiento por la recarga de 5 000.](evidencias/capturas/CAP-DAT02-05.png)

![CAP-DAT02-06. B02 corregido, EV-DAT-02-029: tarifa y cargo de 800 centavos; saldo de 17 500 a 16 700; un paso y un movimiento.](evidencias/capturas/CAP-DAT02-06.png)

Consultas de saldo, ledger y correspondencia de pasos en los registros B01 y B02 y en los estados inicial y final de VíaPass.

### Anexo E-5. Operaciones rechazadas

Se conservaron las respuestas y el estado anterior y posterior. La recarga negativa devolvió 400. El paso con saldo inferior a la tarifa devolvió 409. Ninguno generó movimientos o cambios en los datos seleccionados.

![CAP-DAT02-07. B03 corregido, EV-DAT-02-030: importe negativo rechazado; saldo igual y cero movimientos nuevos.](evidencias/capturas/CAP-DAT02-07.png)

![CAP-DAT02-08. B05 corregido, EV-DAT-02-033: saldo de 700 frente a tarifa de 800; cero pasos y movimientos nuevos.](evidencias/capturas/CAP-DAT02-08.png)

Límite del caso B05: el rechazo ocurre antes del débito efectivo. No se forzó una falla interna entre el descuento y la inserción del movimiento. La conclusión de ausencia de efectos parciales se limita a los casos ejecutados.

### Anexo E-6. Conciliación de saldos

La consulta agrupa movimientos por titular y calcula la diferencia entre el saldo registrado y la suma del ledger. En la copia final corregida todas las cuentas muestran diferencia cero. El modo vulnerable obtuvo la misma conciliación para los eventos distintos usados aquí.

![CAP-DAT02-09. Estado final corregido, EV-DAT-02-034: saldo y suma de movimientos iguales; difference_cents=0 para las cuatro cuentas.](evidencias/capturas/CAP-DAT02-09.png)

| Secuencia de Lucía | Saldo en centavos |
|---|---|
| Inicial | 12500 |
| Después de recarga de 5 000 | 17500 |
| Después del primer paso de 800 | 16700 |
| Después de veinte pasos preparatorios de 800 | 700 |
| Después del paso rechazado | 700 |

El saldo inicial incorpora un ajuste de apertura sintético de -1 700 centavos: 15 000 - 800 - 1 700 = 12 500. El ajuste está identificado en el seed y no se trata automáticamente como anomalía. Los cuarenta pasos preparatorios, veinte por modo, usaron identificadores distintos.

### Registro de evidencia original

Formato de la plantilla inicial: código, descripción, archivo identificado y SHA-256. Las huellas en dos líneas se concatenan. El registro CSV conserva además sistema, modo, fecha, autor, custodia y revisión.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-02-001 | Plan y muestra | plan.json | 26cf2ee38950dc85e0e66b9fa676f78b 43ceff482f82f7bc6c18873e860a34cb |
| EV-DAT-02-002 | Fuentes y huellas | fuentes.json | b4b272f07fa1e9209daf378e9e6774fd 57168d322c20e50a0f25e98d9a3a0f5b |
| EV-DAT-02-003 | Versión y runtimes | baseline.json | 545c28a8182c515e5ada338d3e553fa8 01af2b1b2899ca74198c612abda5b122 |
| EV-DAT-02-004 | Procedimiento ejecutado | procedimiento.mjs | d08d442331ed9160159ceca9f1c7524f 5e0efda2ce1dc3338f9076301ad8e27b |
| EV-DAT-02-005 | Estado inicial | chiqui-vulnerable-inicial.json | 47f249e92c05f0ce86471dfa85467d8f ae361c13f9499ee8a7a8b57045bed256 |
| EV-DAT-02-006 | Compra válida | LAB-A-vulnerable-A01.json | 29c1ead65194875d9276884e54dd452e 2ab25b5c15008f51f5965307c8969f7f |
| EV-DAT-02-007 | CM-04 | LAB-A-vulnerable-A02.json | 6e30a8b643c82df28faacbbede1a2af8 de799fa579d0b7799eb084f73da2fc83 |
| EV-DAT-02-008 | Reversión de pedido | LAB-A-vulnerable-A03.json | 3a9e9ce1274090f63dce886122d065bb ee5a00ac5394e29cbcdf711bf83145a7 |
| EV-DAT-02-009 | Cantidad cero | LAB-A-vulnerable-A04.json | 9b3ada3ce2c172cb0cb031f7f847e626 0682a5065545a7bd5fb29b95f0505d23 |
| EV-DAT-02-010 | Cantidad fraccionaria | LAB-A-vulnerable-A05.json | 1abbf7a0b0307e4ed6e8e3dae80c8e1a 4402f91f37c5fac1fcd748b9ca01a18c |
| EV-DAT-02-011 | Estado final | chiqui-vulnerable-final.json | 05a7bd51eeef81967c3588de62e31677 dcaddf6f21242dbe4d962be4e01ad31c |
| EV-DAT-02-012 | Estado inicial | viapass-vulnerable-inicial.json | d48d43034c36f05e9daf2635bc4ce0c0 10f0486794188581d7552630b80feb2d |
| EV-DAT-02-013 | Recarga válida | LAB-B-vulnerable-B01.json | f3f511e137fac2bfd40d7b0607a1d69a 2c8b1f44878b206ec3431e96834e17bd |
| EV-DAT-02-014 | Paso válido | LAB-B-vulnerable-B02.json | 4a2dc64d9e24c6e6658ccb298bb56523 7e49ce436d4d04e44bba3d6f11ca5cec |
| EV-DAT-02-015 | Recarga negativa | LAB-B-vulnerable-B03.json | 6553d0f6df5ceb8476ff20b6b24a4835 7bec732c6fe7a232618f73b7c878d91c |
| EV-DAT-02-016 | Límite de recarga | LAB-B-vulnerable-B04.json | d3a5839b5f0f143788a6c0603f2c212b 59d220d2d673364013fe31e26dced75c |
| EV-DAT-02-017 | Preparación de saldo | LAB-B-vulnerable-preparacion-saldo.json | 9c0fbdc26fb533af90a1da4baef5b1b3 5f9415deda960c711564154affd22064 |
| EV-DAT-02-018 | Saldo insuficiente | LAB-B-vulnerable-B05.json | d754f4343c51de2bab9850538d16aea8 f5eac18278557b648c0136e41f6f903c |
| EV-DAT-02-019 | Estado final | viapass-vulnerable-final.json | 152f189d7bd6043896e63709d85c0d97 c4740c0f9d858f432d4bdd9b28683e80 |

Lote 2026-12-07T17-17-22-173Z. Los originales permanecen fuera de Git y no se sustituyen al emitir el documento.

### Registro de evidencia original (continuación)

Formato de la plantilla inicial: código, descripción, archivo identificado y SHA-256. Las huellas en dos líneas se concatenan. El registro CSV conserva además sistema, modo, fecha, autor, custodia y revisión.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-02-020 | Estado inicial | chiqui-secure-inicial.json | 5584838b340c8d7181e42e470adf8b14 0fe7e71adbbf946b17d9d679a51a94fb |
| EV-DAT-02-021 | Compra válida | LAB-A-secure-A01.json | 9a50b8f7f89da2c296746a48d7f40516 a90ee1512f138c62127d0ec76e289423 |
| EV-DAT-02-022 | CM-04 | LAB-A-secure-A02.json | 474acd7e1265334baa3fea506851628a 5a3849d7ceda6006665795f2fad0b2ae |
| EV-DAT-02-023 | Reversión de pedido | LAB-A-secure-A03.json | 5e64acdf34ea2eca1f974f8cc7e83a90 b55e11df5dca19b9be07e8f973401e03 |
| EV-DAT-02-024 | Cantidad cero | LAB-A-secure-A04.json | 7c6aad55d50ae2b1b9fcd253d0bfc2ce a05be62cd366d51f80cb0835ec4260bc |
| EV-DAT-02-025 | Cantidad fraccionaria | LAB-A-secure-A05.json | 8c1936790025a38823936719f90a7a55 1f917eb31d0593243fb3b5621c74ad57 |
| EV-DAT-02-026 | Estado final | chiqui-secure-final.json | 25578aed7cc5cf05e232a6ba7741fde3 c4f3be415f0f0b826fc1c534fb506258 |
| EV-DAT-02-027 | Estado inicial | viapass-secure-inicial.json | 302fd7c1c72e9727746b2c5ee331745d c1bc9e3fa42aaf2ba39487bed03296af |
| EV-DAT-02-028 | Recarga válida | LAB-B-secure-B01.json | 164fa79e888a5ce772ad65d3bcdba24b c6399efbf0776265dc647c8acfc99af3 |
| EV-DAT-02-029 | Paso válido | LAB-B-secure-B02.json | 685a5e5acb1262e40c81b3f7295f5e32 2fd13449cf05c842adade50caec6db12 |
| EV-DAT-02-030 | Recarga negativa | LAB-B-secure-B03.json | aa0318a69c90d239de57773cdfcd0033 e7453f0eb920552c7577de8ce5ca5ff8 |
| EV-DAT-02-031 | Límite de recarga | LAB-B-secure-B04.json | 40583981675c9d2341ae7c976aebc725 4e519307e6e417ffa7da1c83e8076def |
| EV-DAT-02-032 | Preparación de saldo | LAB-B-secure-preparacion-saldo.json | bea2adcc3c5ec94dc07e0f86b515fbdd 08bfd887e75e9624724f735c3cbe9e55 |
| EV-DAT-02-033 | Saldo insuficiente | LAB-B-secure-B05.json | 0ca8b69be8d6a2dfa7d0ce329e24cef3 4c9a80155116c7165cd0cc0c7f5fdfb6 |
| EV-DAT-02-034 | Estado final | viapass-secure-final.json | 22b113869dcd36ebc30c09df15fb9eaa cf36480996732b83ea4404dc468936da |
| EV-DAT-02-035 | Resumen de resultados | resumen.json | ecd6991b30cccfa11f918274a633dd77 8278cf16fb0a5facd8648deaf06de947 |
| EV-DAT-02-036 | Matriz de casos | MATRIZ_PRUEBAS.csv | 5c45040f66434d95fa8f0885ad49d77f 752246d0f0f2e49705f18688aad145ef |
| EV-DAT-02-037 | Conservación de originales | CONSERVACION.json | a447c36edcd9f835b785b5053b35d768 a41104374ace24275822f325610bdec8 |

Lote 2026-12-07T17-17-22-173Z. Los originales permanecen fuera de Git y no se sustituyen al emitir el documento.

### Índice de capturas y custodia

Las nueve imágenes muestran los registros originales en el navegador, con selección del campo de interés y sin alteración del contenido. Se conservan por separado fecha de prueba, fecha de captura y huellas de fuente e imagen.

CAP-DAT02-01  Fuente EV-DAT-02-021

Captura UTC: 2026-12-07T17:20:11.8855638Z
SHA-256 PNG: a82c7df5aa24aaa1f4ba64d86225b9e0d8a523352b514009adf43a230121ecef

CAP-DAT02-02  Fuente EV-DAT-02-023

Captura UTC: 2026-12-07T17:20:17.0609767Z
SHA-256 PNG: 0ae375826fad44d6752a31da907d2dff3b3014799430e855c1cf3e3c70611c41

CAP-DAT02-03  Fuente EV-DAT-02-007

Captura UTC: 2026-12-07T17:20:21.1546096Z
SHA-256 PNG: 9fd58ccc52f5920ee61bbe5e6a771155b081e87a38c99a926a3fc3f1e6894b54

CAP-DAT02-04  Fuente EV-DAT-02-022

Captura UTC: 2026-12-07T17:20:25.0312990Z
SHA-256 PNG: a72146b64335e2593f804539ecf51916889b33c2b9aa711ab6967555a43d8659

CAP-DAT02-05  Fuente EV-DAT-02-028

Captura UTC: 2026-12-07T17:20:29.0710155Z
SHA-256 PNG: 82d403f29cd44052326d3a358fcef22e4c756b203ac28e5a52f95f4ab6a9b4ef

CAP-DAT02-06  Fuente EV-DAT-02-029

Captura UTC: 2026-12-07T17:20:32.9570623Z
SHA-256 PNG: f8a73d0aa045ff64d96976792d605d0c5220aceaf7ac12aa3b09dee85cc6ec87

CAP-DAT02-07  Fuente EV-DAT-02-030

Captura UTC: 2026-12-07T17:20:36.7572701Z
SHA-256 PNG: dc5a23b99f7c1740fecab4a4f056d329b9c1f63163212c3e12de4ae2f8d5bdc2

CAP-DAT02-08  Fuente EV-DAT-02-033

Captura UTC: 2026-12-07T17:20:40.8958508Z
SHA-256 PNG: f840081d45ea4531712d313463c10f2a028a8ac31fed37437a99ca86647df741

CAP-DAT02-09  Fuente EV-DAT-02-034

Captura UTC: 2026-12-07T17:20:44.6499429Z
SHA-256 PNG: 2f49a21e3bad895d8b55a8247865d294ff0ff285198f46c821c0dc0d15d995b9

SHA-256 del manifiesto original:
019874d50f27a678e215459df1f7d76dc2d33dccec4cd974d55c9884a87d0bfc

La evidencia técnica (EV-DAT-02-001 a EV-DAT-02-037 y capturas CAP-DAT02-01 a CAP-DAT02-09 y CAP-REAL-DAT02) se conserva bajo custodia local y queda trazada conforme a PL-09 por lote UTC, archivo fuente y huella SHA-256 en el índice de evidencias del dominio DAT. Las imágenes complementan y no sustituyen los registros originales.

### Anexo F. Capturas de pantalla completa de reproducción en vivo

Para complementar los recortes de los registros originales, el 7 de diciembre de 2026 (de 14:59 a 15:06, America/La_Paz) se repitió el procedimiento de LC-DAT-02 en un entorno aislado y se capturó la pantalla completa, con la barra de dirección del navegador o la consola y la hora del sistema visibles. Es una ejecución nueva sobre una copia aislada de las bases sintéticas, en loopback: no sustituye ni se atribuye a la evidencia original citada en este papel. Las imágenes no fueron retocadas. La URL o el comando, la hora y la huella de cada captura constan en el registro de capturas del índice de evidencias; el procedimiento se conserva en los scripts del repositorio técnico ketanolab-apps.

![CAP-REAL-DAT02-CM04-vulnerable. Chiqui Market vulnerable, CM-04: tras enviar price_cents=1 para el producto 1, "Mis pedidos" muestra el pedido #1003 por Bs 0,01. Ventana: Edge 127.0.0.1:8081; http://127.0.0.1:8081/?pedidos=vulnerable#pedidos. Hora local visible: 14:59 del 7/12/2026. SHA-256 de la imagen: 35c7449b021423a249134ec6f1e5717c45b982a29dafed37628f02fa35758eaf](evidencias/capturas/CAP-REAL-DAT02-CM04-vulnerable.png)

![CAP-REAL-DAT02-CM04-secure. Chiqui Market corregido, CM-04: con el mismo envío (price_cents=1) el pedido #1003 se registra por Bs 65,00, el precio del servidor. Ventana: Edge 127.0.0.1:8181; http://127.0.0.1:8181/?pedidos=secure#pedidos. Hora local visible: 15:00 del 7/12/2026. SHA-256 de la imagen: cd4a290d3f995b4e5799b50500fa63ddba4344e1b1fc73699d50b799b0b80a21](evidencias/capturas/CAP-REAL-DAT02-CM04-secure.png)

## 7. Análisis y conclusión por objeto

En los casos seleccionados, las compras válidas persistieron completas, las cantidades inválidas se rechazaron y el pedido con falta de existencias en su segunda línea no dejó cambios parciales. Las recargas y pasos válidos generaron el saldo y movimiento esperados. Los rechazos de recarga y saldo insuficiente conservaron el estado lógico seleccionado.

Se corroboró CM-04 en vulnerable: un pedido de una unidad quedó registrado por Bs 0,01 frente a Bs 65,00 del catálogo, con una diferencia ficticia de Bs 64,99. El mismo caso en corregido respetó el precio autorizado. La aritmética de cabecera y líneas concilió en ambos modos; el problema demostrado es la fuente del precio.

Límites y referencias cruzadas

La muestra es dirigida y secuencial: no acredita concurrencia, recuperación ante una caída de proceso ni todos los fallos intermedios posibles. En VíaPass el rechazo por saldo insuficiente precede al débito efectivo. No se repitió event_id; LC-DAT-03 conserva ese alcance. Copias y restauración se evaluarán en LC-DAT-04 y 05.

Se verificó conservación de diecisiete archivos de código o documentación de referencia y de las cuatro bases originales. Las operaciones quedaron únicamente en copias de auditoría. El commit es 93a673361d3a254faffdac4c8fd3999271635414; los cambios previos del árbol se identifican en el baseline. Esta actividad no modificó el código auditado.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Gutiérrez Morales | 08/12/2026 | Revisión documental cruzada del dominio DAT | Homologar códigos de controles con PL-06, justificar valoración de R06 y complementar trazabilidad de evidencias | Observaciones subsanadas en secciones 1, 2, 5 y 6 (criterios C-05 y C-09 de PL-06, normas LP-07, cruce con H-009/LC-COD-03 y trazabilidad PL-09 al índice DAT); visto bueno confirmado | Revisado |

### Validación y aceptación

| Campo | Registro |
|---|---|
| Elaboración técnica asistida | Codex, 7 de diciembre de 2026 |
| Validación del responsable | Jhamil Calixto Mamani Quea, confirmada el 08/12/2026 |
| Hallazgo relacionado / aceptación | Causa CM-04 consolidada en H-009 (LR-03); no se atribuye aceptación del destinatario |

## 9. Registro de esfuerzo

Las fechas y duraciones de las ejecuciones constan en los registros técnicos de esta cédula.
