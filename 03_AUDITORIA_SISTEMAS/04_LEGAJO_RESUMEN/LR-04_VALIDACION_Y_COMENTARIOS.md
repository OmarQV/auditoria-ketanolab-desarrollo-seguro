# LR-04 — Validación de hechos y comentarios de la empresa

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LR-04 |
| Responsable | Omar Quispe Vargas (coordinador) |
| Revisor asignado | José Luis Gutiérrez Morales |
| Fecha de corte y revisión | Ejecución al 07/12/2026; revisión confirmada el 08/12/2026 |
| Objeto | Consolidación de la revisión técnica de las 30 cédulas, validación interna de hechos y registro de comentarios del destinatario |
| Estado de revisión | Revisado; sin comentarios ni aceptación recibidos del destinatario |

## 2. Revisión cruzada de los treinta papeles de trabajo

| Programa | Cédulas | Responsable | Revisor asignado | Resultado de revisión |
|---|---|---|---|---|
| ACC | LC-ACC-01 a LC-ACC-05 | Omar Quispe Vargas | Alex David Tola Julian | Revisado sin observaciones |
| COD | LC-COD-01 a LC-COD-05 | José Luis Quispe Vargas | Amílcar Quispe Santos | Revisado |
| SUM | LC-SUM-01 a LC-SUM-05 | Amílcar Quispe Santos | José Luis Quispe Vargas | Revisado |
| DAT | LC-DAT-01 a LC-DAT-05 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Revisado (observaciones subsanadas el 08/12/2026) |
| INF | LC-INF-01 a LC-INF-05 | Alex David Tola Julian | Omar Quispe Vargas | Revisado; H-013 a H-015 validados (08/12/2026) |
| GOB | LC-GOB-01 a LC-GOB-05 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Revisado |

Los treinta procedimientos cuentan con supervisión cruzada por un integrante distinto del autor. Las conclusiones respetan los límites de cada muestra y mantienen separadas las observaciones de empresa (ENT) de las pruebas sobre los laboratorios sintéticos (LAB-A y LAB-B).

## 3. Observaciones de revisión interna y resolución

| Origen y revisor | Fecha real | Observación formulada | Resolución adoptada en el expediente |
|---|---|---|---|
| Revisión cruzada DAT (José Luis Gutiérrez Morales y Omar Quispe Vargas) | 08/12/2026 | Homologar códigos de criterio con PL-06, fundamentar la valoración de R06 y completar referencias cruzadas de evidencias | Observaciones subsanadas en LC-DAT-01 a LC-DAT-05 (criterios C-05/C-08/C-09, normas LP-07, valoración R06 4 × 3 = 12 Alto en H-012 y cruce PL-09); visto bueno confirmado y cédulas pasadas a «Revisado» |
| Revisión y validación INF (Omar Quispe Vargas) | 08/12/2026 | Formalizar correlativos y validar exposición de `/api/debug`, ausencia de cabeceras de seguridad y cabecera `X-Powered-By` | Se validaron los hallazgos H-013 (Alto), H-014 (Medio) y H-015 (Bajo) en LR-03, con sus acciones PA-013 a PA-015 en LR-06 y pruebas RT-013 a RT-015 en LR-07 |
| Salvaguarda de independencia INF y GOB | 07/12/2026 | Evitar que el titular del repositorio ketanolab-apps concentre la autoría del hallazgo, la corrección y la nueva prueba | En LR-06 y LR-07 se separaron explícitamente el responsable propuesto de la corrección y el verificador independiente de cada prueba RT-001 a RT-016 |
| Conciliación de duplicidades COD, DAT y GOB (LC-GOB-05) | 07/12/2026 | Evitar doble conteo entre búsqueda SQL (COD-01) y login (ACC-01), entre CSRF (ACC-04) y cabeceras (INF-03), y entre precios (COD-03 y DAT-02) | Causas consolidadas en H-001, H-005/H-014 y H-009 dentro de LR-03 conservando todas las cédulas de origen |

## 4. Balance de hechos validados internamente

| Categoría verificada | Resultado al corte |
|---|---|
| Hallazgos validados con revisión interna cerrada | 15 hallazgos: H-001 a H-007 (ACC), H-008 a H-011 (COD), H-012 (DAT) y H-013 a H-015 (INF) |
| Observaciones técnicas trasladadas a mejora | 2 observaciones: validación de unicidad previa (LC-COD-04) y actualización PHP por CVE-2026-126714 (LC-SUM-03) |
| Controles conformes corroborados | Rotación y cierre de sesión, listas propias, integridad y copias/restauración SQLite, aislamiento local 127.0.0.1 y demo estática sin backend |

## 5. Registro de comentarios de la empresa destinataria

Al corte del 07/12/2026 no se celebró aún la sesión de presentación final ni se recibieron comentarios, conformidades u objeciones de Ketanolab S.R.L. (interlocutor: Roger Dante Prado Lafuente). Conforme a LC-GOB-05, se preparó la estructura de comunicación y entrega en LR-08 para registrar las respuestas institucionales cuando se produzca el acto formal:

| Instancia | Interlocutor | Estado | Efecto sobre el cierre |
|---|---|---|---|
| Validación del alcance técnico sobre laboratorios | Ketanolab S.R.L. — Roger Dante Prado Lafuente | Sin constancia firmada recibida | LR-01 circunscribe los hallazgos exclusivamente al baseline 93a6733 de laboratorio |
| Comentarios a hallazgos H-001 a H-015 y carta LR-02 | Ketanolab S.R.L. — Roger Dante Prado Lafuente | Espacio reservado para recepción en acto de entrega (LR-08) | Ningún hallazgo ni recomendación se reporta como aceptado por la entidad |
| Acuerdo de responsables y fechas de LR-06 | Ketanolab S.R.L. y equipo técnico | Propuesta técnica formulada; acuerdo pendiente | Las fechas y asignaciones de LR-06 operan como metas propuestas de seguimiento |

## 6. Referencias

- Marco metodológico y técnico (LP-07): ISO 19011 (cláusulas 6.4.7, 6.4.8 y 6.4.9 sobre verificación, revisión de hallazgos y conclusiones), ISO/IEC 27001:2022, ISO/IEC 27002:2022, OWASP ASVS 5.0.0 y NIST SP 800-218 (SSDF PW.7 y PW.8).
- Legajo corriente: registro general de ejecución de los 30 procedimientos, fichas H-001 a H-015 y cédula LC-GOB-05 (soportes EV-GOB-05-001 a EV-GOB-05-005).
- Legajo de resumen: LR-01 (informe), LR-02 (carta de gerencia), LR-03 (matriz de hallazgos), LR-06 (plan de acción) y LR-08 (acta de entrega).
