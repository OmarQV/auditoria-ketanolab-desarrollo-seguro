# LC-GOB-01 — Encargo y límites

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-GOB-01 |
| Autor asignado | Jose Luis Gutierrez Morales |
| Revisor asignado | Jhamil Calixto Mamani Quea |
| Fecha de revisión documental | 07/12/2026, Bolivia (UTC−4); hora exacta no registrada |
| Objeto y sistema | ENT, LAB-A y LAB-B |
| Instalación y modalidad | Inspección documental; entorno ACC referenciado en EV-GOB-01-005 |
| Versión examinada | `93a673361d3a254faffdac4c8fd3999271635414` (referencia pública y manifiesto ACC); estado local de GOB no comprobado |
| Modos | Vulnerable y corregido, según documentación |
| Autorización y alcance | PL-01, PL-11 y EV-GOB-01-002 a 004 (modelos académicos) |
| Programa y criterio | PL-07 LC-GOB-01; PL-06 C-12 |
| Riesgo | R12, nivel medio (9) según PL-05 |
| Estado | En ejecución — revisión documental desarrollada |

## 2. Objetivo y criterio de aceptación

Determinar si el encargo cuenta con límites, objetos, responsables y versión de referencia identificables, y si estos guardan correspondencia con el programa. El control C-12 exige trazabilidad de la versión, autoría, revisión y resultado. Para aceptar la cobertura de GOB-01 se requiere además el respaldo del acuerdo efectivo conforme a la guía de ejecución. La evaluación se fundamenta en PL-01, PL-11, PL-06 y PL-07; no se emite una conclusión de certificación ISO.

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo | Documentos del encargo, 30 procedimientos y los dos laboratorios |
| Muestra | PL-01, PL-05/06/07/11, guía GOB, guía fase 3, README, commit y manifiesto ACC; seis programas completos |
| Selección | Documentación de alcance y supervisión, por incidencia transversal del riesgo R12 |
| Roles y cuentas sintéticas | Identificados documentalmente por aplicación; sin credenciales ni sesión propia de prueba |
| Estado inicial y recuperación | Mecanismos descritos; no se verificó el punto efectivo de datos de GOB/DAT |
| Exclusiones | Producción, pruebas activas en demos públicas, pagos reales y datos de clientes |
| Equivalencia entre modos | Separación prevista en documentación; no comprobada mediante ejecución GOB |
| Limitaciones | Sin acuerdo efectivo recibido; no se accedió a PL-10 ni a clon local; no hay revisión independiente registrada |

## 4. Casos y resultados

| Caso | Objeto / modo | Muestra | Acción | Resultado esperado | Resultado observado | Evidencia | Evaluación |
|---|---|---|---|---|---|---|---|
| ENT-01 | ENT | PL-01, PL-11 | Inspección del alcance y aprobación | Objetos y acuerdo efectivos | Objetos definidos; firma y fecha no registradas en las versiones consultadas | EV-GOB-01-001 a 004 | Diferencia documental; acuerdo efectivo no evaluado |
| ENT-02 | ENT | PL-05/06/07 y guía | Contraste de criterio, riesgo y responsables | Correspondencia trazable | R12 y C-12 relacionados con GOB; responsables identificados | EV-GOB-01-001, 007 | Conforme en la muestra documental |
| A-01-V/C | LAB-A / ambos modos | Commit, README y baseline ACC | Comparar referencia y diseño del entorno | Versión y límites identificados | Coincidencia de versión declarada; sin prueba local propia | EV-GOB-01-005, 006 | Conforme en identificación documental; funcionamiento no evaluado |
| B-01-V/C | LAB-B / ambos modos | Commit, README y baseline ACC | Comparar referencia y diseño del entorno | Versión y límites identificados | Coincidencia de versión declarada; sin prueba local propia | EV-GOB-01-005, 006 | Conforme en identificación documental; funcionamiento no evaluado |
| GOB-01-ALC | ENT/LAB | 30 procedimientos | Conciliar PL-01 con PL-07 | Cobertura dentro del alcance | Los seis programas guardan correspondencia temática con los objetos y restricciones | EV-GOB-01-007 | Conforme en diseño documental |

## 5. Procedimiento realmente ejecutado

| Paso | Caso | Acción y herramienta | Fecha | Evidencia |
|---|---|---|---|---|
| 1 | ENT-01 | Consulta web de PL-01 y PL-11; revisión de los campos de aceptación | 07/12/2026 | EV-GOB-01-001 |
| 2 | ENT-02 | Consulta web de PL-05/06/07 y guías; contraste de criterio y asignación | 07/12/2026 | EV-GOB-01-001, 007 |
| 3 | ENT-01 | Elaboración de modelos administrativos según cronología del caso | 07/12/2026 | EV-GOB-01-002 a 004 |
| 4 | A/B | Consulta de página de commit y manifiesto ACC; comparación de identificadores | 07/12/2026 | EV-GOB-01-005 |
| 5 | A/B | Inspección de documentación técnica de ambos modos y sus condiciones | 07/12/2026 | EV-GOB-01-006 |
| 6 | GOB-01-ALC | Comparación de los seis programas con las condiciones de PL-01 | 07/12/2026 | EV-GOB-01-007 |
| 7 | Todos | Generación del índice y cálculo SHA-256 de los soportes entregados | 07/12/2026 | evidencias/INDICE.md |

