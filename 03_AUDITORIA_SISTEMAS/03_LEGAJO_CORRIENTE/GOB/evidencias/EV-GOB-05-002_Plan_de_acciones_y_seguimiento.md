# EV-GOB-05-002 — Acciones, responsables y seguimiento

**Ketanolab S.R.L. | Dominio GOB | Corte documental: 07/12/2026 (La Paz, UTC−4)**

Plan de acción documental para LR-06 y LR-07. Fechas objetivo propuestas para la cuarta y quinta semana del escenario académico, no compromisos aceptados. Las siete fichas no contienen fecha acordada ni respaldo formal de aceptación.

| Hallazgo / acción | Acción técnica resumida | Responsable indicado | Fecha objetivo propuesta | Criterio verificable de aceptación | Estado documental |
|---|---|---|---|---|---|
| H-001 / PA-001 | Parametrizar consultas de autenticación y comprobar siempre la contraseña | Alex David Tola Julián | 11/12/2026 | Rechazo de acceso indebido y autenticación legítima operativa | Comparación V/C reportada; acuerdo y cierre no acreditados |
| H-002 / PA-002 | Comprobar titularidad en servidor y excepciones de roles autorizados | Alex David Tola Julián | 11/12/2026 | 403 recurso ajeno; 200 recurso propio y excepción autorizada | Comparación V/C reportada; acuerdo y cierre no acreditados |
| H-003 / PA-003 | Impedir asignación de roles desde campos no autorizados | Alex David Tola Julián | 11/12/2026 | Rol titular inalterado; edición legítima de perfil | Comparación V/C reportada; acuerdo y cierre no acreditados |
| H-004 / PA-004 | Restringir registro de pasos al operador o administrador | Alex David Tola Julián | 11/12/2026 | 403 titular; 201 operador y operación consistente | Comparación V/C reportada; acuerdo y cierre no acreditados |
| H-005 / PA-005 | Validar token CSRF en operaciones de modificación | Alex David Tola Julián | 15/12/2026 | 403 token ausente o inválido; 200 válido | Comparación V/C reportada; acuerdo y cierre no acreditados |
| H-006 / PA-006 | Eliminar modificaciones por GET y proteger el método de escritura | Alex David Tola Julián | 15/12/2026 | 405 sin cambio; modificación legítima por canal autorizado | Comparación V/C reportada; acuerdo y cierre no acreditados |
| H-007 / PA-007 | Exigir autenticación y autorización administrativa para reportes | Alex David Tola Julián | 15/12/2026 | 403 sin sesión o comprador; 200 administrador | Comparación V/C reportada; acuerdo y cierre no acreditados |

**Seguimiento propuesto:** 16/12/2026, verificar casos negativos y positivos con datos equivalentes, registrar versión y EV, y someter resultados a revisor distinto del autor. 18/12/2026, consolidar LR-06 y LR-07 con Omar y registrar las decisiones efectivamente recibidas. Mantener abierta toda acción sin evidencia de aceptación o cierre. Las fechas son objetivos internos sugeridos, no plazos normativos ni evidencia de compromisos.

El modo corregido pertenece al mismo baseline; no acredita despliegue, aprobación ni cierre. Fuente: fichas H-001–007 y LC-COD-05.
