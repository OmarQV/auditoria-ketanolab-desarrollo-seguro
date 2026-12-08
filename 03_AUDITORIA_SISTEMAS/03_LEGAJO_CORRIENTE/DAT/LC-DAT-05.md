# LC-DAT-05 — Restauración aislada, conciliación y tiempo observado

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-DAT-05 |
| Autor | Jhamil Calixto Mamani Quea |
| Revisor asignado | José Luis Gutiérrez Morales |
| Estado de revisión | Revisado |
| Programa y criterio | PL-07, LC-DAT-05; criterio C-09 de PL-06; riesgo R10 de PL-05; ISO/IEC 27002:2022 controles 8.13 y 5.30; NIST SP 800-218; ISO 19011 |
| Sistema y ambiente | LAB-A, Chiqui Market, PHP/PDO_SQLite; LAB-B, VíaPass, Node/node:sqlite. Ambos modos en copia aislada local; datos sintéticos |
| Elaboración técnica y fecha real de prueba | Elaboración y ejecución técnica asistidas por Codex. Lote concluyente: 7 de diciembre de 2026, 14:17:45 a 14:18:00, America/La_Paz |
| Commit, modo y runtimes | 93a673361d3a254faffdac4c8fd3999271635414; cambios previos del árbol registrados; PHP 8.4.28, Node v24.22.3 y SQLite 3.54.1 |
| Estado de ejecución | Prueba técnica concluida |

Plantilla y programa originales. Insumos: copias verificadas en LC-DAT-04. No se restauró sobre las bases originales del proyecto.

## 2. Objetivo y criterio de aceptación

| Campo | Registro |
|---|---|
| Objetivo y criterio específico | PL-06 C-09 (componente de restauración conciliada, CTRL-DAT-03; ISO/IEC 27002:2022 controles 8.13 y 5.30; reglas R-44 y R-45 de LR-05): restauración que preserve integridad, conteos y operaciones seleccionadas |
| Riesgo y control evaluado | Riesgo R10 de PL-05 (recuperación incompleta, uso de otra copia o sobrescritura indebida, 3 × 4 = 12 Alto); insumos verificados de LC-DAT-04, parada previa de procesos, destino aislado y conciliación en tres estados |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Población, muestra y selección | Cuatro bases, dos comandos de restauración; seis cambios HTTP, 24 conteos, 24 métricas, cuatro comprobaciones de salud y doce consultas autenticadas posteriores |
| Usuario/rol de prueba | Lucía ficticia como compradora y titular; operador ficticio para pasos. CLI local para restaurar; sesiones omitidas de los registros |
| Caso de prueba | Modificar datos con operaciones controladas, detener servidores, restaurar copias LC-DAT-04, medir y conciliar |

## 4. Casos y resultados

### Chiqui Market

Se esperaba recuperar exactamente la referencia de LC-DAT-04 y retirar los cambios posteriores a esa copia. Las dos restauraciones de este sistema cumplieron el criterio; la diferencia recuperado menos referencia fue cero en todos los valores.

| Modo y métrica | Referencia | Alterado | Recuperado | Diferencia |
|---|---|---|---|---|
| Vul. Pedidos, unidades | 2 | 3 | 2 | 0 |
| Vul. Líneas, unidades | 3 | 4 | 3 | 0 |
| Vul. Stock producto 1, unidades | 18 | 17 | 18 | 0 |
| Vul. Stock total, unidades | 272 | 271 | 272 | 0 |
| Vul. Pedidos, Bs | 208,00 | 273,00 | 208,00 | 0 |
| Vul. Líneas de pedido, Bs | 208,00 | 273,00 | 208,00 | 0 |
| Corr. Pedidos, unidades | 2 | 3 | 2 | 0 |
| Corr. Líneas, unidades | 3 | 4 | 3 | 0 |
| Corr. Stock producto 1, unidades | 18 | 17 | 18 | 0 |
| Corr. Stock total, unidades | 272 | 271 | 272 | 0 |
| Corr. Pedidos, Bs | 208,00 | 273,00 | 208,00 | 0 |
| Corr. Líneas de pedido, Bs | 208,00 | 273,00 | 208,00 | 0 |

