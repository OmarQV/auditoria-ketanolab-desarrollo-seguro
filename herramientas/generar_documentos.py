"""Generate editable Letter-size audit papers and matching Word-exported PDFs."""
from pathlib import Path
from datetime import datetime,timezone
import json,re,subprocess,sys
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.enum.section import WD_SECTION_START
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT,WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT=Path(__file__).resolve().parents[1]
CONFIG=json.loads((ROOT/'herramientas/expediente.json').read_text(encoding='utf-8'))
RED='C00000'
REF=re.compile(r'\b(?:(?:LP|PL|LR|LC|EV|PT|H|RT|PA|ACC|COD|SUM|DAT|INF|GOB|R)(?:-[A-Z0-9]+)+|R\d{2,3})\b')

def style_run(run,size=None,bold=False,color='000000'):
    run.font.name='Arial';run.font.bold=bold;run.font.color.rgb=RGBColor.from_string(color)
    if size:run.font.size=Pt(size)

def rich(paragraph,text,size=None,bold=False):
    text=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',text).replace('`','').replace('–','-').replace('—','-')
    for piece in re.split(r'(\*\*[^*]+\*\*)',text):
        explicit=piece.startswith('**') and piece.endswith('**');part=piece[2:-2] if explicit else piece;cursor=0
        for match in REF.finditer(part):
            if match.start()>cursor:style_run(paragraph.add_run(part[cursor:match.start()]),size,bold or explicit)
            style_run(paragraph.add_run(match.group()),size,True,RED);cursor=match.end()
        if cursor<len(part):style_run(paragraph.add_run(part[cursor:]),size,bold or explicit,RED if explicit and part in 'VDIR' and len(part)==1 else '000000')

def setup_doc():
    doc=Document()
    for border in list(doc.styles.element.iter(qn('w:pBdr'))):
        border.getparent().remove(border)
    for name,size,bold in [('Normal',11,False),('Title',16,True),('Heading 1',12,True),('Heading 2',11,True)]:
        st=doc.styles[name];st.font.name='Arial';st.font.size=Pt(size);st.font.bold=bold;st.font.color.rgb=RGBColor(0,0,0)
        st.paragraph_format.space_after=Pt(6);st.paragraph_format.line_spacing=1.08
        if name!='Normal':st.paragraph_format.keep_with_next=True;st.paragraph_format.space_before=Pt(9 if name!='Title' else 0)
    doc.core_properties.author='Equipo de auditoría'
    doc.core_properties.created=datetime.now(timezone.utc);doc.core_properties.modified=datetime.now(timezone.utc)
    return doc

def set_section(section,code):
    section.page_width=Inches(8.5);section.page_height=Inches(11)
    section.top_margin=section.bottom_margin=section.left_margin=section.right_margin=Inches(.7)
    section.header_distance=section.footer_distance=Inches(.25);section.different_first_page_header_footer=False
    for part in [section.header,section.footer]:
        part.is_linked_to_previous=False
        p=part.paragraphs[0];p.clear();p.alignment=WD_ALIGN_PARAGRAPH.RIGHT
        p.paragraph_format.space_before=Pt(0);p.paragraph_format.space_after=Pt(0)
        style_run(p.add_run(code),14,True,RED)

def proportions(headers):
    n=len(headers);first=headers[0].lower()
    if n==2:return [.18,.82] if first in ['referencia','marca'] else [.30,.70]
    if n==3:
        if first.startswith('pregunta'):return [.39,.35,.26]
        if first=='id':return [.10,.57,.33]
        if first=='integrante':return [.49,.19,.32]
        return [.24,.38,.38]
    if n==4:return [.23,.12,.32,.33]
    if n==6:return [.07,.09,.57,.05,.05,.17]
    return [1/n]*n

def make_table(doc,rows):
    t=doc.add_table(rows=1,cols=len(rows[0]));t.alignment=WD_TABLE_ALIGNMENT.LEFT;t.autofit=False
    ratios=proportions(rows[0])
    for column,ratio in zip(t.columns,ratios):column.width=Inches(7.1*ratio)
    borders=OxmlElement('w:tblBorders')
    for key in ['top','left','bottom','right','insideH','insideV']:
        node=OxmlElement('w:'+key)
        for k,v in [('val','single'),('sz','4'),('color','D9D9D9')]:node.set(qn('w:'+k),v)
        borders.append(node)
    t._tbl.tblPr.append(borders)
    for i,row in enumerate(rows):
        cells=t.rows[0].cells if i==0 else t.add_row().cells
        for j,(cell,value) in enumerate(zip(cells,row)):
            cell.width=Inches(7.1*ratios[j]);cell.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
            margins=OxmlElement('w:tcMar')
            for key,val in [('top','65'),('bottom','65'),('left','85'),('right','85')]:
                node=OxmlElement('w:'+key);node.set(qn('w:w'),val);node.set(qn('w:type'),'dxa');margins.append(node)
            cell._tc.get_or_add_tcPr().append(margins)
            p=cell.paragraphs[0];p.paragraph_format.space_before=Pt(0);p.paragraph_format.space_after=Pt(1);p.paragraph_format.line_spacing=1.03
            rich(p,value,9.5,i==0)
            if i==0:
                shading=OxmlElement('w:shd');shading.set(qn('w:fill'),'E9ECEF');cell._tc.get_or_add_tcPr().append(shading)
        if i==0:
            repeat=OxmlElement('w:tblHeader');t.rows[0]._tr.get_or_add_trPr().append(repeat)
        t.rows[i]._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
    p=doc.add_paragraph();p.paragraph_format.space_after=Pt(1);p.paragraph_format.line_spacing=1;p.add_run().font.size=Pt(2)
    return t

def organigram(doc):
    p=doc.add_paragraph();p.alignment=WD_ALIGN_PARAGRAPH.CENTER;rich(p,'Dirección y relación con clientes',11,True);p.paragraph_format.keep_with_next=True
    p=doc.add_paragraph();p.alignment=WD_ALIGN_PARAGRAPH.CENTER;rich(p,'↓',14);p.paragraph_format.keep_with_next=True
    t=make_table(doc,[['Desarrollo de software','Infraestructura y operación','Administración y comercial']])
    for cell in t.rows[0].cells:cell.paragraphs[0].alignment=WD_ALIGN_PARAGRAPH.CENTER

def append_paper(doc,entry,first=True):
    set_section(doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE),entry['code'])
    text=(ROOT/entry['path']).read_text(encoding='utf-8')
    if '.md' in text:raise ValueError('Repository paths in printable source')
    lines=text.splitlines();i=0
    while i<len(lines):
        line=lines[i].strip()
        if not line:i+=1;continue
        if line=='[[ORGANIGRAMA]]':organigram(doc);i+=1;continue
        if line.startswith('|'):
            rows=[]
            while i<len(lines) and lines[i].strip().startswith('|'):
                cells=[c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?',c.replace(' ','')) for c in cells):rows.append(cells)
                i+=1
            make_table(doc,rows);continue
        if line.startswith('# '):p=doc.add_paragraph(style='Title');rich(p,line[2:],16,True);i+=1;continue
        if line.startswith('## '):p=doc.add_paragraph(style='Heading 1');rich(p,line[3:],12,True);i+=1;continue
        if line.startswith('### '):p=doc.add_paragraph(style='Heading 2');rich(p,line[4:],11,True);i+=1;continue
        if re.match(r'^\d+\.\s',line) or line.startswith('- '):p=doc.add_paragraph();rich(p,line);i+=1;continue
        parts=[line];i+=1
        while i<len(lines) and lines[i].strip() and not lines[i].strip().startswith(('#','|','- ')) and not re.match(r'^\d+\.\s',lines[i].strip()) and lines[i].strip()!='[[ORGANIGRAMA]]':
            parts.append(lines[i].strip());i+=1
        p=doc.add_paragraph();rich(p,' '.join(parts))
        if line.startswith(('Responsable:','Objeto:','Procedimiento:')):p.paragraph_format.keep_with_next=True

def build_docx():
    outputs=[]
    for entry in CONFIG['documents']:
        doc=setup_doc();append_paper(doc,entry);doc.core_properties.title=entry['title']
        target=(ROOT/entry['path']).with_suffix('.docx');doc.save(target);outputs.append(str(target))
    for leg,name in [('01_LEGAJO_PERMANENTE','LEGAJO_PERMANENTE'),('02_LEGAJO_PLANIFICACION','LEGAJO_PLANIFICACION')]:
        doc=setup_doc()
        for i,entry in enumerate(e for e in CONFIG['documents'] if e['legajo']==leg):append_paper(doc,entry,i==0)
        doc.core_properties.title=name.replace('_',' ').capitalize()
        target=ROOT/'03_AUDITORIA_SISTEMAS'/leg/(name+'.docx');doc.save(target);outputs.append(str(target))
    return outputs

def main():
    outputs=build_docx();print(json.dumps({'docx_created':len(outputs)}),flush=True)
    if '--docx-only' not in sys.argv:
        subprocess.run(['powershell.exe','-NoProfile','-File',str(ROOT/'herramientas/exportar_word.ps1'),'-Root',str(ROOT)],check=True)
        from registrar_documentos import main as register
        register()

if __name__=='__main__':main()
