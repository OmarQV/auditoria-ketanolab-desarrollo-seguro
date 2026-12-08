# COD — Entrega a revisión

## 1. Objeto de la entrega

Este documento acompaña la entrega de las cédulas del programa de código y aplicación al revisor asignado. Resume el alcance, las conclusiones y los pendientes. No sustituye la revisión, no acredita aceptación y no emite códigos definitivos de hallazgo ni de nueva prueba.

| Campo | Registro |
|---|---|
| Preparado por | José Luis Quispe Vargas |
| Dirigido a | Amílcar Quispe Santos, revisor asignado |
| Fecha de entrega | 07/12/2026 |
| Versión examinada | ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414 |
| Objeto | LAB-A Chiqui Market y LAB-B VíaPass, modos vulnerable y corregido |
| Datos | Sintéticos, en laboratorio local; no corresponden a producción |
| Estado | Revisado por Amílcar Quispe Santos (07/12/2026); correlativos H-001, H-008 a H-011 y RT-001, RT-008 a RT-011 integrados en LR-03, LR-05, LR-06 y LR-07 |

## 2. Papeles incluidos

| Papel | Título | Estado | Cobertura | Conclusión | Evidencias |
|---|---|---|---|---|---|
| LC-COD-01 | Entradas y persistencia | Revisado | 12 casos: 6 entradas × 2 modos en LAB-A y LAB-B | LAB-A vulnerable: deficiencia comprobada (consulta concatenada, H-001). LAB-A corregido y LAB-B en ambos modos: conforme en la muestra | EV-001 a EV-020 |
| LC-COD-02 | Representación de reseñas | Revisado | LAB-A: 3 reseñas × 2 modos y lectura del DOM | LAB-A vulnerable: deficiencia comprobada (XSS almacenado, H-008). LAB-A corregido: conforme en la muestra | EV-021 a EV-030 |
| LC-COD-03 | Precios y tarifas | Revisado | LAB-A producto 4 y LAB-B vehículo 201; operación legítima y alterada × 2 modos | LAB-A vulnerable y LAB-B vulnerable: deficiencia comprobada (importe fijado por el cliente, H-009). Modo corregido: conforme en la muestra | EV-031 a EV-041 |
| LC-COD-04 | CSV y errores | Revisado | CSV solo LAB-B; 3 errores × 2 sistemas × 2 modos | LAB-B vulnerable: deficiencia (CSV sin neutralizar, H-010). LAB-A vulnerable y LAB-B vulnerable: deficiencia (mensaje interno, H-011). Modo corregido: conforme en la muestra | EV-042 a EV-061 |
| LC-COD-05 | Correcciones y manual | Revisado | Diferencias D1–D6 de LC-COD-01 a LC-COD-04; nueva prueba en V y C | Modo corregido: D1–D6 corregidas en la cobertura (RT-001 y RT-008 a RT-011). Manual: reglas R-13, R-14, R-15, R-18, R-51 y R-52 integradas en LR-05 | EV-062 a EV-064 |

## 3. Hallazgos propuestos

Los códigos son provisionales. El correlativo compartido lo asigna el coordinador después de la revisión.

| Referencia provisional | Hallazgo | Papel de origen | Riesgo | Estado |
|---|---|---|---|---|
| H-COD-01 (consolidado en H-001) | Inyección SQL en la búsqueda de catálogo | LC-COD-01 | R01: probabilidad 4, impacto 4, alto | Validado (H-001) |
| H-COD-02 (H-008) | Ejecución de código en reseñas almacenadas | LC-COD-02 | R05: probabilidad 3, impacto 4, alto | Validado (H-008) |
| H-COD-03 (H-009) | Importe de la operación fijado por el cliente | LC-COD-03 | R04: probabilidad 4, impacto 3, alto | Validado (H-009) |
| H-COD-04 (H-010) | Fórmula inyectada en la exportación CSV | LC-COD-04 | R09: probabilidad 3, impacto 2, medio | Validado (H-010) |
| H-COD-05 (H-011) | Exposición de mensajes internos de error | LC-COD-04 | R08: probabilidad 3, impacto 3, medio | Validado (H-011) |
| H-COD-06 (Observación) | Validación de unicidad ausente | LC-COD-04 | No valorado; observación de control interno en R-13 y PA-011 | Validado como observación |

