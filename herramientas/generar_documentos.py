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
REF=re.compile(r'\b(?:(?:LP|PL|LR|LC|EV|PT|H|RT|PA|ACC|COD|SUM|DAT|INF|GOB|R|C)(?:-[A-Z0-9]+)+|R\d{2,3})\b')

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
    for name,size,bold in [('Normal',11,False),('Title',19,True),('Heading 1',12.5,True),('Heading 2',11,True)]:
        st=doc.styles[name];st.font.name='Arial';st.font.size=Pt(size);st.font.bold=bold;st.font.color.rgb=RGBColor(0,0,0)
        st.paragraph_format.space_after=Pt(7);st.paragraph_format.line_spacing=1.12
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
        if first=='papel':return [.18,.54,.28]
        if first in ['código','codigo']:return [.12,.47,.41]
        if first.startswith('pregunta'):return [.39,.35,.26]
        if first=='id':return [.10,.57,.33]
        if first=='integrante':return [.49,.19,.32]
        return [.25,.39,.36]
    if n==4:
        if first=='integrante':return [.32,.27,.17,.24]
        if first=='ambiente':return [.18,.24,.24,.34]
        return [.23,.12,.32,.33]
    if n==6:return [.07,.09,.57,.05,.05,.17] if headers[3:5]==['P','I'] else [.16,.13,.19,.21,.19,.12]
    if n==7:return [.32,.07,.07,.07,.07,.07,.33] if first=='actividad' else [.10,.14,.17,.17,.18,.11,.13]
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
            rich(p,value,10,i==0)
            if value=='X':
                p.alignment=WD_ALIGN_PARAGRAPH.CENTER
                for run in p.runs:style_run(run,10,True,RED)
            if i==0:
                p.paragraph_format.keep_with_next=True
                shading=OxmlElement('w:shd');shading.set(qn('w:fill'),'193B43');cell._tc.get_or_add_tcPr().append(shading)
                for run in p.runs:run.font.color.rgb=RGBColor(255,255,255)
        if i==0:
            repeat=OxmlElement('w:tblHeader');t.rows[0]._tr.get_or_add_trPr().append(repeat)
        t.rows[i]._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
    p=doc.add_paragraph();p.paragraph_format.space_after=Pt(1);p.paragraph_format.line_spacing=1;p.add_run().font.size=Pt(2)
    return t

def organigram(doc):
    diagram_row(doc,['Representación legal\nPedro Teran Gezn y Roger Dante Prado Lafuente'])
    diagram_arrow(doc)
    diagram_row(doc,['Dirección y coordinación de proyectos'])
    diagram_arrow(doc)
    diagram_row(doc,['Desarrollo de software','Calidad y seguridad','Operación y soporte','Administración y clientes'])

def diagram_row(doc,labels):
    t=make_table(doc,[labels])
    for column in t.columns:column.width=Inches(7.1/len(labels))
    for cell in t.rows[0].cells:
        cell.width=Inches(7.1/len(labels))
        cell.paragraphs[0].alignment=WD_ALIGN_PARAGRAPH.CENTER
        cell.paragraphs[0].paragraph_format.space_before=Pt(7)
        cell.paragraphs[0].paragraph_format.space_after=Pt(7)
    return t

def diagram_arrow(doc):
    p=doc.add_paragraph();p.alignment=WD_ALIGN_PARAGRAPH.CENTER;rich(p,'↓',16);p.paragraph_format.keep_with_next=True;p.paragraph_format.space_after=Pt(2)

def architecture(doc):
    diagram_row(doc,['LAB-A - Chiqui Market\nNavegador → PHP/PDO → SQLite\nPedidos, productos y reseñas','LAB-B - VíaPass\nNavegador → Node.js → SQLite\nVehículos, pasos y movimientos'])
    p=doc.add_paragraph();rich(p,'Demostración visual: HTML, CSS y JavaScript estáticos, con estado ficticio en el navegador.',10)

def development_flow(doc):
    p=doc.add_paragraph();p.alignment=WD_ALIGN_PARAGRAPH.CENTER
    rich(p,'Requisitos → Diseño → Desarrollo → Pruebas → Entrega → Soporte',10,True)

def audit_team(doc):
    rows=[['Integrante','Responsabilidad','Papeles','Revisor']]
    for entry in CONFIG['team']:
        rows.append([entry['name'],entry['role'],'LC-'+entry['program']+'-01 a 05',entry['reviewer']])
    make_table(doc,rows)

def picture(doc,caption,path):
    p=doc.add_paragraph();p.alignment=WD_ALIGN_PARAGRAPH.CENTER;p.paragraph_format.keep_with_next=True;p.paragraph_format.space_after=Pt(2)
    shape=p.add_run().add_picture(str(path),width=Inches(6.4))
    if shape.height>Inches(6.8):shape.width=int(shape.width*Inches(6.8)/shape.height);shape.height=Inches(6.8)
    c=doc.add_paragraph();rich(c,caption,9);c.paragraph_format.space_after=Pt(8)

