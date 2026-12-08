"""Build only covers and reference-based indexes, without audit body papers."""
from pathlib import Path
import hashlib
import json
import re
import subprocess
import sys
from docx.enum.section import WD_SECTION_START
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt
from generar_documentos import ROOT, RED, CODE_PT, setup_doc, set_section, style_run, append_paper, entity_block

BASE = ROOT / '03_AUDITORIA_SISTEMAS'
GENERAL = BASE / '00_APERTURA_CARTAPACIO'
TEAM = [
    'Omar Quispe Vargas', 'José Luis Quispe Vargas', 'Amílcar Quispe Santos',
    'Jhamil Calixto Mamani Quea', 'Alex David Tola Julián',
    'José Luis Gutiérrez Morales',
]
SETS = [
    ('CT', 'CARTAPACIO DE AUDITORÍA', GENERAL, GENERAL / 'CT-00_INDICE_GENERAL.md'),
    ('LP', 'LEGAJO PERMANENTE', BASE / '01_LEGAJO_PERMANENTE' / '00_APERTURA', BASE / '01_LEGAJO_PERMANENTE' / 'LP-00_INDICE.md'),
    ('PL', 'LEGAJO DE PLANIFICACIÓN', BASE / '02_LEGAJO_PLANIFICACION' / '00_APERTURA', BASE / '02_LEGAJO_PLANIFICACION' / 'PL-00_INDICE.md'),
    ('LC', 'LEGAJO CORRIENTE', BASE / '03_LEGAJO_CORRIENTE' / '00_APERTURA', BASE / '03_LEGAJO_CORRIENTE' / 'LC-00_INDICE.md'),
    ('LR', 'LEGAJO DE RESUMEN', BASE / '04_LEGAJO_RESUMEN' / '00_APERTURA', BASE / '04_LEGAJO_RESUMEN' / 'LR-00_INDICE.md'),
]


def paragraph(doc, text, size, bold=False, before=0, after=0, red=False):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.line_spacing = 1.1
    style_run(p.add_run(text), size, bold, RED if red else '000000')
    return p


def cover(doc, code, title, first):
    section = doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE)
    set_section(section, code + '-CARATULA')
    # Formato de la skill: entidad, óvalo con las siglas en rojo, tipo de auditoría y fecha de corte.
    entity_block(doc, title, code)
    paragraph(doc, 'Seguridad de aplicaciones y desarrollo seguro', 13, before=60, after=40)
    paragraph(doc, title, 22, True, after=12)
    paragraph(doc, code, 30, True, after=36, red=True)
    paragraph(doc, 'Chiqui Market y VíaPass', 15, True, after=8)
    paragraph(doc, 'Laboratorios académicos con datos sintéticos', 11, after=24)
    if code == 'CT':
        paragraph(doc, 'Equipo auditor', 11, True, after=7)
        for name in TEAM:
            paragraph(doc, name, 10.5, after=3)


def index(doc, code, source, first):
    entry = {'code': code + '-00', 'path': str(source.relative_to(ROOT))}
    append_paper(doc, entry, first)
    # Reference columns must accommodate domain code ranges on a single sheet.
    for table in doc.tables[-1:]:
        ratios = [.28, .72] if len(table.columns) == 2 else [.13, .29, .58]
        for column, ratio in zip(table.columns, ratios):
            column.width = Inches(7.1 * ratio)
        for row_number, row in enumerate(table.rows):
            for i, cell in enumerate(row.cells):
                cell.width = Inches(7.1 * ratios[i])
                if row_number > 0 and i == 0:
                    for p in cell.paragraphs:
                        for run in p.runs:
                            style_run(run, 9.5, True, RED)


