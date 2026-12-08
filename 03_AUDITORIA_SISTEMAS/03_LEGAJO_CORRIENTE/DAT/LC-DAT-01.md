# LC-DAT-01 — Restricciones, relaciones y datos sintéticos de ambos esquemas

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-DAT-01 |
| Autor | Jhamil Calixto Mamani Quea |
| Revisor asignado | José Luis Gutiérrez Morales |
| Estado de revisión | Revisado |
| Programa y criterio | PL-07, LC-DAT-01; criterios C-08 y C-09 de PL-06; riesgo R06 y R10 de PL-05; ISO/IEC 27002:2022 controles 8.28 y 8.33; OWASP ASVS 5.0.0; NIST SP 800-218 PW.8; ISO 19011 |
| Sistema y ambiente | LAB-A, Chiqui Market, y LAB-B, VíaPass; cuatro bases locales en modos vulnerable y corregido |
| Elaboración técnica y fecha real de prueba | Elaboración y ejecución técnica asistidas por Codex. Prueba: 7 de diciembre de 2026, 12:34:33 a 12:34:35, America/La_Paz |
| Commit, modo y runtimes | 93a673361d3a254faffdac4c8fd3999271635414; árbol con cambios locales registrados; ambos modos; PHP 8.4.28, Node v24.22.3 y SQLite 3.54.1 |
| Estado de ejecución | Trabajo técnico documentado |

Base documental: programa del equipo y plantilla inicial de papel de trabajo. Las capturas complementan esta misma cédula.

## 2. Objetivo y criterio de aceptación

| Campo | Registro |
|---|---|
| Objetivo y criterio específico | Comprobar que las restricciones y relaciones declaradas se aplican y que los datos inspeccionados corresponden al seed sintético; programa LC-DAT-01 y criterios C-08 y C-09 de PL-06 (homologados con CTRL-DAT-01 y CTRL-DAT-02; ISO/IEC 27002:2022 controles 8.28 y 8.33) |
| Riesgo y control evaluado | Riesgos R06 y R10 de PL-05 (registros huérfanos, duplicados y valores inválidos); controles PK, FK, NOT NULL, UNIQUE, CHECK y comprobaciones de procedencia sintética |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Población, muestra y selección | Censo de cuatro bases, 24 instancias de tabla, 128 columnas y 18 FK; 78 filas iniciales; 43 ensayos dirigidos por base |
| Usuario/rol de prueba | Operador técnico local mediante SQLite; consulta de salud sin sesión de aplicación |
| Caso de prueba | Revisión de restricciones, relaciones y datos sintéticos de ambos esquemas, según el programa LC-DAT-01 |

## 4. Casos y resultados

| Sistema | Tabla | Columnas | Filas por modo |
|---|---|---|---|
| LAB-A | users | 5 | 4 |
| LAB-A | products | 7 | 12 |
| LAB-A | orders | 5 | 2 |
| LAB-A | order_items | 5 | 3 |
| LAB-A | reviews | 5 | 1 |
| LAB-A | audit_events | 5 | 0 |
| LAB-B | users | 6 | 4 |
| LAB-B | vehicles | 5 | 3 |
| LAB-B | tariffs | 3 | 3 |
| LAB-B | crossings | 7 | 2 |
| LAB-B | ledger | 6 | 5 |
| LAB-B | audit_events | 5 | 0 |

Cada base tiene seis tablas y 32 columnas. Chiqui Market declara cinco FK y VíaPass cuatro. Los conteos observados fueron iguales entre modos de cada sistema.

Se esperaba coincidencia con los esquemas fuente, integridad ok, ausencia de excepciones en las consultas seleccionadas y rechazo de operaciones contrarias a las restricciones declaradas. La excepción intencional de event_id se identifica por separado.

| Comprobación | LAB-A V | LAB-A C | LAB-B V | LAB-B C |
|---|---|---|---|---|
| Esquema frente a fuente | Igual | Igual | Igual | Igual |
| Integridad física | ok | ok | ok | ok |
| Excepciones FK / huérfanos | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Ensayos según baseline | 43 / 43 | 43 / 43 | 43 / 43 | 43 / 43 |
| Archivo sin cambios al finalizar | Sí | Sí | Sí | Sí |

V: vulnerable. C: corregido. Los 172 ensayos incluyen 171 rechazos esperados y una aceptación intencional de duplicado en vulnerable. Coincidir con el baseline preparado no significa que ese control sea satisfactorio.

