"""Generador Word (.docx) y PDF del dominio COD en formato Portafolio MediPlus (AUDISYS).

Carta vertical (8.5 x 11 in), Arial 11 pt, cuerpo justificado, óvalo rojo M1 en la
esquina superior derecha de cada hoja, y diseño específico para carátula, índice,
papeles de trabajo (4 secciones), planillas de deficiencias (1 hoja por hallazgo),
conclusiones (caja Preparado/Revisado) y anexos (encuesta + capturas).
"""
from pathlib import Path
import json
import re
import subprocess
import sys

from docx import Document
from docx.enum.section import WD_SECTION_START
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

COD_DIR = Path(__file__).resolve().parent
ROOT_DIR = COD_DIR.parents[2]
RED = 'C00000'
DARK = '000000'
SHADE_GRAY = 'E6E6E6'
SHADE_OLIVE = 'E2EFDA'

REF_RE = re.compile(
    r'\b(?:LC-COD(?:-\d{2}(?:/\d+)?)?|H-COD-\d{2}|RT-COD-\d{2}|EV-\d{3}|'
    r'PL-\d+|KL-MDS-01|C-\d{2}|R-\d{2}|R\d{2}|v5\.0\.0-\d+(?:\.\d+)+)\b'
)


def set_run(run, size=11, bold=False, italic=False, color=DARK, underline=False):
    run.font.name = 'Arial'
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.underline = underline
    run.font.color.rgb = RGBColor.from_string(color)


def add_rich(paragraph, text, size=11, base_bold=False, base_color=DARK):
    text = text.replace('<br>', '\n').replace('`', '')
    for piece in re.split(r'(\*\*[^*]+\*\*)', text):
        if not piece:
            continue
        is_bold = piece.startswith('**') and piece.endswith('**')
        part = piece[2:-2] if is_bold else piece
        cursor = 0
        for m in REF_RE.finditer(part):
            if m.start() > cursor:
                set_run(paragraph.add_run(part[cursor:m.start()]), size, base_bold or is_bold, False, base_color)
            set_run(paragraph.add_run(m.group()), size, True, False, RED)
            cursor = m.end()
        if cursor < len(part):
            set_run(paragraph.add_run(part[cursor:]), size, base_bold or is_bold, False, base_color)


def set_cell_borders(table, color='000000', sz='4'):
    borders = OxmlElement('w:tblBorders')
    for edge in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        el = OxmlElement('w:' + edge)
        el.set(qn('w:val'), 'single')
        el.set(qn('w:sz'), sz)
        el.set(qn('w:color'), color)
        borders.append(el)
    table._tbl.tblPr.append(borders)


def shade_cell(cell, fill_hex):
    shd = OxmlElement('w:shd')
    shd.set(qn('w:fill'), fill_hex)
    cell._tc.get_or_add_tcPr().append(shd)


def pad_cell(cell, top='60', bottom='60', left='80', right='80'):
    mar = OxmlElement('w:tcMar')
    for edge, val in (('top', top), ('bottom', bottom), ('left', left), ('right', right)):
        el = OxmlElement('w:' + edge)
        el.set(qn('w:w'), val)
        el.set(qn('w:type'), 'dxa')
        mar.append(el)
    cell._tc.get_or_add_tcPr().append(mar)


def add_m1_oval(paragraph, code):
    """M1: código de página en rojo circulado con elipse roja en esquina superior derecha."""
    font_size = 20 if len(code) > 9 else 22
    width = 108 if len(code) > 9 else 96
    xml = (
        '<w:r xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
        'xmlns:v="urn:schemas-microsoft-com:vml">'
        '<w:pict>'
        f'<v:oval style="position:absolute;margin-left:382pt;margin-top:-6pt;width:{width}pt;height:30pt;z-index:10" '
        f'strokecolor="#{RED}" strokeweight="1.5pt" filled="f">'
        '<v:textbox inset="0,3pt,0,0">'
        '<w:txbxContent><w:p><w:pPr><w:jc w:val="center"/></w:pPr>'
        '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/>'
        f'<w:b/><w:color w:val="{RED}"/><w:sz w:val="{font_size}"/></w:rPr>'
        f'<w:t>{code}</w:t></w:r></w:p></w:txbxContent></v:textbox></v:oval>'
        '</w:pict></w:r>'
    )
    paragraph._p.append(parse_xml(xml))


