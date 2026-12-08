# EV-GOB-05-001 — Matriz de hallazgos validados

**Ketanolab S.R.L. | Dominio GOB | Corte documental: 07/12/2026 (La Paz, UTC−4)**

Muestra censal de los siete hallazgos H-001 a H-007 del registro de ejecución publicado en main. Cada ficha indica validación por Alex David Tola Julián el 07/12/2026. El estado corresponde a la revisión técnica registrada, no a aceptación institucional. Todas refieren al modo vulnerable y al baseline `93a673361d3a254faffdac4c8fd3999271635414`.

| Hallazgo | Objeto/caso | Cédula(s) de origen | Riesgo/control | Valoración | Evidencias de origen (prefijo EV-) | Acción | Responsable indicado | RT referida | Fuente |
|---|---|---|---|---|---|---|---|---|---|
| H-001 | LAB-A; CM-01 | LC-ACC-01; COD-01 relacionada | R01; C-01 | 16 – Alto | ACC-01-003, 005, 007, 008 | PA-001 | Alex David Tola Julián | RT-001 | [Ficha](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-001.md) |
| H-002 | LAB-A/B; CM-02 / VP-01 | LC-ACC-02 | R02; C-02 | 16 – Alto | ACC-02-001 a 006 | PA-002 | Alex David Tola Julián | RT-002 | [Ficha](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-002.md) |
| H-003 | LAB-B; VP-02 | LC-ACC-03 | R03; C-03 | 15 – Alto | ACC-03-002, 005, 006 | PA-003 | Alex David Tola Julián | RT-003 | [Ficha](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-003.md) |
| H-004 | LAB-B; VP-05 | LC-ACC-03 | R03; C-03 | 15 – Alto | ACC-03-002, 005, 006 | PA-004 | Alex David Tola Julián | RT-004 | [Ficha](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-004.md) |
| H-005 | LAB-A/B; A-CSRF-V / B-CSRF-V | LC-ACC-04 | R07; C-04 | 9 – Medio | ACC-04-002, 004, 006 | PA-005 | Alex David Tola Julián | RT-005 | [Ficha](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-005.md) |
| H-006 | LAB-A; CM-05 / A-GET-V | LC-ACC-04 | R07; C-04 | 9 – Medio | ACC-04-002, 006 | PA-006 | Alex David Tola Julián | RT-006 | [Ficha](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-006.md) |
| H-007 | LAB-A; CM-07 | LC-ACC-05 | R08; C-02, C-10 | 9 – Medio | ACC-05-002, 006 | PA-007 | Alex David Tola Julián | RT-007 | [Ficha](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-007.md) |

Los sufijos abreviados de evidencias conservan el prefijo de dominio y procedimiento de la primera referencia de la fila. Los RT son referencias de las fichas; no se acredita aquí la existencia de una ficha RT formal ni su cierre. No se recalcó el riesgo ni se ejecutó otra prueba.

**Consolidación:** H-001 incluye la causa SQL relacionada con COD-01; H-002 y H-005 reúnen ambos laboratorios. H-003/H-004 y H-005/H-006 se mantienen separados según las fichas oficiales.

Fuente transversal: [control de ejecución](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md).
