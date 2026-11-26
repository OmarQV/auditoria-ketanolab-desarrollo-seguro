# Herramientas del expediente

generar_pdfs.py convierte los Markdown LP/PL a PDF individuales y genera los dos integrados con índice y marcadores. Requiere Python 3.11 o superior, reportlab, pypdf y una familia TrueType compatible con español. En Windows utiliza Arial; en Linux busca DejaVu Sans. La carpeta de fuente es el repositorio identificado por este script.

Instalar únicamente si el entorno no dispone de esas dependencias:

```bash
python -m pip install -r herramientas/requirements.txt
python herramientas/generar_pdfs.py
python herramientas/verificar_expediente.py
```

Los PDF se regeneran con el mismo contenido; los tiempos de archivo o metadatos pueden cambiar. El manifiesto registra la huella de la salida efectiva. Revisar visualmente las páginas después de cambiar contenido o formato.
