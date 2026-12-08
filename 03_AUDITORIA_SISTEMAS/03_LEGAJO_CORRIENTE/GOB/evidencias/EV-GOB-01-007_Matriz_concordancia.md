# EV-GOB-01-007 — Concordancia entre alcance y programas

**Papel:** LC-GOB-01. **Consulta:** 07/12/2026 (Bolivia). **Universo:** 30 procedimientos de PL-07. **Selección:** revisión de los seis programas completos, por el riesgo transversal R12.

| Programa y responsable | Procedimientos | Objeto de alcance | Concordancia documental |
|---|---|---|---|
| ACC — Omar Quispe Vargas | LC-ACC-01 a 05 | Acceso, sesión, permisos, reportes en A/B | Dentro del alcance |
| COD — José Luis Quispe Vargas | LC-COD-01 a 05 | Código, entradas, reseñas, importes, exportación y correcciones | Dentro del alcance |
| SUM — Amílcar Quispe Santos | LC-SUM-01 a 05 | Componentes, versiones, configuración y reproducción | Dentro del alcance |
| DAT — Jhamil Calixto Mamani Quea | LC-DAT-01 a 05 | Datos, operaciones, copias y restauración | Dentro del alcance |
| INF — Alex David Tola Julián | LC-INF-01 a 05 | Infraestructura local, archivos, configuración y build estático | Dentro del alcance con restricción visual/documental de la demo |
| GOB — Jose Luis Gutierrez Morales | LC-GOB-01 a 05 | ENT y LAB; encargo, riesgos, cambios, custodia y comunicación | Dentro del alcance |

## Restricciones transversales

| Restricción de PL-01 | Aplicación a los programas |
|---|---|
| Sin pruebas activas en producción o demos públicas | ACC, COD, DAT, SUM e INF deben utilizar ambientes locales para pruebas activas; INF-05 se limita al build y su exposición prevista. |
| Sin pagos reales ni datos de clientes | Operaciones de ACC/COD/DAT con datos y transacciones sintéticas. |
| Versión y datos iniciales identificados | Todos los procedimientos técnicos; GOB verifica trazabilidad. |
| Cambios de alcance documentados | Coordinación y responsables de los seis dominios. |
| Evidencias identificadas y revisión independiente | Todos los dominios; GOB realiza comprobaciones transversales. |

**Resultado:** los 30 procedimientos presentan correspondencia temática con los objetos incluidos. No se identificó una actividad planificada que exija pruebas activas contra producción. Esta concordancia del diseño no confirma que los 30 procedimientos se hayan ejecutado dentro de los límites ni reemplaza la autorización efectiva.

## Fuentes
- [PL-01](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-01_ENCARGO_Y_ALCANCE.md)
- [PL-07](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md)
- [Guía fase 3](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md)
- [Guía GOB](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/02_EQUIPO/06_JOSE_LUIS_GUTIERREZ_MORALES.md)