Por base se ensayaron seis PK y 25 columnas NOT NULL no PK. En LAB-A se agregaron una unicidad, cinco FK y seis CHECK; en LAB-B, tres unicidades, cuatro FK, cuatro CHECK y un caso específico de event_id.

Soporte detallado: diccionario, relaciones y matriz de pruebas, EV-DAT-01-009 a 011.

## 5. Procedimiento ejecutado

El examen comprende Chiqui Market, implementado en PHP con PDO_SQLite, y VíaPass, implementado en Node con node:sqlite. Se evaluaron bases sintéticas locales en ambos modos. Se excluyen datos empresariales, producción, servicios cloud, Docker y la demostración estática.

| Componente del programa inicial | Procedimiento aplicado | Evidencia y captura |
|---|---|---|
| Restricciones | Censar tablas, columnas e índices; contrastar esquemas; ensayar PK, NOT NULL, UNIQUE, FK y CHECK declarados en ambos sistemas y modos | EV-DAT-01-004 a 007 y 011; CAP-DAT01-03 a 06 |
| Relaciones | Inventariar las cinco FK de LAB-A y cuatro de LAB-B; verificar su activación, integridad y ausencia de huérfanos en ambas modalidades | EV-DAT-01-004 a 007 y 010; CAP-DAT01-01 y 02 |
| Datos sintéticos | Identificar el seed y verificar correos del dominio previsto, roles admitidos, hashes no vacíos y condiciones seleccionadas de los datos existentes | EV-DAT-01-004 a 009; CAP-DAT01-07 y 08 |

Criterio de evaluación: las estructuras efectivas deben corresponder a los esquemas fuente y sus restricciones declaradas deben responder a los casos seleccionados conforme a C-08 y C-09 de PL-06. Los datos deben conservar la procedencia sintética prevista en el alcance (ISO/IEC 27002:2022 control 8.33). C-08 (CTRL-DAT-01) y C-09 (CTRL-DAT-02) reciben cobertura estructural parcial; la conciliación transaccional y los cargos repetidos se evalúan en LC-DAT-02 y LC-DAT-03.

1. Registrar versión, modo, runtimes y fuentes. Inicializar las cuatro bases mediante los servidores reales en loopback, consultar su salud y detenerlos antes de inspeccionar los archivos.

2. Inspeccionar metadatos, índices y relaciones. Comparar tablas con el esquema fuente; registrar el censo y las excepciones de integridad y datos sintéticos.

3. Ejecutar 43 casos por base dentro de SAVEPOINT y finalizar con ROLLBACK. Conservar SQL, errores, conteos y huellas antes y después.

4. Relacionar los resultados con ocho capturas de los registros originales. Las imágenes no acreditan nuevas ejecuciones; sus fechas y huellas se conservan por separado.

El programa conserva cinco procedimientos DAT independientes. Este papel cubre LC-DAT-01; no sustituye LC-DAT-02 a 05.

## 6. Evidencias y custodia

Anexo E-1. Integridad y relaciones

Los registros de ambos sistemas muestran integrity_check igual a ok y foreign_key_check sin excepciones. Las huellas anterior y posterior coinciden en cada caso. Las bases vulnerables también obtuvieron estos resultados, según sus registros originales.

![CAP-DAT01-01. Chiqui Market corregido. Registro EV-DAT-01-006: integridad ok, sin excepciones FK y huellas iguales.](evidencias/capturas/CAP-DAT01-01.png)

![CAP-DAT01-02. VíaPass corregido. Registro EV-DAT-01-007: integridad ok, sin excepciones FK y huellas iguales.](evidencias/capturas/CAP-DAT01-02.png)

Interpretación: no se observó daño físico ni violación de FK declaradas en los datos inspeccionados. Este resultado no demuestra por sí solo que todas las reglas de negocio estén cubiertas.

### Anexo E-2. Restricciones de datos

![CAP-DAT01-03. Chiqui Market corregido, EV-DAT-01-006. El intento de asignar un producto inexistente se rechazó por FOREIGN KEY.](evidencias/capturas/CAP-DAT01-03.png)

![CAP-DAT01-04. Chiqui Market corregido, EV-DAT-01-006. El intento de registrar existencias negativas se rechazó por CHECK.](evidencias/capturas/CAP-DAT01-04.png)

