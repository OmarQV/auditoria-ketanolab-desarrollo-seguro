# LC-GOB-02 — Riesgos y cobertura

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-GOB-02 |
| Autor | José Luis Gutiérrez Morales |
| Revisor asignado | Jhamil Calixto Mamani Quea |
| Fecha de revisión documental | 07/12/2026; Bolivia UTC−4; hora exacta no registrada |
| Objeto y sistema | ENT / LAB-A / LAB-B |
| Modalidad | Inspección documental de planificación, registro e índices |
| Versión examinada | `93a673361d3a254faffdac4c8fd3999271635414` como referencia técnica declarada; documentación de main y rama DAT; hash del corte documental no obtenido |
| Modos | Vulnerable y corregido según soportes de origen; no ejecutados por GOB-02 |
| Autorización y alcance | PL-01 / LC-GOB-01; soporte efectivo del acuerdo no acreditado |
| Programa y criterio | PL-07 LC-GOB-02; PL-06 C-12; ISO 19011 cl. 6.3 y 6.4; ISO/IEC 27001:2022 cl. 6.1.2-6.1.3; ISO/IEC 27002:2022; ISO/IEC 27005:2022; ISO 31000:2018; OWASP ASVS 5.0.0; NIST SP 800-218; COBIT 2019 APO12 |
| Riesgo de planificación | R12 (9, medio); universo R01–R12 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

Comprobar que la respuesta de auditoría vincule riesgos con criterios, procedimientos, responsables y soportes localizables, y que la selección responda a los riesgos del alcance. La aceptación documental requiere que cada riesgo cuente con al menos una relación de planificación coherente y que la evidencia de ejecución se distinga de la mera asignación. Para cerrar el procedimiento debe comprobarse la suficiencia de los soportes y resolver las brechas de cobertura, sin dar por realizada una revisión independiente inexistente. Fuente: PL-05, PL-06 C-12, PL-07 y guía individual GOB. El criterio operacional se aplica al expediente académico, no constituye una certificación ISO.

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo | 12 riesgos, 12 controles, 30 procedimientos, seis dominios |
| Selección | Censo de planificación; revisión de los resultados registrados para ACC/COD y PR DAT; documentación GOB local separada |
| Roles y cuentas | No aplica a ejecución propia; selección de cuentas y roles referenciada en cédulas de origen |
| Estado inicial y recuperación | No se alteran datos ni laboratorios; se examina información publicada |
| Exclusiones y límites | Sin pruebas activas, sin descarga de originales, sin recálculo de huellas externas, sin revisión independiente de DAT en el corte del examen |
| Equivalencia de modos | Según referencias de terceros; no verificada independientemente |
| Justificación | EV-GOB-02-004 |

## 4. Casos y resultados

| Caso | Objeto / modo | Muestra | Acción | Esperado | Observado | EV | Evaluación |
|---|---|---|---|---|---|---|---|
| GOB-02-P | ENT/LAB documental | R01–R12 / C-01 a C-12 | Cruzar PL-05/06/07 | Todos los riesgos vinculados | 12/12 riesgos y 12/12 controles vinculados; 30 procedimientos identificados | EV-GOB-02-001 | Conforme en la planificación |
| GOB-02-E | LAB; modos documentados | 30 filas de programa | Comparar registros e índices | Ejecución y revisión diferenciadas | Main: 5 revisados, 4 en revisión, 1 en ejecución, 20 por iniciar; PR DAT: 5 adicionales con resultados declarados | EV-GOB-02-002 | Cobertura parcial |
| GOB-02-D | ENT/LAB | Relaciones duplicadas y brechas | Contrastar criterios y resultados | No duplicar causas; explicitar faltas de soporte | R11 sin resultado directo; R08/R12 parciales; límites DAT y discrepancia de ramas documentados | EV-GOB-02-003 | Diferencias documentadas |
| GOB-02-M | ENT/LAB | Selección por dominio | Examinar pertinencia de muestra | Justificación según riesgo | Censo de planificación; selección dirigida reportada ACC/COD/DAT; sin certificar suficiencia de originales | EV-GOB-02-004 | Parcial por limitación |
| GOB-02-F | ENT/LAB | Fuentes F01–F13 | Registrar localizadores | Soportes identificables | Fuentes y corte registrados; ramas mutables y originales no inspeccionados | EV-GOB-02-005 | Conforme en localización documental; integridad no evaluada |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción reproducible | Fecha | Evidencia |
|---|---|---|---|---|
| 1 | GOB-02-P | Consultar PL-05, PL-06 y PL-07; asociar códigos por materia, objeto y criterio; calcular P×I sin cambiar valoración | 07/12/2026 | EV-GOB-02-001; F01–F03 |
| 2 | GOB-02-E | Leer las 30 filas de main; incorporar DAT solo como entrega externa al corte; contar estados sin duplicar | 07/12/2026 | EV-GOB-02-002; F05/F08/F11 |
| 3 | GOB-02-D | Comparar hallazgos y referencias de ACC/COD con las observaciones y criterios de DAT | 07/12/2026 | EV-GOB-02-003; F05/F09/F10 |
| 4 | GOB-02-M | Contrastar muestras reportadas con objetos y riesgos previstos; identificar límites | 07/12/2026 | EV-GOB-02-004; F03/F05/F09 |
| 5 | GOB-02-F | Registrar fuentes y calcular SHA-256 de los cinco archivos derivados mediante Python hashlib.sha256 | 07/12/2026 | EV-GOB-02-005 e índice GOB |

