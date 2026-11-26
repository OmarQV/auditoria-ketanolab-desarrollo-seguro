# Herramientas del expediente

generar_pdfs.py convierte los Markdown LP/PL a PDF individuales y genera los dos integrados con índice y marcadores. Requiere Python 3.11 o superior, reportlab, pypdf y una familia TrueType compatible con español. En Windows utiliza Arial; en Linux busca DejaVu Sans. La carpeta de fuente es el repositorio identificado por este script.

Instalar únicamente si el entorno no dispone de esas dependencias:

```bash
python -m pip install -r herramientas/requirements.txt
python herramientas/generar_pdfs.py
python herramientas/verificar_expediente.py
```

Los PDF se regeneran con el mismo contenido; los tiempos de archivo o metadatos pueden cambiar. El manifiesto registra la huella de la salida efectiva. Revisar visualmente las páginas después de cambiar contenido o formato.

El formato toma reference_date del archivo expediente.json. No muestra versión documental ni fecha de emisión. El generador imprime referencias y marcas de auditoría en rojo #C00000, incluidos encabezados, pies y tablas. En el Markdown, las marcas individuales se escriben en negrita; los identificadores de documentos se detectan por su código. La regla completa está en el control del cartapacio.
