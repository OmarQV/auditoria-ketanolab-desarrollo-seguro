# Generación de Word y PDF

El generador produce 27 Word individuales y dos integrados en tamaño carta. La exportación con Microsoft Word crea los PDF con la misma maquetación. Los documentos tienen únicamente el código del papel en rojo y negrita de 14 puntos en las esquinas superior e inferior; no contienen numeración ni rutas del repositorio.

Requisitos: Python con python-docx, pypdf y pdfplumber; Microsoft Word instalado en Windows para exportar. El script de exportación utiliza una instancia oculta y cierra únicamente los documentos que abre.

```bash
python herramientas/generar_documentos.py
python herramientas/verificar_expediente.py
```

Para crear solo los editables:

```bash
python herramientas/generar_documentos.py --docx-only
```

Las fuentes de los documentos están en los legajos. Antes de regenerar, incorporar las ediciones manuales realizadas en Word. registrar_documentos.py actualiza el manifiesto de integridad después de exportar.

Para regenerar una sola fase usar `--phase=LP` o `--phase=PL`. La lista de exportación correspondiente queda en `00_CONTROL/EXPORTAR_LP.json` o `EXPORTAR_PL.json`. Las aperturas se generan y verifican por separado con `generar_aperturas.py`.