No se ejecutaron pruebas HTTP, SQL, restauraciones, verificadores de DAT ni revisión cruzada independiente durante este procedimiento. Las acciones de coordinación se consignan como propuestas, no como comunicaciones enviadas.

## 6. Evidencias y custodia

| Código EV | Caso | Archivo | Origen | SHA-256 | Custodia |
|---|---|---|---|---|---|
| EV-GOB-02-001 | GOB-02-P | Matriz riesgo, control y programa | Derivado de revisión documental, 07/12/2026 | `47700a2827a38395ef168209d8751628548efc6632d2c0a57875c4c9a15c5fa8` | Carpeta GOB; entrega al responsable |
| EV-GOB-02-002 | GOB-02-E | Cobertura de los 30 procedimientos al corte | Derivado de revisión documental, 07/12/2026 | `3951e66faeae83bd70d31e0ca7998c1c670dab662de85267aac63e5dae7b283e` | Carpeta GOB; entrega al responsable |
| EV-GOB-02-003 | GOB-02-D | Brechas y referencias cruzadas entre dominios | Derivado de revisión documental, 07/12/2026 | `d9fd5c1b87804497a14816f58db5ee974e17a67d9ab634669c32d9c4f9a22d7b` | Carpeta GOB; entrega al responsable |
| EV-GOB-02-004 | GOB-02-M | Justificación de muestra por dominio | Derivado de revisión documental, 07/12/2026 | `56ebcf320d5362b1b4834ccfdb23dc4e3b3f47b8e5b1460e480bfac22f0733dc` | Carpeta GOB; entrega al responsable |
| EV-GOB-02-005 | GOB-02-F | Fuentes documentales y corte examinado | Derivado de revisión documental, 07/12/2026 | `909756d568f37dcc9a8f4260df3a1f8e358715adfb0948d3903c4bff4c0d8eab` | Carpeta GOB; entrega al responsable |

Los índices originales ACC/COD/DAT conservan sus propias referencias. Las huellas de este cuadro identifican exclusivamente los archivos entregados; no acreditan integridad de los originales externos.

## 7. Análisis y conclusión por objeto

| Objeto | Criterio | Conclusión | Fundamento y límite |
|---|---|---|---|
| ENT | C-12 | Conforme en planificación; ejecución no concluida | Los doce riesgos y controles se relacionan con programas; autorización efectiva y supervisión conservan las limitaciones de GOB-01. |
| LAB-A V/C | C-12 | Cobertura parcial documentada | ACC/COD reportan resultados; DAT entrega soporte sin revisión; SUM/INF no acreditados al corte. |
| LAB-B V/C | C-12 | Cobertura parcial documentada | ACC/COD reportan resultados; DAT-03/04/05 declaran ensayos locales; concurrencia y metas de recuperación no evaluadas. |
| Demo estática | C-12, referencia INF-05 | No evaluado por limitación | Existe procedimiento previsto, sin resultado de ejecución localizado. |

**Conclusión global.** La respuesta de auditoría prevista alcanza los doce riesgos y doce controles. Se identifican 30 procedimientos: diez con resultados en main y cinco adicionales reportados en el PR DAT. Solo cinco figuran revisados en main. La cobertura efectiva no puede calificarse como completa; se documentan las diferencias y acciones propuestas en EV-GOB-02-003. No se modifica la valoración de riesgo residual ni se formula un nuevo hallazgo institucional a partir de estados de avance. H-001 a H-007 se mantienen como referencias del registro de coordinación; DAT-H01 y DAT-RT01 son propuestas sin correlativo oficial confirmado.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Jhamil Calixto Mamani Quea | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha | Actividad | Horas efectivas | Producto |
|---|---|---|---|---|
| Jose Luis Gutierrez Morales | 07/12/2026 | Elaboración documental y contraste de fuentes | Sin registro de tiempo aportado | LC-GOB-02; EV-GOB-02-001 a 005 |


Marcas de auditoría: V — relación documental verificada; D — diferencias de cobertura consignadas; R — reservado a revisión efectivamente realizada. La elaboración del expediente no acredita una aprobación.
