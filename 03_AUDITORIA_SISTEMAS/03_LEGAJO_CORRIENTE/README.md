# Fase 3: Ejecutar — Legajo corriente

El legajo contiene treinta cédulas en Markdown, cinco por dominio. La coordinación confirmó su revisión por los integrantes asignados. Las conclusiones y observaciones técnicas se conservan con sus evidencias.

[Índice de los 30 papeles](INDICE_CEDULAS.md) · [Control de ejecución y revisión](CONTROL_EJECUCION.md) · [Formato de impresión](../00_CONTROL/FORMATO_Y_MARCAS.md)

| Dominio | Responsable e instrucciones | Revisor | Papeles |
|---|---|---|---|
| [ACC](ACC/README.md) | [Omar Quispe Vargas](../../02_EQUIPO/01_OMAR_QUISPE_VARGAS.md) | Alex David Tola Julian | LC-ACC-01 a 05 |
| [COD](COD/README.md) | [José Luis Quispe Vargas](../../02_EQUIPO/02_JOSE_LUIS_QUISPE_VARGAS.md) | Amílcar Quispe Santos | LC-COD-01 a 05 |
| [SUM](SUM/README.md) | [Amílcar Quispe Santos](../../02_EQUIPO/03_AMILCAR_QUISPE_SANTOS.md) | José Luis Quispe Vargas | LC-SUM-01 a 05 |
| [DAT](DAT/README.md) | [Jhamil Calixto Mamani Quea](../../02_EQUIPO/04_JHAMIL_CALIXTO_MAMANI_QUEA.md) | José Luis Gutiérrez Morales | LC-DAT-01 a 05 |
| [INF](INF/README.md) | [Alex David Tola Julian](../../02_EQUIPO/05_ALEX_DAVID_TOLA_JULIAN.md) | Omar Quispe Vargas | LC-INF-01 a 05 |
| [GOB](GOB/README.md) | [José Luis Gutiérrez Morales](../../02_EQUIPO/06_JOSE_LUIS_GUTIERREZ_MORALES.md) | Jhamil Calixto Mamani Quea | LC-GOB-01 a 05 |

## Plantillas compartidas

| Plantilla | Para qué usarla |
|---|---|
| [Papel de trabajo](PLANTILLA_PAPEL_DE_TRABAJO.md) | Objetivo, criterio, muestra, casos por sistema/modo, pasos, evidencia, conclusión y revisión |
| [Índice de evidencias](PLANTILLA_INDICE_EVIDENCIAS.md) | Origen, archivo, huella, custodia y relación original/copia publicable |
| [Hallazgo](HALLAZGOS/PLANTILLA_HALLAZGO.md) | Condición, criterio, causa, efecto, riesgo y acción sustentados |
| [Nueva prueba](REPRUEBAS/PLANTILLA_REPRUEBA.md) | Comparación de la corrección, operación legítima y conclusión con evidencia |

```mermaid
flowchart LR
 A[Alcance y baseline] --> B[Ejecutar caso legítimo y contraste]
 B --> C[Conservar evidencia EV]
 C --> D[Cédula LC y conclusión]
 D --> E[Revisión cruzada]
 E --> F[Hallazgo H si corresponde]
 F --> G[Nueva prueba RT e insumos para informar]
```

Cinco papeles por persona son procedimientos de cobertura, no una cuota de vulnerabilidades. Un mismo papel puede incluir varios casos; cada objeto conserva su conclusión. La revisión de la cédula y la conclusión sobre el procedimiento se registran por separado.

[Programa PL-07](../02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) · [Evidencia PL-09](../02_LEGAJO_PLANIFICACION/PL-09_EVIDENCIA_Y_REFERENCIAS.md) · [Carátula e índice Word/PDF](00_APERTURA/README.md)