En ambos casos el resultado observado fue rejected, con error de la restricción correspondiente y rolled_back igual a true. Los originales conservan el SQL completo y los demás casos ejecutados.

### Anexo E-3. Datos sintéticos

Ambos esquemas registraron cero excepciones al comprobar correos del dominio sintético, roles admitidos y hashes no vacíos. Las capturas respaldan el tercer punto del programa.

![CAP-DAT01-07. LAB-A corregido, EV-DAT-01-006: comprobaciones de datos sintéticos.](evidencias/capturas/CAP-DAT01-07.png)

![CAP-DAT01-08. LAB-B corregido, EV-DAT-01-007: comprobaciones de datos sintéticos.](evidencias/capturas/CAP-DAT01-08.png)

### Anexo E-4. Unicidad en vulnerable

Condición observada en VíaPass vulnerable

Un INSERT que reutilizó el event_id de un paso existente fue aceptado. El registro muestra accepted, changes igual a 1 y error nulo. El ensayo se revirtió; no quedó un duplicado permanente.

![CAP-DAT01-05. Registro EV-DAT-01-005. Aceptación del duplicado en el laboratorio vulnerable; ensayo revertido.](evidencias/capturas/CAP-DAT01-05.png)

| Elemento | Evaluación |
|---|---|
| Criterio | PL-06 C-08 (CTRL-DAT-01; ISO/IEC 27002:2022 control 8.28): un evento debe conservar un único registro y cargo; aquí se comprueba la unicidad estructural en base de datos |
| Causa corroborada | La rama vulnerable no incorpora el índice único de event_id; es una decisión intencional del ejercicio |
| Efecto demostrado | Aceptación de un registro SQL duplicado dentro de una transacción de ensayo |
| Riesgo por comprobar | Posibles cargos repetidos. No se cuantificó perjuicio económico ni se ejecutó aquí la repetición HTTP |

Seguimiento: VP-04 y LC-DAT-03. Observación de laboratorio; no hallazgo firmado de producción.

### Anexo E-5. Unicidad en corregido

Respuesta observada en VíaPass corregido

El mismo tipo de inserción duplicada fue rechazado. El registro muestra rejected, changes igual a 0 y el error UNIQUE constraint failed: crossings.event_id. El catálogo contiene el índice unique_crossing_event.

![CAP-DAT01-06. Registro EV-DAT-01-007. Rechazo del duplicado en el modo corregido; ensayo revertido.](evidencias/capturas/CAP-DAT01-06.png)

Conclusión del contraste

El control estructural de unicidad funcionó en el caso seleccionado del modo corregido. La diferencia frente al modo vulnerable está sustentada por registros separados, identificados por modo y huella. No se concluye todavía que toda repetición de una solicitud HTTP produzca un solo cargo.

Recomendación

Mantener la restricción en el entorno corregido y comprobar, en LC-DAT-03, el evento repetido, su registro previo y la conciliación de saldos y movimientos. La rama vulnerable se conserva para el entrenamiento. Este trabajo documental no aplica cambios al código de las aplicaciones.

### Anexo F. Capturas de pantalla completa de reproducción en vivo

Para complementar los recortes de los registros originales, el 7 de diciembre de 2026 (de 14:59 a 15:06, America/La_Paz) se repitió el procedimiento de LC-DAT-01 en un entorno aislado y se capturó la pantalla completa, con la barra de dirección del navegador o la consola y la hora del sistema visibles. Es una ejecución nueva sobre una copia aislada de las bases sintéticas, en loopback: no sustituye ni se atribuye a la evidencia original citada en este papel. Las imágenes no fueron retocadas. La URL o el comando, la hora y la huella de cada captura constan en el registro de capturas del índice de evidencias; el procedimiento se conserva en los scripts del repositorio técnico ketanolab-apps.

![CAP-REAL-DAT01-estructura. VíaPass: 6 tablas y 4 FK declaradas en ambos modos, integrity_check=ok y 0 violaciones; en vulnerable no existe índice único sobre event_id, en corregido existe unique_crossing_event(event_id). Ventana: Terminal; node ../pasos/estructura.mjs; node ../pasos/verificar_copia.mjs. Hora local visible: 15:05 del 7/12/2026. SHA-256 de la imagen: bdc7cc7d593b013046a21ac16b4e35b1cb6d77a2026800a784f1c0bb1cbb8264](evidencias/capturas/CAP-REAL-DAT01-estructura.png)

