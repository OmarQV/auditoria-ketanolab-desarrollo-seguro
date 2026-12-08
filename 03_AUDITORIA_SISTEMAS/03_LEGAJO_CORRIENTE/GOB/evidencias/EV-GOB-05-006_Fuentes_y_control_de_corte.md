# EV-GOB-05-006 — Fuentes, corte documental y reproducción

**Ketanolab S.R.L. | Dominio GOB | Corte documental: 07/12/2026 (La Paz, UTC−4)**

Consulta web del 07/12/2026 (La Paz); revisión documental de fuentes públicas sin clonar repositorio ni ejecutar laboratorios.

| Fuente | Localizador | Uso |
|---|---|---|
| F01 | [Guía individual](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/02_EQUIPO/06_JOSE_LUIS_GUTIERREZ_MORALES.md), procedimiento 5 | Alcance y soporte mínimo |
| F02 | [PL-07](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md), GOB-05 | C-12 |
| F03 | [Control de ejecución](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md), registro H/RT | Universo de hallazgos validados |
| F04 | [H-001](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-001.md), identificación, recomendación y comentarios | Trazabilidad por hallazgo |
| F05 | [H-002](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-002.md), identificación, recomendación y comentarios | Trazabilidad por hallazgo |
| F06 | [H-003](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-003.md), identificación, recomendación y comentarios | Trazabilidad por hallazgo |
| F07 | [H-004](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-004.md), identificación, recomendación y comentarios | Trazabilidad por hallazgo |
| F08 | [H-005](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-005.md), identificación, recomendación y comentarios | Trazabilidad por hallazgo |
| F09 | [H-006](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-006.md), identificación, recomendación y comentarios | Trazabilidad por hallazgo |
| F10 | [H-007](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/H-007.md), identificación, recomendación y comentarios | Trazabilidad por hallazgo |
| F11 | [Manual KL-MDS-01](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/00_DOCUMENTACION/03_MANUAL_DESARROLLO_SEGURO_KETANOLAB.md), sección 7 | Reglas vigentes en el borrador |
| F12 | [LC-COD-05](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/COD/LC-COD-05.md), diferencias y manual | Resultados adicionales |
| F13 | [PR DAT #1](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/pull/1), descripción y estado | Propuestas no validadas |
| F14 | [README LR](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/04_LEGAJO_RESUMEN/README.md) | Productos y responsables |
| F15 | [Plantilla](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) | Estructura documental |

## Reproducción

1. Abrir F03 y listar H registrados como validados; excluir propuestas no validadas.
2. Abrir cada ficha F04–F10 y comparar objeto, cédula, EV, riesgo, control, PA, RT, responsable, plazo y sección de comentarios. Registrar diferencias sin modificar fuentes.
3. Contrastar reglas de F11; distinguir propuestas nuevas. Abrir F12/F13 y comprobar posibles causas repetidas.
4. Actualizar matriz de entrega según F14 y registrar únicamente comunicaciones acreditadas.
5. Recalcular SHA-256 de los soportes nuevos y comparar con INDICE.md. En PowerShell, Get-FileHash -Algorithm SHA256 -LiteralPath <archivo>; en Bash, sha256sum <archivo>.

Las páginas consultadas reflejan vistas de main y del PR, no un snapshot remoto identificado por hash documental. Baseline técnico declarado por fichas: `93a673361d3a254faffdac4c8fd3999271635414`. No se comprobaron archivos originales de otros dominios, acuerdos privados ni fichas de reprueba efectivamente emitidas. Ninguna escritura remota.