def configure_section(section, code):
    section.page_width = Inches(8.5)
    section.page_height = Inches(11.0)
    section.top_margin = Inches(0.95)
    section.bottom_margin = Inches(0.85)
    section.left_margin = Inches(0.85)
    section.right_margin = Inches(0.85)
    section.header_distance = Inches(0.28)
    section.footer_distance = Inches(0.30)
    section.different_first_page_header_footer = False

    for part in (section.header, section.footer):
        part.is_linked_to_previous = False
        for t in list(part.tables):
            t._tbl.getparent().remove(t._tbl)
        p = part.paragraphs[0]
        p.clear()
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)

    add_m1_oval(section.header.paragraphs[0], code)


def new_doc():
    doc = Document()
    for name, size, bold in (('Normal', 11, False), ('Heading 1', 12, True), ('Heading 2', 11, True)):
        st = doc.styles[name]
        st.font.name = 'Arial'
        st.font.size = Pt(size)
        st.font.bold = bold
        st.font.color.rgb = RGBColor(0, 0, 0)
        st.paragraph_format.space_after = Pt(6)
        st.paragraph_format.line_spacing = 1.15
    doc.core_properties.author = 'José Luis Quispe Vargas'
    return doc


def col_ratios(headers):
    n = len(headers)
    h0 = headers[0].lower()
    if n == 2:
        return [0.80, 0.20] if 'descripción' in h0 else [0.35, 0.65]
    if n == 4:
        if 'ref. n°' in h0:
            return [0.13, 0.60, 0.14, 0.13]
        if 'responsables' in h0:
            return [0.42, 0.14, 0.24, 0.20]
        if 'cargo' in h0:
            return [0.27, 0.31, 0.24, 0.18]
        return [0.20, 0.30, 0.30, 0.20]
    if n == 5:
        if h0 == 'n°':
            return [0.06, 0.56, 0.07, 0.07, 0.24]
        return [0.20] * 5
    if n == 6:
        return [0.18, 0.18, 0.14, 0.14, 0.16, 0.20]
    if n == 7:
        # N° | Hora | Actividad | Responsable | Técnica | Evidencia | Observaciones
        return [0.05, 0.08, 0.24, 0.12, 0.13, 0.11, 0.27]
    return [1.0 / n] * n


def make_table(doc, rows, shade=SHADE_GRAY, red_cols=None, center_cols=None, font_pt=None):
    red_cols = red_cols or set()
    center_cols = center_cols or set()
    total_w = 6.8  # 8.5 - 0.85 - 0.85
    ratios = col_ratios(rows[0])
    t = doc.add_table(rows=1, cols=len(rows[0]))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    set_cell_borders(t)
    for col, ratio in zip(t.columns, ratios):
        col.width = Inches(total_w * ratio)

    size = font_pt or (8.5 if len(rows[0]) >= 7 else 9.0 if len(rows[0]) >= 5 else 9.5)
    for i, row in enumerate(rows):
        cells = t.rows[0].cells if i == 0 else t.add_row().cells
        for j, (cell, val) in enumerate(zip(cells, row)):
            cell.width = Inches(total_w * ratios[j])
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER if i == 0 else WD_CELL_VERTICAL_ALIGNMENT.TOP
            pad_cell(cell)
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.line_spacing = 1.08
            if i == 0:
                shade_cell(cell, shade)
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                p.paragraph_format.keep_with_next = True
                add_rich(p, val, size, True, DARK)
            else:
                if j in center_cols:
                    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                elif len(rows[0]) <= 4 and j == 1 and 'ref. n°' in rows[0][0].lower():
                    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
                base_color = RED if j in red_cols else DARK
                base_bold = j in red_cols
                add_rich(p, val, size, base_bold, base_color)
        if i == 0:
            t.rows[0]._tr.get_or_add_trPr().append(OxmlElement('w:tblHeader'))
        t.rows[i]._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))

    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0)
    sp.paragraph_format.space_after = Pt(4)
    return t