Conteos por tabla. En ambos modos se observaron los mismos conteos de referencia, alterados y recuperados que se muestran a continuación; cada comparación individual se conserva en su registro.

| Tabla | Referencia | Alterado | Recuperado | Diferencia |
|---|---|---|---|---|
| audit_events | 0 | 2 | 0 | 0 |
| order_items | 3 | 4 | 3 | 0 |
| orders | 2 | 3 | 2 | 0 |
| products | 12 | 12 | 12 | 0 |
| reviews | 1 | 1 | 1 | 0 |
| users | 4 | 4 | 4 | 0 |

El pedido añadido por la prueba ya no aparece tras restaurar; los pedidos 1001 y 1002 conservan Bs 113,00 y Bs 95,00. El stock recuperado del producto 1 vuelve a 18 y el total de pedidos a Bs 208,00.

Antes/durante/después: EV-DAT-05-022 y EV-DAT-05-021. Detalle por modo en las conciliaciones individuales.

### VíaPass

Se esperaba recuperar exactamente la referencia de LC-DAT-04 y retirar los cambios posteriores a esa copia. Las dos restauraciones de este sistema cumplieron el criterio; la diferencia recuperado menos referencia fue cero en todos los valores.

| Modo y métrica | Referencia | Alterado | Recuperado | Diferencia |
|---|---|---|---|---|
| Vul. Saldo Lucía, Bs | 125,00 | 142,00 | 125,00 | 0 |
| Vul. Suma de saldos, Bs | 223,00 | 240,00 | 223,00 | 0 |
| Vul. Movimientos netos, Bs | 223,00 | 240,00 | 223,00 | 0 |
| Vul. Movimientos, unidades | 5 | 7 | 5 | 0 |
| Vul. Pasos, unidades | 2 | 3 | 2 | 0 |
| Vul. Cargos de pasos, Bs | 16,00 | 24,00 | 16,00 | 0 |
| Corr. Saldo Lucía, Bs | 125,00 | 142,00 | 125,00 | 0 |
| Corr. Suma de saldos, Bs | 223,00 | 240,00 | 223,00 | 0 |
| Corr. Movimientos netos, Bs | 223,00 | 240,00 | 223,00 | 0 |
| Corr. Movimientos, unidades | 5 | 7 | 5 | 0 |
| Corr. Pasos, unidades | 2 | 3 | 2 | 0 |
| Corr. Cargos de pasos, Bs | 16,00 | 24,00 | 16,00 | 0 |

Conteos por tabla. En ambos modos se observaron los mismos conteos de referencia, alterados y recuperados que se muestran a continuación; cada comparación individual se conserva en su registro.

| Tabla | Referencia | Alterado | Recuperado | Diferencia |
|---|---|---|---|---|
| audit_events | 0 | 4 | 0 | 0 |
| crossings | 2 | 3 | 2 | 0 |
| ledger | 5 | 7 | 5 | 0 |
| tariffs | 3 | 3 | 3 | 0 |
| users | 4 | 4 | 4 | 0 |
| vehicles | 3 | 3 | 3 | 0 |

La recarga y el paso añadidos por la prueba dejan de aparecer después de restaurar. El saldo de Lucía vuelve a Bs 125,00; el de Mateo permanece en Bs 98,00. Los movimientos netos recuperados vuelven a Bs 223,00.

Antes/durante/después: EV-DAT-05-022 y EV-DAT-05-021. Detalle por modo en las conciliaciones individuales.

## 5. Procedimiento ejecutado

El restaurador existente calcula runtime/ desde su propio proyecto. Se copiaron sin cambios los archivos necesarios a un entorno aislado, incluida la carpeta shared/, y se verificaron sus huellas. Las cuatro copias y los dos manifiestos de LC-DAT-04 se trasladaron a ese entorno conservando sus SHA-256.

