# Matriz riesgo–control–programa–evidencia

**Cédula:** LC-GOB-02 · **Corte documental:** 07/12/2026 (Bolivia, UTC−4) · **Responsable asignado:** Jose Luis Gutierrez Morales.

Fuente de valoración: PL-05. P e I de 1 a 5; nivel P×I: 1–4 bajo, 5–9 medio, 10–16 alto, 17–25 crítico. Los vínculos específicos se obtienen de PL-06 y PL-07; los marcados como apoyo/complementarios son cruces analíticos GOB, no nuevas asignaciones oficiales. Los códigos de cédula abreviados corresponden al prefijo LC-.

| Riesgo | Objeto | Descripción | P | I | Nivel | Control | Cédulas | Responsable(s) | Soporte referenciado | Hallazgo asociado | Cobertura efectiva documentada | Resultado / límite |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| R01 | A | Elusión de autenticación | 4 | 4 | 16 Alto | C-01 | ACC-01; COD-01 | Omar / José Luis Quispe | EV-ACC-01-001 a 008; EV-COD-01-001 a 018 | H-001 | ACC revisado; COD en revisión | A V: desviación reportada; A C conforme en muestra. Consolidar causa; COD-01 examina otra entrada. |
| R02 | A/B | Recursos de otro titular | 4 | 4 | 16 Alto | C-02 | ACC-02 | Omar | EV-ACC-02-001 a 007 | H-002 | ACC revisado | A/B V: desviación; C conforme en muestra. |
| R03 | B | Elevación de privilegios / rol ajeno | 3 | 5 | 15 Alto | C-03 | ACC-03 | Omar | EV-ACC-03-001 a 006 | H-003; H-004 | ACC revisado | B V: dos desviaciones; B C conforme en muestra. |
| R04 | A/B | Importe alterado por el cliente | 4 | 3 | 12 Alto | C-05 | COD-03; DAT-02; COD-01 (apoyo) | José Luis Quispe / Jhamil | EV-COD-03-001 a 007; registro DAT-02 | Sin correlativo confirmado | COD en revisión; DAT en PR | A/B V: importe alterado reportado por COD; DAT corrobora CM-04; no duplicar. |
| R05 | A | Contenido no confiable en reseñas | 3 | 4 | 12 Alto | C-06 | COD-02 | José Luis Quispe | EV-COD-02-001 a 006 | Sin correlativo confirmado | COD en revisión | A V: desviación; C conforme en muestra; B no aplica. |
| R06 | B | Evento repetido con cargo duplicado | 4 | 3 | 12 Alto | C-08 | DAT-03 | Jhamil | Registro DAT-03; REVISION_COBERTURA §2 | DAT-H01 (propuesta) | DAT en PR | B V: repetición de cargos reportada; C sin extras secuenciales; concurrencia no evaluada. |
| R07 | A/B | Mutaciones sin verificar solicitud | 3 | 3 | 9 Medio | C-04 | ACC-04; ACC-01 (sesión complementaria) | Omar | EV-ACC-04-001 a 007; EV-ACC-01-001 a 008 | H-005; H-006 | ACC revisado | A/B V: desviación; cierre conforme; C conforme en muestra. |
| R08 | A/B | Exposición de reportes o información técnica | 3 | 3 | 9 Medio | C-02, C-10 | ACC-05; COD-04; INF-03 | Omar / José Luis Quispe / Alex | EV-ACC-05-001 a 007; EV-COD-04-001 a 011 | H-007 | Parcial: INF sin resultado | Reportes y errores con resultados publicados; cabeceras y exposición técnica sin conclusión INF. |
| R09 | B | Entrada interpretada como fórmula CSV | 3 | 2 | 6 Medio | C-07 | COD-04 | José Luis Quispe | EV-COD-04-001 a 011 | Sin correlativo confirmado | COD en revisión | B V: CSV sin neutralizar; C conforme según inspección textual. |
| R10 | A/B | Recuperación inconsistente | 3 | 4 | 12 Alto | C-09 | DAT-04/05; DAT-01/02 (apoyo) | Jhamil | Registros DAT-01/02/04/05; REVISION_COBERTURA §2 | Sin correlativo confirmado | DAT en PR | Recuperación conciliada reportada localmente; no extender a producción ni metas de tiempo. |
| R11 | A/B | Ambiente o componente no identificable | 3 | 3 | 9 Medio | C-10, C-11, C-12 | SUM-01 a 05; INF-01 a 05 | Amílcar / Alex | Sin cédula ejecutada localizada | — | Sin evidencia directa | Falta verificar inventario, procedencia, entorno, build y reproducción. |
| R12 | ENT/LAB | Resultado sin fuente, criterio o revisión | 3 | 3 | 9 Medio | C-12 | GOB-01 a 05; COD-05 (apoyo) | Jose Luis Gutierrez / José Luis Quispe | EV-GOB-01-001 a 007; EV-GOB-02-001 a 005; EV-COD-05-001 a 003 | — | Parcial: GOB local y COD-05 | Trazabilidad documental inicial; autorización efectiva, revisión, custodia y acciones no cerradas. |

## Resultado

12/12 riesgos y 12/12 controles tienen vínculos de planificación; los 30 procedimientos se distribuyen entre ellos. Siete riesgos altos, cinco medios. R11 carece de evidencia directa de ejecución en los dominios responsables; R08 y R12 tienen cobertura incompleta. R06 y R10 cuentan con soporte reportado en DAT, no revisado de forma independiente. No se recalcula riesgo residual: la existencia de un papel o de una corrección de laboratorio no equivale a control eficaz en la entidad.
