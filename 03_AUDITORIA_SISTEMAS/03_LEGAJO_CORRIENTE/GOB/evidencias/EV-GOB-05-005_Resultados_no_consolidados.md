# EV-GOB-05-005 — Resultados adicionales y prevención de duplicidades

**Ketanolab S.R.L. | Dominio GOB | Corte documental: 07/12/2026 (La Paz, UTC−4)**

Se revisaron el registro de ejecución, LC-COD-05 y el PR documental DAT #1. Se conservan por separado los hallazgos validados y los resultados aún sujetos a revisión/correlación. No se inventan correlativos H ni RT.

| Fuente | Resultado reportado | Tratamiento de consolidación | Regla de referencia o propuesta |
|---|---|---|---|
| COD D1 | SQL en búsqueda | Relacionar con H-001, sin duplicar causa | R-14 |
| COD D2 | Representación insegura de reseñas | Remitir a Omar para correlativo y revisión | R-15, ampliar tratamiento de DOM |
| COD D3/D4 | Precios y tarifas controlados por cliente | Consolidar entre A/B y contrastar DAT-02 CM-04 | Proponer regla de cálculo en servidor; guía 8.5 |
| COD D5 | Neutralización insuficiente en CSV | Correlativo por asignar; revisar límite de carácter nulo | Nueva regla específica de exportación |
| COD D6 | Exposición de mensajes internos | Coordinar con INF para evitar duplicidad; distinguir error 500 residual | R-18 y ampliación R-13 |
| DAT-03 / DAT-H01 | Cargo repetido en VP-04, modo vulnerable | Propuesta en PR abierto; revisar y solicitar correlativo a Omar | R-34; proponer idempotencia de operaciones |
| DAT-RT01 | Contraste corregido de VP-04 reportado | No cerrar; falta revisar y considerar concurrencia no probada | R-34 |
| DAT-04/05 | Copias y restauración reportadas | Vincular R10 y comprobar objetivos de recuperación antes de concluir eficacia | R-44, R-45 |
| SUM e INF | Sin resultados en registro main consultado | Incorporar al recibir cédulas y revisión | Según hallazgo validado |

LC-COD-05 reporta seis diferencias y nuevas pruebas con datos comparables, con observaciones residuales. Su estado es parcial. El PR DAT registra cinco cédulas y ausencia de revisión independiente; no se sustituye la revisión cruzada de GOB.

Fuentes: [LC-COD-05](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/COD/LC-COD-05.md), [PR DAT #1](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/pull/1), [control](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md).
