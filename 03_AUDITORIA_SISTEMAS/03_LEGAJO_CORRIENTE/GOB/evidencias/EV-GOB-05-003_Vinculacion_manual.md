# EV-GOB-05-003 — Vinculación con el Manual de Desarrollo Seguro

**Ketanolab S.R.L. | Dominio GOB | Corte documental: 07/12/2026 (La Paz, UTC−4)**

Contraste de las recomendaciones con el borrador KL-MDS-01, sección 7. Los códigos R-xx son reglas del manual, no los riesgos Rxx de PL-05. La siguiente relación es una propuesta GOB para LR-05, no una modificación del manual.

| Hallazgo | Regla(s) de referencia | Ajuste recomendado |
|---|---|---|
| H-001 | R-14; R-05 (ampliar verificación de credenciales) | Precisar que las consultas de autenticación deben parametrizarse y la contraseña verificarse sin excepciones. |
| H-002 | R-10, R-11, R-34 | Exigir prueba de objeto propio, ajeno y excepción autorizada. |
| H-003 | R-10, R-13 (precisar campos de privilegio) | Excluir campos de privilegio de modificaciones de perfil ordinarias. |
| H-004 | R-10, R-34 | Definir permiso explícito por operación y comprobar rol en servidor. |
| H-005 | R-10, R-13; proponer regla específica CSRF | Incorporar requisito específico de protección CSRF para mutaciones. |
| H-006 | R-10, R-13; proponer regla de métodos HTTP | Prohibir cambios de estado mediante métodos seguros como GET. |
| H-007 | R-10, R-05, R-34 | Comprobar autorización por función, incluido acceso anónimo y de roles no permitidos. |

## Aportes transversales GOB

| Referencia | Regla de referencia | Propuesta de mejora |
|---|---|---|
| LC-GOB-01 | R-05, R-09, R-35 | Formalizar alcance, permisos de prueba y restricciones antes del trabajo de campo. |
| LC-GOB-02 | R-08, R-34 | Mantener matriz de riesgos, criterios, pruebas y evidencia con actualización por corte. |
| LC-GOB-03 | R-29, R-32 | Registrar revisión independiente de cambios y resultado de integración continua. |
| LC-GOB-04 | R-35, R-42 | Registrar custodia, hash, original, copia saneada y acceso autorizado. |
| LC-GOB-05 | R-47; sección 7.9 | Formalizar comunicación, aceptación, responsables, fechas y seguimiento con trazabilidad. |

Las ampliaciones son propuestas; no se asignan nuevos códigos oficiales. El responsable de LR-05 coordina su integración y revisión. Fuente: [Manual de referencia](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/00_DOCUMENTACION/03_MANUAL_DESARROLLO_SEGURO_KETANOLAB.md).
