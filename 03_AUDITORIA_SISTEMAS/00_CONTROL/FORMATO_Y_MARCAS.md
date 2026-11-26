# Formato de referencias y marcas de auditoría

| Regla del expediente | Aplicación |
|---|---|
| Color | Rojo #C00000 |
| Referencias | LP, PL, LC, LR, PT, EV, hallazgos, acciones y nuevas pruebas con su código |
| Ubicación | Encabezados, pies, tablas, índice y referencias dentro del texto |
| Presentación | Texto rojo y legible; sin círculo |
| Versión documental | No se muestra |
| Fecha de emisión | No se muestra |
| Fecha de referencia | 12/11/2026 cuando corresponda |

## Ejemplos

![Referencias y marcas en rojo](MARCAS_AUDITORIA.svg)

LP-03 y PL-07 son referencias documentales. LC-ACC-03 identifica un procedimiento o cédula. EV-A-ACC-03-01 identifica evidencia. No se cambia un código por razones de color.

| Marca | Significado |
|---|---|
| **V** | Verificado con evidencia |
| **D** | Diferencia identificada |
| **I** | Indagación con el responsable |
| **R** | Referencia cruzada |

## Archivos editables y PDF

El Markdown conserva los identificadores como texto portable. El generador aplica el rojo a referencias y marcas en el PDF, sin depender de colores HTML que GitHub pueda eliminar. Los documentos creados en Word utilizarán el mismo color en sus referencias y marcas.

Las marcas individuales se escriben en negrita como **V**, **D**, **I** y **R**; el generador las convierte a rojo. No se colorea indiscriminadamente una I de impacto en una matriz de riesgos. Toda marca lleva significado en la leyenda.

Las versiones de componentes, herramientas, commits y despliegues son datos técnicos de la evidencia y se mantienen. Las fechas reales de acuerdos, consultas, pruebas y documentos recibidos no se sustituyen por la fecha de referencia del formato.

[Control documental](CONTROL_DOCUMENTAL.md) · [Evidencia y referencias](../02_LEGAJO_PLANIFICACION/PL-09_EVIDENCIA_Y_REFERENCIAS.md)