| Paso | Ejecución observada | Soporte |
|---|---|---|
| 1 | Verificar copias, referencias, fuentes, aislamiento y puertos libres | EV-DAT-05-002 y EV-DAT-05-004 |
| 2 | Por modo: checkout de Bs 65,00, recarga de Bs 25,00 y paso de Bs 8,00 mediante HTTP | EV-DAT-05-009 y EV-DAT-05-016 |
| 3 | Cerrar sesiones, detener los procesos propios y preservar bases alteradas; comprobar ausencia de listeners | EV-DAT-05-010 y EV-DAT-05-017 |
| 4 | Ejecutar el restaurador nativo sin cambios en el entorno aislado, una vez por modo; medir duración | EV-DAT-05-023 |
| 5 | Conciliar antes de autenticar; conservar estados recuperados; reanudar salud y consultas de negocio | EV-DAT-05-011 a EV-DAT-05-020 |

La orden real fue node scripts/lab.mjs restore con modo, directorio de copia y --confirm=RESTORE. El ejecutor fue idéntico al original y se invocó desde el destino aislado. Los puertos de ensayo fueron 8281/8282 y 8381/8382, vinculados a 127.0.0.1; el modo vulnerable se activó por entorno.

La conciliación cubrió integridad SQLite, relaciones, esquema, huellas de todas las filas, conteos, valores seleccionados y SHA-256 físico respecto de la copia. Las bases recuperadas se preservaron antes de los logins posteriores, que agregan eventos de bitácora normales.

Un ensayo preparatorio se detuvo antes de restaurar por ausencia de shared/ en el entorno de prueba. Se corrigió la selección de archivos y se repitió desde las copias verificadas en otro destino. El lote anterior no se atribuye como recuperación satisfactoria; el incidente se conserva por separado.

Sin cambios al código auditado ni a las cuatro bases originales. Las copias de LC-DAT-04 también conservaron sus huellas. No se simula una interrupción de producción.

## 6. Evidencias y custodia

Anexo E-1. Duración y parada en vulnerable

Se detuvieron los dos procesos propios y no se observaron listeners antes de restaurar. Las duraciones se midieron con reloj monótono: comando completo por par de bases, comando más conciliación y tiempo hasta salud de ambos servicios. Se excluye del último valor la autenticación posterior.

| Modo | Comando, ms | Con conciliación, ms | Hasta salud de ambos, ms |
|---|---|---|---|
| Vulnerable | 382,099 | 399,165 | 747,944 |
| Corregido | 349,237 | 366,253 | 707,132 |

![CAP-DAT05-01. EV-DAT-05-010: procesos detenidos, ausencia de listeners y duración del comando vulnerable.](evidencias/capturas/CAP-DAT05-01.png)

Son tiempos observados de dos ensayos locales, con archivos pequeños; no se evaluó cumplimiento de un objetivo RTO o RPO ni se atribuye tiempo de recuperación de producción.

### Anexo E-2. Parada y restauración en corregido

El comando corregido terminó con código cero, después de detener los procesos PHP y Node del ensayo. Los registros identifican el directorio de la copia, el destino aislado, la invocación y la salida del restaurador.

![CAP-DAT05-02. EV-DAT-05-017: procesos detenidos y duración del comando corregido.](evidencias/capturas/CAP-DAT05-02.png)

Las fechas de parada de ambos procesos son anteriores al inicio del comando. La consulta de listeners confirmó los puertos libres. Las conexiones SQLite de lectura usadas en la prueba se cerraron antes de reemplazar archivos.

Se ejecutó el código existente desde una copia aislada con sus dependencias locales. La restauración no apuntó a runtime/ del proyecto original.

### Anexo E-3. Integridad y huellas recuperadas

Las cuatro bases recuperadas pasaron las nueve comprobaciones. Además de los conteos y valores, coincidieron las huellas de todas las filas, el esquema y el SHA-256 físico del archivo frente a la copia usada. La operación controlada posterior al respaldo desapareció.

![CAP-DAT05-07. EV-DAT-05-018: integridad, equivalencia y SHA-256 recuperado igual a la copia de referencia.](evidencias/capturas/CAP-DAT05-07.png)

