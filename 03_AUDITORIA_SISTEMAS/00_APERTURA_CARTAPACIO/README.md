# Carátulas e índices del cartapacio

Esta entrega contiene únicamente las hojas de apertura, organizadas según la estructura permanente, planificación, corriente y resumen. No incorpora pruebas ejecutadas ni informes de resultados.

## Paquete completo

- [Word editable](CARATULAS_E_INDICES.docx)
- [PDF para impresión](CARATULAS_E_INDICES.pdf)

El paquete incluye diez hojas: carátula e índice general, seguidos de carátula e índice de cada uno de los cuatro legajos. Se imprime en tamaño carta, sin numeración, fecha de emisión ni versión. Las esquinas contienen únicamente el código rojo, en negrita y catorce puntos.

## Archivos por sección

| Sección | Word | PDF |
|---|---|---|
| Apertura del cartapacio | [Editar](CT_APERTURA.docx) | [Imprimir](CT_APERTURA.pdf) |
| Legajo permanente | [Editar](../01_LEGAJO_PERMANENTE/00_APERTURA/LP_APERTURA.docx) | [Imprimir](../01_LEGAJO_PERMANENTE/00_APERTURA/LP_APERTURA.pdf) |
| Legajo de planificación | [Editar](../02_LEGAJO_PLANIFICACION/00_APERTURA/PL_APERTURA.docx) | [Imprimir](../02_LEGAJO_PLANIFICACION/00_APERTURA/PL_APERTURA.pdf) |
| Legajo corriente | [Editar](../03_LEGAJO_CORRIENTE/00_APERTURA/LC_APERTURA.docx) | [Imprimir](../03_LEGAJO_CORRIENTE/00_APERTURA/LC_APERTURA.pdf) |
| Legajo de resumen | [Editar](../04_LEGAJO_RESUMEN/00_APERTURA/LR_APERTURA.docx) | [Imprimir](../04_LEGAJO_RESUMEN/00_APERTURA/LR_APERTURA.pdf) |

## Hojas generales individuales

- Carátula: [Word](CT-CARATULA.docx) y [PDF](CT-CARATULA.pdf).
- Índice: [Word](CT-00_INDICE.docx) y [PDF](CT-00_INDICE.pdf).
- [Fuente del índice](CT-00_INDICE_GENERAL.md).

## Uso y trazabilidad

Insertar la carátula e índice general al comienzo del cartapacio y cada apertura delante del contenido de su legajo. El paquete completo sustituye la impresión de los archivos separados; no se imprimen ambos juegos. Los índices existentes LP-00 y PL-00 se conservan y se utilizan como fuente. Al insertar estas aperturas, no duplicar los índices que ya estén dentro de los integrados anteriores.

Las referencias LP-01 a LP-11 y anexos LP-02-NIT/SIAT/SEPREC, PL-01 a PL-11 y LR-01 a LR-08 conservan su numeración. LC-00 y LR-00 identifican los nuevos índices. LR-09 reserva el memorándum resumen como producto de cierre; su inclusión en el índice no acredita su elaboración.

Los títulos de los índices de corriente y resumen enumeran el contenido del expediente por elaborar con evidencia. El archivo de control y la correspondencia continúan en [00_CONTROL](../00_CONTROL/INDICE_GENERAL.md).

## Generación y control

Ejecutar `herramientas/generar_aperturas.py` desde el repositorio. Genera dieciséis Word: diez hojas individuales, cinco pares de carátula e índice y un paquete completo. Exporta los PDF desde los mismos Word. `--docx-only` genera solo Word; `--verify` comprueba los documentos y actualiza [el registro de integridad](VERIFICACION_APERTURAS.json).

[Volver a auditoría](../README.md)