def append_paper(doc,entry,first=True):
    set_section(doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE),entry['code'])
    text=(ROOT/entry['path']).read_text(encoding='utf-8')
    if '.md' in text:raise ValueError('Repository paths in printable source')
    lines=text.splitlines();i=0
    while i<len(lines):
        line=lines[i].strip()
        if not line:i+=1;continue
        if line.startswith('!['):
            m=re.match(r'!\[(.*)\]\((.+)\)$',line);picture(doc,m.group(1),(ROOT/entry['path']).parent/m.group(2));i+=1;continue
        if line=='[[ORGANIGRAMA]]':organigram(doc);i+=1;continue
        if line=='[[ARQUITECTURA]]':architecture(doc);i+=1;continue
        if line=='[[FLUJO_DESARROLLO]]':development_flow(doc);i+=1;continue
        if line=='[[EQUIPO_PLAN]]':audit_team(doc);i+=1;continue
        if line.startswith('|'):
            rows=[]
            while i<len(lines) and lines[i].strip().startswith('|'):
                cells=[c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?',c.replace(' ','')) for c in cells):rows.append(cells)
                i+=1
            make_table(doc,rows);continue
        if line.startswith('# '):
            p=doc.add_paragraph(style='Title');rich(p,line[2:],19,True)
            for run in p.runs:run.font.color.rgb=RGBColor.from_string('193B43')
            i+=1;continue
        if line.startswith('## '):
            p=doc.add_paragraph(style='Heading 1');rich(p,line[3:],12.5,True)
            for run in p.runs:run.font.color.rgb=RGBColor.from_string('193B43')
            i+=1;continue
        if line.startswith('### '):p=doc.add_paragraph(style='Heading 2');rich(p,line[4:],11,True);i+=1;continue
        if re.match(r'^\d+\.\s',line) or line.startswith('- '):p=doc.add_paragraph();rich(p,line);i+=1;continue
        parts=[line];i+=1
        while i<len(lines) and lines[i].strip() and not lines[i].strip().startswith(('#','|','- ')) and not re.match(r'^\d+\.\s',lines[i].strip()) and lines[i].strip()!='[[ORGANIGRAMA]]':
            parts.append(lines[i].strip());i+=1
        p=doc.add_paragraph();rich(p,' '.join(parts))
        if line.startswith(('Responsable:','Objeto:','Procedimiento:')):p.paragraph_format.keep_with_next=True

PHASE_LEGAJO={'LP':'01_LEGAJO_PERMANENTE','PL':'02_LEGAJO_PLANIFICACION','LC':'03_LEGAJO_CORRIENTE','LR':'04_LEGAJO_RESUMEN'}

def build_docx(phase=None):
    outputs=[]
    for entry in CONFIG['documents']:
        if phase and entry['legajo']!=PHASE_LEGAJO[phase]:continue
        doc=setup_doc();append_paper(doc,entry);doc.core_properties.title=entry['title']
        target=(ROOT/entry['path']).with_suffix('.docx');doc.save(target);outputs.append(str(target))
    for leg,name,code,label in [
        ('01_LEGAJO_PERMANENTE','LEGAJO_PERMANENTE','LP','LEGAJO PERMANENTE'),
        ('02_LEGAJO_PLANIFICACION','LEGAJO_PLANIFICACION','PL','LEGAJO DE PLANIFICACIÓN'),
        ('03_LEGAJO_CORRIENTE','LEGAJO_CORRIENTE','LC','LEGAJO CORRIENTE'),
        ('04_LEGAJO_RESUMEN','LEGAJO_RESUMEN','LR','LEGAJO DE RESUMEN'),
    ]:
        if phase and code!=phase:continue
        entries=[e for e in CONFIG['documents'] if e['legajo']==leg]
        if not entries:continue
        doc=setup_doc()
        from generar_aperturas import cover
        cover(doc,code,label,True)
        for entry in entries:append_paper(doc,entry,False)
        doc.core_properties.title=name.replace('_',' ').capitalize()
        target=ROOT/'03_AUDITORIA_SISTEMAS'/leg/(name+'.docx');doc.save(target);outputs.append(str(target))
    return outputs

def main():
    phase=next((arg.split('=',1)[1] for arg in sys.argv if arg.startswith('--phase=')),None)
    if phase not in (None,'LP','PL','LC','LR'):raise ValueError('Phase must be LP, PL, LC or LR')
    outputs=build_docx(phase);print(json.dumps({'docx_created':len(outputs)}),flush=True)
    filelist=ROOT/'03_AUDITORIA_SISTEMAS/00_CONTROL'/('EXPORTAR_'+(phase or 'TODOS')+'.json')
    filelist.write_text(json.dumps([Path(p).relative_to(ROOT).as_posix() for p in outputs],ensure_ascii=False,indent=2),encoding='utf-8')
    if '--docx-only' not in sys.argv:
        subprocess.run(['powershell.exe','-NoProfile','-File',str(ROOT/'herramientas/exportar_word.ps1'),'-Root',str(ROOT),'-FileList',str(filelist)],check=True)
        from registrar_documentos import main as register
        register()

if __name__=='__main__':main()