### Índice de evidencias y capturas

Las ocho capturas corresponden a los registros originales; no fueron retocadas. Cada referencia se vincula con su archivo fuente, fecha y SHA-256 en el registro complementario.

CAP-DAT01-01  Fuente EV-DAT-01-006

Captura UTC: 2026-12-07T16:50:06.8682973Z
SHA-256 PNG: 4e3ea141d8021dd44fd8bae57e26cc748c35baebe07b7a14fe8c66bcd27cd4b9

CAP-DAT01-02  Fuente EV-DAT-01-007

Captura UTC: 2026-12-07T16:50:11.0071856Z
SHA-256 PNG: 20b37f88893270bd262cffec39fc7b54fe101391ecd7221244a2bb7aa7cf2e0a

CAP-DAT01-03  Fuente EV-DAT-01-006

Captura UTC: 2026-12-07T16:50:15.1321394Z
SHA-256 PNG: 64c65fe9ec69508832ac2ba9b1162359aeb8f9ea8924fea9e258850959f20ed7

CAP-DAT01-04  Fuente EV-DAT-01-006

Captura UTC: 2026-12-07T16:50:20.4425942Z
SHA-256 PNG: 77ae81afed5de95ec3c3ef53db98fbfeeb70f37d67eb8474ea126f4c71c2e5cd

CAP-DAT01-05  Fuente EV-DAT-01-005

Captura UTC: 2026-12-07T16:50:24.5138496Z
SHA-256 PNG: a634e09227e6eb8237104547d0e2dd46d3b6f5c54b71c9afceee93dbac79d6a2

CAP-DAT01-06  Fuente EV-DAT-01-007

Captura UTC: 2026-12-07T16:50:28.6545557Z
SHA-256 PNG: 11f589634a2dce5ea384e4e61882c103fd99dab2c8c0a04cdb50d0474c0bcb56

CAP-DAT01-07  Fuente EV-DAT-01-006

Captura UTC: 2026-12-07T17:04:01.4851092Z
SHA-256 PNG: 0d21cd1f07c20e54822fb69ade6af422463c2c4ad4e209f36057fea05e9054fb

CAP-DAT01-08  Fuente EV-DAT-01-007

Captura UTC: 2026-12-07T17:04:05.3766185Z
SHA-256 PNG: bbbd0f3d1d0ffe6cc946b3a69974131a480319526ee5f538886abe8c80d9045a

Trazabilidad de la evidencia original

El lote original contiene once evidencias: versión y fuentes, procedimiento, cuatro registros por ambiente, resumen, diccionario, relaciones y matriz. El registro conserva código, descripción, archivo identificado y SHA-256, según la plantilla inicial.

SHA-256 del manifiesto original:
94f4e458602b4b6566d51ee5fab40b1d435fe017c585f178a84aacd23fe93d87

Los originales quedan bajo custodia local del equipo y fuera de Git. El registro complementario conserva las fechas de prueba y captura, las huellas del JSON y PNG y la ubicación local.

Cierre documental: LC-DAT-01.

### Registro original de evidencias

Se conserva el formato previsto en la plantilla inicial: código, descripción, archivo identificado y SHA-256. Las huellas en dos líneas se leen como una sola secuencia de 64 caracteres.

