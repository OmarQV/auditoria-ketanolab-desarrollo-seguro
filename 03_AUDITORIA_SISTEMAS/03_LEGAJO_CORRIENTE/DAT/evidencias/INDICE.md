# Índice de evidencias del dominio DAT

Soportes publicables de LC-DAT-01 a LC-DAT-05, obtenidos el 7 de diciembre de 2026 sobre copias aisladas de bases sintéticas, en loopback. Los originales de ejecución (`artifacts/`, `runtime/`, `backups/`) quedan en el equipo de Jhamil Calixto Mamani Quea y en el repositorio técnico ketanolab-apps fuera de Git; aquí se conservan sus registros de huellas.

| Elemento | Ubicación | Contenido |
|---|---|---|
| Registros de evidencia por papel | `registros/LC-DAT-0N_REGISTRO_EVIDENCIA.csv`, `registros/REGISTRO_EVIDENCIA_DAT.csv` | 119 códigos EV con commit, modo, fecha, archivo original y SHA-256 |
| Registros de capturas del lote original | `registros/LC-DAT-0N_REGISTRO_CAPTURAS.csv` | Recortes CAP-DATNN-nn con su EV de origen y huella |
| Capturas de pantalla completa | `capturas/CAP-REAL-*.png`, `registros/REGISTRO_CAPTURAS_REALES.csv` | 11 imágenes 1920×1200 con URL o comando, hora local y UTC y SHA-256; reproducción nueva, no sustituye al lote original |
| Matrices y conciliaciones | `registros/LC-DAT-03_*`, `LC-DAT-04_*`, `LC-DAT-05_*` | Antes/después, conteos, totales, tiempos y tres estados de restauración |
| Revisión de cobertura | [REVISION_COBERTURA.md](../REVISION_COBERTURA.md) | Cobertura, límites, observaciones DAT-O1 a O3 y hoja para el revisor |

Original o derivado: las imágenes `CAP-DATNN-nn` son recortes sin retoque de los JSON originales; las `CAP-REAL-*` son capturas directas de pantalla. Las huellas identifican el archivo exacto y no prueban por sí solas veracidad o suficiencia.

Verificación de huellas contra los originales: en ketanolab-apps, `npm run audit:dat-verify` (119 evidencias y 11 capturas). Procedimientos reproducibles: `npm run audit:dat01` a `audit:dat05`, en la rama `auditoria-dat-papeles` (PR 1 del fork del autor); no se ejecutan desde este repositorio documental.

Estado de las cédulas: revisión documental favorable con observaciones de José Luis Gutiérrez Morales. [Revisión en el PR n.º 1](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/pull/1). [Hallazgo propuesto DAT-H01](../../HALLAZGOS/DAT-H01_PROPUESTA.md) y [nueva prueba propuesta DAT-RT01](../../REPRUEBAS/DAT-RT01_PROPUESTA.md), sin correlativo H/RT asignado por Omar.