## 4. Nuevas pruebas

| Diferencia | Defecto en modo vulnerable | Corrección observada | Resultado de la nueva prueba | Referencia provisional |
|---|---|---|---|---|
| D1 | Consulta SQL concatenada | Consulta parametrizada | La entrada de contraste pasó de 12 filas a 0 | RT-COD-01 |
| D2 | Reseña insertada como HTML | Salida como texto seguro | La reseña se muestra como texto; no ejecuta código | RT-COD-02 |
| D3 | Precio tomado de la petición | Precio tomado del producto | El total pasó de 1 a 2800 | RT-COD-03 |
| D4 | Tarifa tomada de la petición | Tarifa tomada de la categoría | El cargo pasó de 1 a 800 | RT-COD-04 |
| D5 | CSV sin neutralizar | Comilla simple ante prefijo de fórmula | La celda pasó de `"=1+1 RT"` a `"'=1+1 RT"` | RT-COD-05 |
| D6 | Mensaje interno de error | Mensaje genérico | El duplicado pasó de mensaje SQLite a mensaje genérico | RT-COD-06 |

## 5. Pendientes que dependen de terceros

| Pendiente | Responsable | Estado |
|---|---|---|
| Asignar los correlativos definitivos H y RT | Omar Quispe Vargas | Hecho (H-001, H-008 a H-011; RT-001, RT-008 a RT-011) |
| Revisar las cinco cédulas y registrar la revisión | Amílcar Quispe Santos | Hecho (07/12/2026) |
| Entregar las cédulas del dominio SUM para su revisión | Amílcar Quispe Santos | Hecho (07/12/2026) |
| Revisar el dominio SUM (LC-SUM-01 a LC-SUM-05) | José Luis Quispe Vargas | Hecho (07/12/2026) |
| Integrar los aportes de todos los dominios al manual | José Luis Quispe Vargas | Hecho en LR-05 (08/12/2026) |
| Registrar las horas efectivas de los cinco papeles | José Luis Quispe Vargas | Pendiente; presupuesto de 36 horas |
| Unificar los nombres de Word y PDF con las cédulas LC-COD-01 a LC-COD-05 | José Luis Quispe Vargas | Hecho |

## 6. Lista de verificación del revisor

| N.º | Comprobación | Marca |
|---|---|---|
| 1 | Cada cédula identifica objeto, modo, versión, muestra y límite | |
| 2 | Los códigos de evidencia citados existen en el índice y coinciden con los archivos | |
| 3 | Se reproduce al menos el caso determinante de cada cédula | |
| 4 | La conclusión separa LAB-A, LAB-B, modo vulnerable y modo corregido | |
| 5 | Cada hallazgo propuesto tiene condición, criterio, causa, efecto y evidencia | |
| 6 | La nueva prueba usa datos equivalentes y conserva una operación legítima | |
| 7 | La observación, la respuesta y el resultado quedan en la sección 8 de la cédula | |
| 8 | No se marca «Revisado» sin la comprobación efectiva | |

## 7. Registro de la entrega y la revisión

| Interlocutor o revisor real | Fecha real | Observación o revisión | Respuesta del auditor y soporte | Resultado |
|---|---|---|---|---|
| Amílcar Quispe Santos | 07/12/2026 | Revisión cruzada de LC-COD-01 a LC-COD-05 y verificación de evidencias EV-001 a EV-064 | Hallazgos consolidados en H-001 y H-008 a H-011; reglas integradas en LR-05 | Revisado |

La entrega no acredita por sí sola la revisión ni la aceptación de la entidad. El registro se completa con la fecha real, el alcance comprobado y el resultado de cada observación.