def parse_tables_and_body(doc, lines, start_idx=0, table_shade=SHADE_GRAY, red_cols=None, center_cols=None):
    i = start_idx
    while i < len(lines):
        raw = lines[i]
        line = raw.strip()
        if not line:
            i += 1
            continue
        if line.startswith('<!-- PAGE:'):
            return i
        img_m = re.match(r'^!\[([^\]]*)\]\(([^)]+)\)$', line)
        if img_m:
            img_path = COD_DIR / img_m.group(2)
            if img_path.exists():
                doc.add_picture(str(img_path), width=Inches(6.2))
                doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
                cap = doc.add_paragraph()
                cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
                cap.paragraph_format.space_after = Pt(8)
                add_rich(cap, img_m.group(1), 9.5, False, DARK)
            i += 1
            continue
        if line.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                cells = [c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?', c.replace(' ', '')) for c in cells):
                    rows.append(cells)
                i += 1
            if rows:
                h0 = rows[0][0].lower()
                rc = red_cols
                cc = center_cols
                sh = table_shade
                if 'descripción' in h0:
                    rc = {1}
                    cc = {1}
                elif 'ref. n°' in h0:
                    rc = {0, 3}
                    cc = {0, 2, 3}
                    sh = SHADE_OLIVE
                elif h0 == 'n°' and len(rows[0]) == 5:
                    cc = {0, 2, 3}
                elif h0 == 'n°' and len(rows[0]) == 7:
                    cc = {0, 1}
                make_table(doc, rows, shade=sh, red_cols=rc, center_cols=cc)
            continue
        if line.startswith('## '):
            title = line[3:].strip()
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(8)
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.keep_with_next = True
            if title.startswith(('PLANILLA DE ', 'CONCLUSIONES')):
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                add_rich(p, title, 12, True, DARK)
            else:
                add_rich(p, title, 11.5, True, DARK)
            i += 1
            continue
        if line.startswith('### '):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(6)
            p.paragraph_format.space_after = Pt(3)
            p.paragraph_format.keep_with_next = True
            add_rich(p, line[4:].strip(), 11, True, DARK)
            i += 1
            continue
        if line.startswith('- '):
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Inches(0.22)
            p.paragraph_format.space_after = Pt(3)
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            add_rich(p, '• ' + line[2:], 11)
            i += 1
            continue
        if re.match(r'^\d+\.\s', line):
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Inches(0.20)
            p.paragraph_format.space_after = Pt(3)
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            add_rich(p, line, 11)
            i += 1
            continue

        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(5)
        if line.startswith(('**AUDITORÍA ', '**LEGAJO ', '**“KETANOLAB', '**ÍNDICE GENERAL')):
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            sz = 14 if 'KETANOLAB' in line or 'ÍNDICE' in line else 12
            add_rich(p, line, sz, True)
        elif line.startswith(('**ENTIDAD:', '**PERIODO:', '**Auditoría ', '**Fecha:', '**Software:', '**Equipo auditor:')):
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.space_after = Pt(2)
            add_rich(p, line, 11)
        else:
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            add_rich(p, line, 11)
        i += 1
    return i


def render_cover_and_index(doc, lines, first=True):
    # Split on <!-- PAGE: ... -->
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if line.startswith('<!-- PAGE: COVER'):
            sec = doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE)
            configure_section(sec, 'LC-COD')
            first = False
            i += 1
            for _ in range(4):
                sp = doc.add_paragraph()
                sp.paragraph_format.space_after = Pt(18)
            i = parse_tables_and_body(doc, lines, i)
            continue
        if line.startswith('<!-- PAGE: INDEX'):
            sec = doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE)
            configure_section(sec, 'LC-COD')
            first = False
            i += 1
            i = parse_tables_and_body(doc, lines, i)
            continue
        i += 1
    return first


def render_working_paper(doc, code, md_path, first=True):
    sec = doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE)
    configure_section(sec, code)
    lines = md_path.read_text(encoding='utf-8').splitlines()
    # First H1 becomes centered uppercase title
    idx = 0
    while idx < len(lines):
        if lines[idx].strip().startswith('# '):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_after = Pt(8)
            add_rich(p, lines[idx].strip()[2:].upper(), 13, True)
            idx += 1
            break
        idx += 1
    parse_tables_and_body(doc, lines, idx)
    return False


def render_planillas(doc, md_path, first=True):
    lines = md_path.read_text(encoding='utf-8').splitlines()
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        m = re.match(r'^<!-- PAGE: PLANILLA \| CODE: (\S+) -->$', line)
        if m:
            sec = doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE)
            configure_section(sec, m.group(1))
            first = False
            i += 1
            i = parse_tables_and_body(doc, lines, i, table_shade=SHADE_OLIVE, red_cols={0, 3}, center_cols={0, 2, 3})
            continue
        i += 1
    return first