| Copia | SHA-256 recuperado | Comparación |
|---|---|---|
| LAB-A Vul. | 7bf96ab34a3874b56fdc474a7427c071 39f15fd8f25eefe76e3b5e18302540b6 | Igual a copia LC-DAT-04 |
| LAB-B Vul. | 47364673df56ae812661cbe58ffdfa33 ef9daf2032b241c68cda53362b247d06 | Igual a copia LC-DAT-04 |
| LAB-A Corr. | d1448a53853bebd156f1a8b9fdf4c3ba ff4225fdb7abe5f7148aafd7f5a513fb | Igual a copia LC-DAT-04 |
| LAB-B Corr. | bc3dd8895247da6a60955e6011b93520 ed4afbd9fc4b4c0a9147b9ac9c251b80 | Igual a copia LC-DAT-04 |

Las huellas en dos líneas se concatenan. Se preservaron cuatro archivos recuperados antes de iniciar la validación autenticada.

### Anexo E-4. Chiqui Market vulnerable

Evidencia de los tres estados: reference corresponde a la copia de LC-DAT-04; altered al estado con cambios controlados y servidores detenidos; recovered al estado después de restaurar y antes de autenticar.

![CAP-DAT05-03. EV-DAT-05-011: referencia, estado alterado y valores recuperados, con importes en centavos.](evidencias/capturas/CAP-DAT05-03.png)

Se observa la secuencia de pedidos 2 → 3 → 2, stock del producto 1 de 18 → 17 → 18 y total de pedidos de 20 800 → 27 300 → 20 800 centavos. El estado recuperado coincide con la referencia.

### Anexo E-5. VíaPass vulnerable

Evidencia de los tres estados: reference corresponde a la copia de LC-DAT-04; altered al estado con cambios controlados y servidores detenidos; recovered al estado después de restaurar y antes de autenticar.

![CAP-DAT05-04. EV-DAT-05-012: referencia, estado alterado y valores recuperados, con importes en centavos.](evidencias/capturas/CAP-DAT05-04.png)

Se observa saldo de Lucía de 12 500 → 14 200 → 12 500 centavos, movimientos 5 → 7 → 5 y pasos 2 → 3 → 2. La recarga y el paso posteriores a la copia no permanecen en el estado recuperado.

### Anexo E-6. Chiqui Market corregido

Evidencia de los tres estados: reference corresponde a la copia de LC-DAT-04; altered al estado con cambios controlados y servidores detenidos; recovered al estado después de restaurar y antes de autenticar.

![CAP-DAT05-05. EV-DAT-05-018: referencia, estado alterado y valores recuperados, con importes en centavos.](evidencias/capturas/CAP-DAT05-05.png)

Se observa la secuencia de pedidos 2 → 3 → 2, stock del producto 1 de 18 → 17 → 18 y total de pedidos de 20 800 → 27 300 → 20 800 centavos. El estado recuperado coincide con la referencia.

### Anexo E-7. VíaPass corregido

Evidencia de los tres estados: reference corresponde a la copia de LC-DAT-04; altered al estado con cambios controlados y servidores detenidos; recovered al estado después de restaurar y antes de autenticar.

![CAP-DAT05-06. EV-DAT-05-019: referencia, estado alterado y valores recuperados, con importes en centavos.](evidencias/capturas/CAP-DAT05-06.png)

Se observa saldo de Lucía de 12 500 → 14 200 → 12 500 centavos, movimientos 5 → 7 → 5 y pasos 2 → 3 → 2. La recarga y el paso posteriores a la copia no permanecen en el estado recuperado.

### Anexo E-8. Salud y consultas posteriores

Los cuatro servicios reanudados respondieron con HTTP 200 e integridad ok. Por modo se ejecutaron seis consultas autenticadas de negocio, todas con HTTP 200: catálogo, pedidos y detalle de pedido en Chiqui Market; vehículos, pasos y movimientos en VíaPass.

![CAP-DAT05-08. EV-DAT-05-020: salud de ambos servicios corregidos y seis consultas autenticadas satisfactorias.](evidencias/capturas/CAP-DAT05-08.png)