def make():
    outputs = []
    for code, title, folder, source in SETS:
        folder.mkdir(parents=True, exist_ok=True)
        for kind in ['CARATULA', 'INDICE', 'APERTURA']:
            doc = setup_doc()
            if kind == 'CARATULA':
                cover(doc, code, title, True)
            elif kind == 'INDICE':
                index(doc, code, source, True)
            else:
                cover(doc, code, title, True)
                index(doc, code, source, False)
            filename = code + ('-CARATULA' if kind == 'CARATULA' else '-00_INDICE' if kind == 'INDICE' else '_APERTURA')
            path = folder / (filename + '.docx')
            doc.core_properties.title = title.capitalize() + ': ' + kind.lower()
            doc.save(path)
            outputs.append(path)
    doc = setup_doc()
    for i, (code, title, folder, source) in enumerate(SETS):
        cover(doc, code, title, i == 0)
        index(doc, code, source, False)
    path = GENERAL / 'CARATULAS_E_INDICES.docx'
    doc.core_properties.title = 'Carátulas e índices del cartapacio de auditoría'
    doc.save(path)
    outputs.append(path)
    filelist = GENERAL / 'ARCHIVOS_WORD.json'
    filelist.write_text(json.dumps([p.relative_to(ROOT).as_posix() for p in outputs], ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'word_files': len(outputs), 'file_list': str(filelist)}, ensure_ascii=True), flush=True)
    if '--docx-only' not in sys.argv:
        subprocess.run(['powershell.exe', '-NoProfile', '-File', str(ROOT / 'herramientas/exportar_word.ps1'), '-Root', str(ROOT), '-FileList', str(filelist)], check=True)
        verify(outputs)


def verify(paths=None):
    from docx import Document
    from zipfile import ZipFile
    import pdfplumber
    if paths is None:
        paths = [ROOT / p for p in json.loads((GENERAL / 'ARCHIVOS_WORD.json').read_text(encoding='utf-8'))]
    manifest = {'paper_size': 'LETTER', 'corner_color': RED, 'corner_size_pt': CODE_PT, 'files': [], 'errors': []}
    code_pattern = re.compile(r'(?:CT|LP|PL|LC|LR)-(?:CARATULA|00)')
    for path in paths:
        expected = 10 if path.stem == 'CARATULAS_E_INDICES' else 2 if path.stem.endswith('_APERTURA') else 1
        doc = Document(path)
        for section in doc.sections:
            assert section.page_width.twips == 12240 and section.page_height.twips == 15840, path
            label = ''.join(p.text for p in section.header.paragraphs).strip()
            assert code_pattern.fullmatch(label), (path, label)
            assert not ''.join(p.text for p in section.footer.paragraphs).strip() and not section.footer.tables, path
            for part in [section.header]:
                for p in part.paragraphs:
                    for run in p.runs:
                        if run.text.strip():
                            assert str(run.font.color.rgb) == RED and run.bold and run.font.size.pt == CODE_PT, path
        with ZipFile(path) as z:
            for name in z.namelist():
                if re.match(r'word/(?:document|header\d+|footer\d+)\.xml$', name):
                    text = z.read(name).decode('utf-8')
                    assert not re.search(r'<w:instrText[^>]*>\s*(?:PAGE|NUMPAGES)', text), path
        pdf_path = path.with_suffix('.pdf')
        with pdfplumber.open(pdf_path) as pdf:
            assert len(pdf.pages) == expected, (path, len(pdf.pages), expected)
            for n, page in enumerate(pdf.pages, 1):
                assert abs(page.width - 612) < .1 and abs(page.height - 792) < .1, path
                text = page.extract_text() or ''
                assert not re.search(r'\.md\b|\bPágina\s+\d|pendiente|por confirmar|fecha de emisión', text, re.I), (path, n)
                assert not ''.join(c['text'] for c in page.chars if c['bottom'] > 750).strip(), (path, n)
                for band in [[c for c in page.chars if c['top'] < 42]]:
                    label = ''.join(c['text'] for c in band).strip()
                    assert code_pattern.fullmatch(label), (path, n, label)
                    for c in band:
                        if c['text'].strip():
                            rgb = c['non_stroking_color']
                            assert len(rgb) == 3 and rgb[0] > .65 and rgb[1] < .05 and rgb[2] < .05 and c['size'] > 13.5, (path, n)
            for artifact in [path, pdf_path]:
                manifest['files'].append({'path': artifact.relative_to(ROOT).as_posix(), 'sha256': hashlib.sha256(artifact.read_bytes()).hexdigest(), 'pages': expected})
    (GENERAL / 'VERIFICACION_APERTURAS.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'word_files': len(paths), 'pdf_files': len(paths), 'errors': []}), flush=True)


if __name__ == '__main__':
    verify() if '--verify' in sys.argv else make()