No se realizaron pruebas activas, instalación local ni comprobación de restauración. Los documentos administrativos se elaboraron en esta fecha con fechas del escenario 16, 18 y 27 de noviembre. No se les atribuye recepción o firma efectiva.

## 6. Evidencias y custodia

Los siete soportes se encuentran en [evidencias/INDICE.md](evidencias/INDICE.md), que registra caso, fuente, fecha, versión, huella y naturaleza. Las referencias EV-GOB-01-005 y 006 son registros derivados; EV-ACC-01-001 conserva su identidad y custodia en ACC. No se incorporan datos privados ni credenciales.

| Código | Localizador | Clasificación |
|---|---|---|
| EV-GOB-01-001 | [EV-GOB-01-001_Matriz_documental.md](evidencias/EV-GOB-01-001_Matriz_documental.md) | Derivado |
| EV-GOB-01-002 | [EV-GOB-01-002_Carta_autorizacion.md](evidencias/EV-GOB-01-002_Carta_autorizacion.md) | Modelo académico |
| EV-GOB-01-003 | [EV-GOB-01-003_Acta_alcance.md](evidencias/EV-GOB-01-003_Acta_alcance.md) | Modelo académico |
| EV-GOB-01-004 | [EV-GOB-01-004_Acta_planificacion.md](evidencias/EV-GOB-01-004_Acta_planificacion.md) | Modelo académico |
| EV-GOB-01-005 | [EV-GOB-01-005_Baseline.txt](evidencias/EV-GOB-01-005_Baseline.txt) | Derivado |
| EV-GOB-01-006 | [EV-GOB-01-006_Laboratorio.md](evidencias/EV-GOB-01-006_Laboratorio.md) | Derivado |
| EV-GOB-01-007 | [EV-GOB-01-007_Matriz_concordancia.md](evidencias/EV-GOB-01-007_Matriz_concordancia.md) | Derivado |

## 7. Análisis y conclusión por objeto

| Sistema | Criterio | Conclusión | Fundamento y límite |
|---|---|---|---|
| ENT | Alcance y responsables | Conforme en la cobertura documental examinada | PL-01/07 y EV-GOB-01-001/007 |
| ENT | Autorización y aprobación | No evaluado por limitación; diferencia documental constatada | No se obtuvo acuerdo efectivo; las actas son modelos, no evidencia de aceptación |
| LAB-A | Identificación y límites | Conforme en diseño documental; operación no evaluada | EV-GOB-01-005/006, sin instalación GOB propia |
| LAB-B | Identificación y límites | Conforme en diseño documental; operación no evaluada | EV-GOB-01-005/006, sin instalación GOB propia |

**Conclusión global:** el alcance y la versión de referencia guardan consistencia con el programa de auditoría. La ausencia de soporte efectivo de autorización y aprobación limita una conclusión integral de cumplimiento. Se debe contrastar la diferencia con la coordinación antes de proponer hallazgo y registrar el soporte técnico efectivo de preparación. No se asigna correlativo H ni RT sin el proceso de validación del equipo.

## 8. Revisión y resolución

| Revisor asignado | Alcance de revisión | Registro |
|---|---|---|
| Jhamil Calixto Mamani Quea | Inspección de la cédula, fuentes, soportes y conclusiones | Sin revisión independiente registrada |

## 9. Registro de esfuerzo

| Integrante | Fecha | Actividad | Horas efectivas | Producto |
|---|---|---|---|---|
| Jose Luis Gutierrez Morales (responsable asignado) | 07/12/2026 | Paquete de revisión documental preparado con asistencia de IA | No medidas; registrar dedicación real del auditor | LC-GOB-01 y EV-GOB-01-001 a 007 |

**Marcas empleadas en los soportes:** V (verificación documental) y D (diferencia documentada).

## Fuentes principales
- [PL-01](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-01_ENCARGO_Y_ALCANCE.md)
- [PL-05](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-05_RIESGOS.md)
- [PL-06](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-06_CONTROL_INTERNO.md)
- [PL-07](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md)
- [PL-11](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-11_REVISION_DEL_PLAN.md)
- [Guía fase 3](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md)
- [Guía GOB](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/02_EQUIPO/06_JOSE_LUIS_GUTIERREZ_MORALES.md)
- [Commit](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/commit/93a673361d3a254faffdac4c8fd3999271635414)
- [EV-ACC-01-001](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/evidencias/EV-ACC-01-001_baseline.json)