Las consultas recuperaron stock 18, pedido 1001 y movimientos de Lucía por Bs 125,00. Los logins posteriores agregaron un evento de bitácora en cada base; los datos de negocio y todas las otras tablas conservaron sus referencias. Estos eventos se distinguen de la conciliación completa previa.

El modo vulnerable tuvo el mismo resultado funcional, documentado en EV-DAT-05-013. Todos los procesos propios quedaron detenidos al finalizar.

### Registro original de evidencia

Formato de la plantilla inicial. Cada huella en dos líneas se concatena como una sola secuencia. El CSV conserva también sistema, modo, commit, autor, fecha y custodia.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-05-001 | Plan, alcance y muestra | plan.json | 0e058c042b8f73b043beefe9d6ed32e5 3cfebe8b67deb3f4f58193ce807b6be2 |
| EV-DAT-05-002 | Fuentes y copia aislada | fuentes.json | f5dc89e27eef9ea22ad875c77d997541 7b08ada00b67bdc576369861e65058ed |
| EV-DAT-05-003 | Versiones y cambios previos | baseline.json | b06a9ddfea00ef0b755d8bc80b3fa83e 4ec9832e6d72368c01b070576967127b |
| EV-DAT-05-004 | Copias y huellas de entrada | INSUMOS_LC_DAT_04.json | 6a5f5a386a6809e8b9aff28daa455a38 9ba2bbd57eaa08649f90d6971c944081 |
| EV-DAT-05-005 | Procedimiento ejecutado | procedimiento.mjs | 4753844501f0a675fa53a212d23c9014 ac05ecc1d9561ec54d1e7e20d649a0e8 |
| EV-DAT-05-006 | Consultas y huellas de estados | snapshot.mjs | 502a4c65d101d3c65f9ca6ea1b060da6 b40ed12843c8657d558467c24d985e40 |
| EV-DAT-05-007 | Referencia LC-DAT-04 e inicio aislado | LAB-A-vulnerable-referencia.json | d6d434371f8afc8abca552d7ddbcc266 154be2a8d92ea229e4beac0630520a8a |
| EV-DAT-05-008 | Referencia LC-DAT-04 e inicio aislado | LAB-B-vulnerable-referencia.json | f94283b563d33fa3cc0b81d45ee0a922 0fdf033168785c39567f4a2d54033524 |
| EV-DAT-05-009 | Cambios controlados via HTTP | CAMBIOS-vulnerable.json | 1d75715dd6f5f16303dd545ae0061350 3903d29bdce3a98f8fbe71eee34772e1 |
| EV-DAT-05-010 | Restauracion nativa con servidores detenidos y tiempo observado | RESTAURACION-vulnerable.json | c5325e182f8a1245c470b0e2caadf9c6 4573dbd716677ca2e4abc6ab6ec363b8 |
| EV-DAT-05-011 | Conciliacion referencia, alterado y recuperado | LAB-A-vulnerable-conciliacion.json | 634c4a0e1353c901b4a29fbfa4cd368e 06e94d449ed0f3b8044881cc432d6399 |
| EV-DAT-05-012 | Conciliacion referencia, alterado y recuperado | LAB-B-vulnerable-conciliacion.json | 5861cd22372785aabb4a4c78f9e207f1 09da8cac9533e6741d4d3b2952c75c35 |
| EV-DAT-05-013 | Salud y seis consultas autenticadas despues de restaurar | SERVICIO-vulnerable.json | e7916a5e3d375618b2ff6972e1e4a8b9 00463e094631c77f54d89d00686231cd |

Lote concluyente 2026-12-07T18-17-45-061Z. Copias, estados y registros se mantienen fuera de Git.

### Registro original de evidencia (continuación)