def render_conclusiones(doc, md_path, first=True):
    sec = doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE)
    configure_section(sec, 'LC-COD-07')
    lines = md_path.read_text(encoding='utf-8').splitlines()
    # Skip top H1; render right-aligned quality box + body
    idx = 0
    while idx < len(lines) and not lines[idx].strip().startswith('|'):
        idx += 1
    # Parse quality box table right-aligned
    rows = []
    while idx < len(lines) and lines[idx].strip().startswith('|'):
        cells = [c.strip() for c in lines[idx].strip().strip('|').split('|')]
        if not all(re.fullmatch(r':?-+:?', c.replace(' ', '')) for c in cells):
            rows.append(cells)
        idx += 1
    if rows:
        t = doc.add_table(rows=len(rows), cols=2)
        t.alignment = WD_TABLE_ALIGNMENT.RIGHT
        t.autofit = False
        set_cell_borders(t)
        widths = [1.45, 2.35]
        for r_i, row in enumerate(rows):
            for c_i, val in enumerate(row):
                cell = t.rows[r_i].cells[c_i]
                cell.width = Inches(widths[c_i])
                pad_cell(cell, '40', '40', '70', '70')
                p = cell.paragraphs[0]
                p.paragraph_format.space_after = Pt(1)
                if r_i == 0:
                    shade_cell(cell, SHADE_GRAY)
                add_rich(p, val, 9, r_i == 0 or c_i == 0)
        doc.add_paragraph().paragraph_format.space_after = Pt(4)
    parse_tables_and_body(doc, lines, idx)
    return False


def render_anexos(doc, md_path, first=True):
    sec = doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE)
    configure_section(sec, 'LC-COD-08')
    lines = md_path.read_text(encoding='utf-8').splitlines()
    idx = 0
    while idx < len(lines):
        if lines[idx].strip().startswith('# '):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_after = Pt(8)
            add_rich(p, lines[idx].strip()[2:].upper(), 13, True)
            idx += 1
            break
        idx += 1
    parse_tables_and_body(doc, lines, idx)
    return False


def build_all(docx_only=False):
    specs = [
        ('LC-COD-00', COD_DIR / 'LC-COD-00_CARATULA_E_INDICE.md', render_cover_and_index),
        ('LC-COD-01', COD_DIR / 'LC-COD-01.md', lambda d, p, f: render_working_paper(d, 'LC-COD-01', p, f)),
        ('LC-COD-02', COD_DIR / 'LC-COD-02.md', lambda d, p, f: render_working_paper(d, 'LC-COD-02', p, f)),
        ('LC-COD-03', COD_DIR / 'LC-COD-03.md', lambda d, p, f: render_working_paper(d, 'LC-COD-03', p, f)),
        ('LC-COD-04', COD_DIR / 'LC-COD-04.md', lambda d, p, f: render_working_paper(d, 'LC-COD-04', p, f)),
        ('LC-COD-05', COD_DIR / 'LC-COD-05.md', lambda d, p, f: render_working_paper(d, 'LC-COD-05', p, f)),
        ('LC-COD-06', COD_DIR / 'LC-COD-06_PLANILLAS_DEFICIENCIAS.md', render_planillas),
        ('LC-COD-07', COD_DIR / 'LC-COD-07_CONCLUSIONES.md', render_conclusiones),
        ('LC-COD-08', COD_DIR / 'LC-COD-08_ANEXOS.md', render_anexos),
    ]

    generated_docx = []
    for code, md_path, fn in specs:
        doc = new_doc()
        if code == 'LC-COD-00':
            fn(doc, md_path.read_text(encoding='utf-8').splitlines(), True)
        else:
            fn(doc, md_path, True)
        out_docx = md_path.with_suffix('.docx')
        doc.save(out_docx)
        generated_docx.append(out_docx)

    # Also build consolidated COD portfolio binder
    binder = new_doc()
    first = True
    for code, md_path, fn in specs:
        if code == 'LC-COD-00':
            first = fn(binder, md_path.read_text(encoding='utf-8').splitlines(), first)
        else:
            first = fn(binder, md_path, first)
    binder_docx = COD_DIR / 'LEGAJO_COD_COMPLETO.docx'
    binder.save(binder_docx)
    generated_docx.append(binder_docx)

    filelist = COD_DIR / 'EXPORTAR_COD.json'
    filelist.write_text(
        json.dumps([p.relative_to(ROOT_DIR).as_posix() for p in generated_docx], ensure_ascii=False, indent=2),
        encoding='utf-8',
    )
    print(json.dumps({'cod_docx_created': len(generated_docx)}, ensure_ascii=True), flush=True)

    if not docx_only:
        subprocess.run(
            [
                'powershell.exe',
                '-NoProfile',
                '-File',
                str(ROOT_DIR / 'herramientas/exportar_word.ps1'),
                '-Root',
                str(ROOT_DIR),
                '-FileList',
                str(filelist),
            ],
            check=True,
        )


if __name__ == '__main__':
    build_all('--docx-only' in sys.argv)
