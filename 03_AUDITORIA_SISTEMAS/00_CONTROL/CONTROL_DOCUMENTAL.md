# Control documental del encargo

Fecha de referencia del expediente: 07/12/2026. Responsable de integración: Omar Quispe Vargas. Las asignaciones de preparación y revisión son de trabajo académico, no firmas ya emitidas por los integrantes.

## Fuentes e identificación

Las fuentes del repositorio generan documentos Word editables. Los PDF se exportan del mismo Word para conservar la maquetación. Todos los papeles usan tamaño carta y muestran solo su código rojo, en negrita y 14 puntos, en las esquinas superior e inferior. No llevan numeración, marca corporativa, líneas ni leyendas en esas posiciones.

Las copias de impresión contienen título y contenido sustantivo. Las rutas, nombres de archivos de trabajo, instrucciones de edición y textos de seguimiento se mantienen fuera del entregable impreso. El índice identifica documentos por código, sin folios. Las fechas reales y los documentos institucionales conservan su fuente.

La [regla de formato](FORMATO_Y_MARCAS.md) se aplica a los documentos futuros. Antes de regenerar desde las fuentes, se deben incorporar los cambios que se hayan realizado directamente en Word.

## Estados del expediente

Documento elaborado: preparado para el encargo. Modelo: representación que requiere contraste con el relevamiento. Plan/programa: define trabajo futuro. Ejecutado: requiere cédula y evidencia. Revisado: exige registro del revisor. Aceptado: solo cuando exista acuerdo efectivamente recibido.

## Separación de evidencias

ENT es empresa; LAB-A es Chiqui Market; LAB-B es VíaPass; REF es criterio externo. Los hallazgos identifican el objeto. No se trasladan resultados ni porcentajes del archivo histórico a la nueva muestra.

## Anexos y publicación

La carpeta de anexos restringidos está excluida de Git. Los originales SIAT y SEPREC recibidos se custodian localmente; las síntesis públicas conservan datos institucionales y fechas. LP-02-NIT reserva la copia NIT que incorporará Omar. Credenciales reales y datos privados no se incluyen en PDF públicos ni en especificaciones. Se conserva la referencia de custodia para el cartapacio físico.

## Cambio de estructura

Los archivos del 18/11 se preservaron en 00_DOCUMENTACION/99_ANTECEDENTES y el avance del 24/11 en 04_AVANCES. Las nuevas carpetas separan documentación, sistemas, equipo y legajos. Los enlaces de los documentos vigentes se verifican al emitirlos.

## Regeneración

Generar Word con herramientas/generar_documentos.py --phase=LP o --phase=PL --docx-only; exportar los archivos de EXPORTAR_LP.json o EXPORTAR_PL.json mediante herramientas/exportar_word.ps1. Regenerar las aperturas con herramientas/generar_aperturas.py, actualizar el manifiesto con herramientas/registrar_documentos.py y comprobar con herramientas/verificar_expediente.py. Después de modificar contenido, revisar el PDF generado antes de reemplazar la impresión. El manifiesto de salida registra páginas y huellas para control de integridad.