Formato de la plantilla inicial. Cada huella en dos líneas se concatena como una sola secuencia. El CSV conserva también sistema, modo, commit, autor, fecha y custodia.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-05-014 | Referencia LC-DAT-04 e inicio aislado | LAB-A-secure-referencia.json | 1c1d977f9aa7d16940278b2b68da0b2a 8dc530dbfd666bebba97fdb60fcd9e5f |
| EV-DAT-05-015 | Referencia LC-DAT-04 e inicio aislado | LAB-B-secure-referencia.json | 28012c475c76ec6f5fca03f63521c806 6d41e1438652196121c650e9cc065e93 |
| EV-DAT-05-016 | Cambios controlados via HTTP | CAMBIOS-secure.json | 7472ed7fb63e069ca58547f4f3007550 5941b5e9a3e1b1bf47d0bba839cb5b7d |
| EV-DAT-05-017 | Restauracion nativa con servidores detenidos y tiempo observado | RESTAURACION-secure.json | d9d49f66e3d36782bd3d4ba8684e76eb 062c8f10c8c3f11e34b844191465ddd9 |
| EV-DAT-05-018 | Conciliacion referencia, alterado y recuperado | LAB-A-secure-conciliacion.json | 1fa48db2ed1fda3f66bb69a5f64b3f9f 5b6a75d745cc8ecc316b7a031c7b7e13 |
| EV-DAT-05-019 | Conciliacion referencia, alterado y recuperado | LAB-B-secure-conciliacion.json | a1afc3de77ce1c462c4e799fa70196dd e082213acb0c1e4240cc22350e289375 |
| EV-DAT-05-020 | Salud y seis consultas autenticadas despues de restaurar | SERVICIO-secure.json | 4bf6fed8f7b8cae9defdaf6a246b51b8 17960b8df0f4833e70b68698da416133 |
| EV-DAT-05-021 | Conteos en tres estados | CONTEOS_TRES_ESTADOS.csv | 3523d0beb014923c0d96b77a96ce764c 574dd69d7f83c3c91f6685021fbd2882 |
| EV-DAT-05-022 | Métricas en tres estados | CONCILIACION_TRES_ESTADOS.csv | 426a9906f92e5860e00ff91998c5e881 9a6b590c285b252135e32db31cca35e0 |
| EV-DAT-05-023 | Duraciones observadas | TIEMPOS_RECUPERACION.csv | 2507bd33bb3d5074bb968c159984cd26 5b873c12bf37c9a8249d88a72ea82b61 |
| EV-DAT-05-024 | Conservación de originales | CONSERVACION.json | dffbd3832f07cae26a2037b1dc948c69 3b82398271e1934d751f0614231ac75e |
| EV-DAT-05-025 | Resumen y conclusión | resumen.json | 9c6c10c442a73a031594294e486e9cc5 769f8f0674c1b4a23768e0cdd96c8b7d |

Lote concluyente 2026-12-07T18-17-45-061Z. Copias, estados y registros se mantienen fuera de Git.

### Índice de capturas y custodia

Las ocho imágenes son capturas documentales de los registros originales en el navegador, sin retoque de contenido o píxeles. La fecha de captura es posterior a la prueba. Los estados alterados y recuperados se conservan como archivos SQLite identificados por SHA-256.

CAP-DAT05-01  Fuente EV-DAT-05-010

Captura UTC: 2026-12-07T18:18:54.3536528Z
SHA-256 PNG: 896780c993dacfc53da58f3b6cdcd6484edc92802f511234e11505bf12af9f66

CAP-DAT05-02  Fuente EV-DAT-05-017

Captura UTC: 2026-12-07T18:18:58.4448378Z
SHA-256 PNG: 460088f9f418ab10321d9a792c0324b186c2127eef850a9eb0f5af69e5b8cce3

CAP-DAT05-03  Fuente EV-DAT-05-011

Captura UTC: 2026-12-07T18:19:02.6139601Z
SHA-256 PNG: 75f8f9ab2f0accd3688b7dafd1d9b51b433461285cf3c0d202232d7cf8c20ab2

CAP-DAT05-04  Fuente EV-DAT-05-012

Captura UTC: 2026-12-07T18:19:06.9710321Z
SHA-256 PNG: 058159636a57f5d1356fcc2b40b192e323e8204607fc0eff3352e17dd73cf06d

CAP-DAT05-05  Fuente EV-DAT-05-018