| Código | Descripción | Archivo identificado | SHA-256 |
|---|---|---|---|
| EV-DAT-01-001 | Versión y runtimes | baseline.json | 0065f90abacf43578a7c05014462bb47 e65d647c42f91bbeb5452dca50d5a607 |
| EV-DAT-01-002 | Fuentes y huellas | fuentes.json | e0ee540cfd6212fad25907fed64f8ee1 3d6a73e59f210e3d606c969b775a208f |
| EV-DAT-01-003 | Procedimiento ejecutado | procedimiento.mjs | 6827e7535c2e3a4e15aec367ba08a662 f363821686be26ca9c5c7d380b01a34e |
| EV-DAT-01-004 | LAB-A vulnerable | LAB-A-vulnerable.json | 1a34579af40f7633e8475219e4331238 6c48712042a9a7274bd80e537571fb35 |
| EV-DAT-01-005 | LAB-B vulnerable | LAB-B-vulnerable.json | 5723eab1f4ee4de9c224cf49295616f9 28f86f00a0e95bdd4ddd6eeff9818497 |
| EV-DAT-01-006 | LAB-A corregido | LAB-A-secure.json | c0f8dca72f5258140e43c7c3b6651651 d5c99df63d1341c3414145c3a4369780 |
| EV-DAT-01-007 | LAB-B corregido | LAB-B-secure.json | 90a2dbe5728fc0bd3e6cac0353c33f6a 47ad9cd48f92850779f83faa3ad6cde1 |
| EV-DAT-01-008 | Resumen de resultados | resumen.json | ae51c88d7900a109019f36c529f29225 0119763589290ffa0b6a9045fa09071d |
| EV-DAT-01-009 | Diccionario de datos | DICCIONARIO_DATOS.csv | d61b1f2d8b1a4c7a610bccc216bf81fd 58bf331d480e99db780cf73d220ea181 |
| EV-DAT-01-010 | Relaciones declaradas | RELACIONES.csv | 85ebe9ae8cd59237cfaa57145e0345c6 3ec723581526b10d4da9cdb42a3245e1 |
| EV-DAT-01-011 | Matriz de ensayos | MATRIZ_PRUEBAS.csv | 0737651d7a5fcabdacd74cb30af28d5f 32846e55cabd8e2b26c8bc208216b98f |

El registro complementario vincula cada captura con su evidencia original y conserva las fechas y huellas de ambos archivos. Los anexos E-1 a E-5 respaldan la misma cédula y no constituyen procedimientos adicionales del programa DAT.

Correspondencia conforme a PL-09: cada soporte EV-DAT-01-001 a EV-DAT-01-011 y cada captura CAP-DAT01-01 a CAP-DAT01-08 y CAP-REAL-DAT01-estructura quedan trazados por código, lote UTC, huella SHA-256 de 64 caracteres y ubicación en el índice de evidencias del dominio DAT, relacionándose funcionalmente con LC-DAT-03 y el hallazgo H-012.

## 7. Análisis y conclusión por objeto

La integridad estructural general resultó satisfactoria para los casos examinados: esquemas coincidentes, FK habilitadas, ausencia de huérfanos y restricciones declaradas aplicadas. La excepción intencional de unicidad en VíaPass vulnerable quedó corroborada y contrastada con el rechazo del modo corregido.

Límites de la conclusión

SQLite utiliza afinidad de tipos y las tablas no son STRICT. No se verificaron exhaustivamente tipos, fechas ni precisión monetaria. Las FK declaradas no incluyen actor_id de las bitácoras, category de vehículos ni reference de movimientos. Las consultas sobre categorías y titularidad verifican datos existentes, no todas las inserciones futuras.

La conciliación de operaciones corresponde a LC-DAT-02; los cargos únicos a LC-DAT-03; las copias y la restauración a LC-DAT-04 y 05. No se extrapolan estos resultados a producción ni a datos reales.

Identificación de la versión evaluada

Commit de referencia: 93a673361d3a254faffdac4c8fd3999271635414. El árbol tenía cambios locales de preparación: selección del PHP portátil y herramientas de verificación e inspección. Los registros identifican sus huellas. Los archivos de negocio de ambas aplicaciones no fueron modificados por estas actividades de documentación.

Durante la preparación inicial se ajustó el comprobador para revertir una transacción exterior completa y se corrigieron etiquetas de la evidencia. Las corridas preparatorias se conservaron separadas. La conclusión de este documento utiliza únicamente el lote final identificado en el registro.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| José Luis Gutiérrez Morales | 08/12/2026 | Revisión documental cruzada del dominio DAT | Homologar códigos de controles con PL-06, justificar valoración de R06 y complementar trazabilidad de evidencias | Observaciones subsanadas en secciones 1, 2, 5 y 6 (criterios C-08 y C-09 de PL-06, normas LP-07 y trazabilidad PL-09 al índice DAT y H-012); visto bueno confirmado | Revisado |

### Validación y aceptación

| Campo | Registro |
|---|---|
| Elaboración técnica asistida | Codex, 7 de diciembre de 2026 |
| Validación del responsable | Jhamil Calixto Mamani Quea, confirmada el 08/12/2026 |
| Aceptación del destinatario | No recibida ni atribuida |

## 9. Registro de esfuerzo

Las fechas y duraciones de las ejecuciones constan en los registros técnicos de esta cédula.