Captura UTC: 2026-12-07T18:19:11.2206120Z
SHA-256 PNG: c7ab949480f35d32cbee1b22a815656df76085e28b5780d147b729235c5e4528

CAP-DAT05-06  Fuente EV-DAT-05-019

Captura UTC: 2026-12-07T18:19:15.5743761Z
SHA-256 PNG: fa0c85f5e0325cfd4b2138604bbfabb600d6cd3f5335088987996c21b9cca595

CAP-DAT05-07  Fuente EV-DAT-05-018

Captura UTC: 2026-12-07T18:19:20.2513561Z
SHA-256 PNG: f59cfc36dea9619faa6cfc13c02e90cb0706a4de41e1ef83ebe7f0f44284cd09

CAP-DAT05-08  Fuente EV-DAT-05-020

Captura UTC: 2026-12-07T18:19:24.8241088Z
SHA-256 PNG: b34e20505d739700a2ad18f58a4f16fdfa6c5ffff8c1b799f9f589149475a54d

SHA-256 del manifiesto de custodia:
57b7deceb39741f890eeb078139479aea2f37e8d527b27371600ef4a45b51edc

Se conservan 25 registros de evidencia del lote concluyente (EV-DAT-05-001 a EV-DAT-05-025), las capturas CAP-DAT05-01 a CAP-DAT05-08 y CAP-REAL-DAT05, las cuatro copias de entrada de LC-DAT-04 y ocho estados archivados (cuatro alterados y cuatro recuperados), trazados conforme a PL-09 por lote UTC y huella SHA-256 en el índice de evidencias del dominio DAT. El incidente preparatorio se identifica por separado y no se cuenta como restauración satisfactoria.

Los cuatro archivos recuperados archivados preceden a los logins de validación. La bitácora posterior de autenticación se registra en las evidencias de servicio.

### Anexo F. Capturas de pantalla completa de reproducción en vivo

Para complementar los recortes de los registros originales, el 7 de diciembre de 2026 (de 14:59 a 15:06, America/La_Paz) se repitió el procedimiento de LC-DAT-05 en un entorno aislado y se capturó la pantalla completa, con la barra de dirección del navegador o la consola y la hora del sistema visibles. Es una ejecución nueva sobre una copia aislada de las bases sintéticas, en loopback: no sustituye ni se atribuye a la evidencia original citada en este papel. Las imágenes no fueron retocadas. La URL o el comando, la hora y la huella de cada captura constan en el registro de capturas del índice de evidencias; el procedimiento se conserva en los scripts del repositorio técnico ketanolab-apps.

![CAP-REAL-DAT05-alterado-vulnerable. Chiqui Market vulnerable, estado alterado: después de la copia se registró el pedido #1004 por Bs 65,00. Ventana: Edge 127.0.0.1:8081; http://127.0.0.1:8081/?pedidos-alterado=vulnerable#pedidos. Hora local visible: 15:03 del 7/12/2026. SHA-256 de la imagen: 19c22ca038a357e99b1436fb42eb857be75e8f5c9b06bdc8ae2141e3ea0aab4a](evidencias/capturas/CAP-REAL-DAT05-alterado-vulnerable.png)

![CAP-REAL-DAT05-alterado-secure. Chiqui Market corregido, estado alterado: después de la copia se registró el pedido #1004 por Bs 65,00. Ventana: Edge 127.0.0.1:8181; http://127.0.0.1:8181/?pedidos-alterado=secure#pedidos. Hora local visible: 15:03 del 7/12/2026. SHA-256 de la imagen: 9b6ed5c6a0eea81abd23f8d1b3b59a0a96f253f8d3bd7ab8e9cfad5512c50054](evidencias/capturas/CAP-REAL-DAT05-alterado-secure.png)

![CAP-REAL-DAT05-restauracion. Con los puertos cerrados (0 listeners) se restauraron las copias; el comando tardó 304 ms en vulnerable y 323 ms en corregido; los conteos vuelven a orders=3 y el SHA-256 restaurado es IGUAL al de la copia en las cuatro bases. Ventana: Terminal; node scripts/lab.mjs restore --mode=vulnerable|secure --from=backups/... --confirm=RESTORE. Hora local visible: 15:03 del 7/12/2026. SHA-256 de la imagen: 44396d22757058d4d1908f91e330fe07a29692737cf871d6c1db36005d83c6c5](evidencias/capturas/CAP-REAL-DAT05-restauracion.png)

![CAP-REAL-DAT05-recuperado-vulnerable. Chiqui Market vulnerable, estado recuperado: tras reiniciar el servicio desaparece el pedido #1004 y quedan #1003 (Bs 0,01) y #1001. Ventana: Edge 127.0.0.1:8081; http://127.0.0.1:8081/?pedidos-recuperado=vulnerable#pedidos. Hora local visible: 15:04 del 7/12/2026. SHA-256 de la imagen: 579687782b131bc29993e6f14a66250cd00e299e9845ce4de4195c91bd9aa298](evidencias/capturas/CAP-REAL-DAT05-recuperado-vulnerable.png)

![CAP-REAL-DAT05-recuperado-secure. Chiqui Market corregido, estado recuperado: tras reiniciar el servicio desaparece el pedido #1004 y quedan #1003 (Bs 65,00) y #1001. Ventana: Edge 127.0.0.1:8181; http://127.0.0.1:8181/?pedidos-recuperado=secure#pedidos. Hora local visible: 15:04 del 7/12/2026. SHA-256 de la imagen: 43a7525e37dcd561205bd2150e211950386b7b4c87c3b8a19a2c6542b20294b6](evidencias/capturas/CAP-REAL-DAT05-recuperado-secure.png)

## 7. Análisis y conclusión por objeto

Conclusión sobre la recuperación

La recuperación de las cuatro bases fue satisfactoria en el ensayo local aislado. Los dos comandos nativos finalizaron con código cero y los servidores detenidos. Los estados recuperados coincidieron con las copias LC-DAT-04 en integridad, relaciones, esquema, filas, 24 conteos, 24 métricas y SHA-256 físico; se retiraron los cambios controlados posteriores al respaldo.

Los servicios reanudados devolvieron salud ok y las doce consultas autenticadas posteriores recuperaron los datos esperados. Se observó recuperación del estado respaldado y disponibilidad de los recorridos consultados. Las bases originales, el código auditado y las copias de LC-DAT-04 permanecieron inalterados.

Duración y límites de la conclusión

El comando del par vulnerable tardó 382,099 ms y el del corregido 349,237 ms. Hasta salud de ambos servicios se observaron 747,944 ms y 707,132 ms, respectivamente. Son observaciones sobre archivos pequeños; no existe un objetivo RTO/RPO acordado en este ensayo.

Se utilizó una copia de los archivos necesarios del proyecto para ejecutar el restaurador existente sin modificarlo. No se probaron desastre real, concurrencia, corrupción de respaldos, Docker, restauración de sesiones ni operación productiva. Los logins posteriores agregaron eventos de bitácora; la conciliación completa y los archivos recuperados se preservaron antes de esa autenticación.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Gutiérrez Morales | 08/12/2026 | Revisión documental cruzada del dominio DAT | Homologar códigos de controles con PL-06, justificar valoración de R06 y complementar trazabilidad de evidencias | Observaciones subsanadas en secciones 1, 2, 6 y 8 (homologación con C-09 de PL-06, R10 de PL-05, ISO/IEC 27002:2022 8.13/5.30 y trazabilidad PL-09 con insumos LC-DAT-04 e índice DAT); visto bueno confirmado | Revisado |

### Validación y aceptación

| Campo | Registro |
|---|---|
| Elaboración técnica asistida | Codex, 7 de diciembre de 2026 |
| Validación del responsable | Jhamil Calixto Mamani Quea, confirmada el 08/12/2026 |
| Firma, hallazgo y aceptación | Control conforme en muestra local (recomendación RTO/RPO empresarial trasladada a CI-06 de LR-02); sin aceptación atribuida al destinatario |

## 9. Registro de esfuerzo

Las fechas y duraciones de las ejecuciones constan en los registros técnicos de esta cédula.
