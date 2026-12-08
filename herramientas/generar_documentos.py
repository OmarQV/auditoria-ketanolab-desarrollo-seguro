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
# Formato del cartapacio (códigos rojos en las esquinas, pie de firmas, óvalo de carátula y referencias en rojo).
# Desactivado: los Word/PDF se generan con texto negro y sin encabezado ni pie. Poner True para restaurarlo.
FORMATO_AUDITORIA=False
RED='C00000' if FORMATO_AUDITORIA else '000000'
CODE_PT=14
ENTITY=['KETANOLAB S.R.L.','AUDITORÍA DE SISTEMAS','AL '+'/'.join(reversed(CONFIG.get('reference_date','2026-12-07').split('-')))]
MARKS={'V':'Verificado directamente con el soporte','D':'Diferencia identificada y documentada','I':'Información obtenida por indagación, con referencia de contraste','R':'Revisión efectuada y registrada'}
USED_MARKS=set()

def initials(names):
    """'Omar Quispe Vargas y José Luis …' -> 'O.Q.V. / J.L.…'. Sin nombre propio devuelve ''."""
    out=[]
    for name in re.split(r'\s+y\s+|;|,',names or ''):
        words=[w for w in re.findall(r'[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+',name) if w not in ('Todos','Cada','Equipo','Responsables','Revisor')]
        if len(words)>=2:out.append('.'.join(w[0] for w in words)+'.')
    return ' / '.join(out)

def reviewer_of(entry):
    if entry.get('reviewer'):return entry['reviewer']
    m=re.match(r'LC-([A-Z]+)-',entry['code'])
    if m:
        for t in CONFIG['team']:
            if t['program']==m.group(1):return t['reviewer']
    return ''
REF=re.compile(r'\b(?:(?:LP|PL|LR|LC|EV|PT|H|RT|PA|ACC|COD|SUM|DAT|INF|GOB|R|C|N)(?:-[A-Z0-9]+)+|R\d{2,3}|v5\.0\.0-\d+(?:\.\d+)+)\b')

def style_run(run,size=None,bold=False,color='000000'):
    run.font.name='Arial';run.font.bold=bold;run.font.color.rgb=RGBColor.from_string(color)
    if size:run.font.size=Pt(size)

def rich(paragraph,text,size=None,bold=False):
    text=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',text).replace('`','').replace('–','-').replace('—','-').replace('<br>','\n')
    for piece in re.split(r'(\*\*[^*]+\*\*)',text):
        explicit=piece.startswith('**') and piece.endswith('**');part=piece[2:-2] if explicit else piece;cursor=0
        for match in REF.finditer(part):
            if match.start()>cursor:style_run(paragraph.add_run(part[cursor:match.start()]),size,bold or explicit)
            style_run(paragraph.add_run(match.group()),size,True,RED);cursor=match.end()
        if explicit and part in MARKS:USED_MARKS.add(part)
        if cursor<len(part):style_run(paragraph.add_run(part[cursor:]),size,bold or explicit,RED if explicit and part in MARKS else '000000')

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

def set_section(section,code,firma=None,landscape=False):
    """Formato de la skill formato-legajos-auditoria: código rojo arriba a la derecha y,
    en hojas de trabajo, tabla «Preparado por / Fecha / Supervisado por / Fecha» al pie."""
    section.page_width,section.page_height=(Inches(11),Inches(8.5)) if landscape else (Inches(8.5),Inches(11))
    section.top_margin=section.bottom_margin=section.left_margin=section.right_margin=Inches(.7)
    section.header_distance=section.footer_distance=Inches(.25);section.different_first_page_header_footer=False
    for part in [section.header,section.footer]:
        part.is_linked_to_previous=False
        for t in list(part.tables):t._tbl.getparent().remove(t._tbl)
        p=part.paragraphs[0];p.clear();p.paragraph_format.space_before=Pt(0);p.paragraph_format.space_after=Pt(0)
    if not FORMATO_AUDITORIA:return
    h=section.header.paragraphs[0];h.alignment=WD_ALIGN_PARAGRAPH.RIGHT;style_run(h.add_run(code),CODE_PT,True,RED)
    if firma is None:
        f=section.footer.paragraphs[0];f.alignment=WD_ALIGN_PARAGRAPH.RIGHT;style_run(f.add_run(code),CODE_PT,True,RED)
    else:
        width=Inches(9.6 if landscape else 7.1)
        t=section.footer.add_table(1,4,width);t.alignment=WD_TABLE_ALIGNMENT.CENTER
        borders=OxmlElement('w:tblBorders')
        for key in ['top','left','bottom','right','insideH','insideV']:
            node=OxmlElement('w:'+key)
            for k,v in [('val','single'),('sz','4'),('color','000000')]:node.set(qn('w:'+k),v)
            borders.append(node)
        t._tbl.tblPr.append(borders)
        for cell,(label,value) in zip(t.rows[0].cells,[('Preparado por:',firma[0]),('Fecha:',''),('Supervisado por:',firma[1]),('Fecha:','')]):
            p=cell.paragraphs[0];p.paragraph_format.space_after=Pt(0)
            style_run(p.add_run(label+(' '+value if value else '')),9,True)
        section.footer.paragraphs[0]._p.getparent().remove(section.footer.paragraphs[0]._p)
        section.footer._element.append(OxmlElement('w:p'))

def oval(paragraph,text):
    """Óvalo con las siglas del legajo en rojo (carátulas e índices)."""
    if not FORMATO_AUDITORIA:return
    from docx.oxml import parse_xml
    xml=('<w:r xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:v="urn:schemas-microsoft-com:vml"><w:pict>'
         '<v:oval style="position:absolute;margin-left:340pt;margin-top:-10pt;width:118pt;height:56pt;z-index:1" strokecolor="black" strokeweight="1pt" filled="f">'
         '<v:textbox inset="0,5pt,0,0"><w:txbxContent><w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>'
         f'<w:b/><w:color w:val="{RED}"/><w:sz w:val="60"/></w:rPr><w:t>{text}</w:t></w:r></w:p></w:txbxContent></v:textbox></v:oval></w:pict></w:r>')
    paragraph._p.append(parse_xml(xml))

def entity_block(doc,title,siglas=None):
    """Encabezado de cada papel: entidad, tipo de auditoría, fecha de corte y título subrayado."""
    for i,line in enumerate(ENTITY):
        p=doc.add_paragraph();p.alignment=WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_before=Pt(0);p.paragraph_format.space_after=Pt(0);p.paragraph_format.keep_with_next=True
        style_run(p.add_run(line),10.5,True)
        if i==0 and siglas:oval(p,siglas)
    p=doc.add_paragraph();p.alignment=WD_ALIGN_PARAGRAPH.CENTER;p.paragraph_format.space_before=Pt(4);p.paragraph_format.space_after=Pt(10)
    p.paragraph_format.keep_with_next=True
    rich(p,title.upper(),11,True)
    for r in p.runs:r.font.underline=True

def tr_legend(doc):
    """Leyenda T/R con las marcas usadas en el papel."""
    if not USED_MARKS:return
    p=doc.add_paragraph();p.paragraph_format.space_before=Pt(8);p.paragraph_format.space_after=Pt(1);p.paragraph_format.keep_with_next=True
    style_run(p.add_run('T/R'),10,True,RED)
    for m in [x for x in MARKS if x in USED_MARKS]:
        p=doc.add_paragraph();p.paragraph_format.space_after=Pt(0);p.paragraph_format.keep_with_next=True
        style_run(p.add_run(m+'   '),9.5,True,RED);style_run(p.add_run(MARKS[m]),9.5)
    USED_MARKS.clear()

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
    if n==6:return [.07,.09,.57,.05,.05,.17]
    if n==7:return [.32,.07,.07,.07,.07,.07,.33]
    return [1/n]*n

def content_ratios(rows):
    """Anchos proporcionales al texto de cada columna (hojas horizontales del legajo corriente)."""
    n=len(rows[0]);w=[max(7,min(70,sum(len(r[c]) if c<len(r) else 0 for r in rows)/len(rows))) for c in range(n)]
    return [x/sum(w) for x in w]

def make_table(doc,rows):
    t=doc.add_table(rows=1,cols=len(rows[0]));t.alignment=WD_TABLE_ALIGNMENT.LEFT;t.autofit=False
    ratios=proportions(rows[0]) if doc.sections[-1].page_width<doc.sections[-1].page_height else content_ratios(rows);W=(doc.sections[-1].page_width-doc.sections[-1].left_margin-doc.sections[-1].right_margin)/914400
    for column,ratio in zip(t.columns,ratios):column.width=Inches(W*ratio)
    borders=OxmlElement('w:tblBorders')
    for key in ['top','left','bottom','right','insideH','insideV']:
        node=OxmlElement('w:'+key)
        for k,v in [('val','single'),('sz','4'),('color','000000')]:node.set(qn('w:'+k),v)
        borders.append(node)
    t._tbl.tblPr.append(borders)
    for i,row in enumerate(rows):
        cells=t.rows[0].cells if i==0 else t.add_row().cells
        for j,(cell,value) in enumerate(zip(cells,row)):
            cell.width=Inches(W*ratios[j]);cell.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
            margins=OxmlElement('w:tcMar')
            for key,val in [('top','65'),('bottom','65'),('left','85'),('right','85')]:
                node=OxmlElement('w:'+key);node.set(qn('w:w'),val);node.set(qn('w:type'),'dxa');margins.append(node)
            cell._tc.get_or_add_tcPr().append(margins)
            p=cell.paragraphs[0];p.paragraph_format.space_before=Pt(0);p.paragraph_format.space_after=Pt(1);p.paragraph_format.line_spacing=1.03
            rich(p,value,8 if len(rows[0])>5 else 9 if len(rows[0])>3 else 10,i==0)
            if value=='X':
                p.alignment=WD_ALIGN_PARAGRAPH.CENTER
                for run in p.runs:style_run(run,10,True,RED)
            if i==0:
                p.paragraph_format.keep_with_next=True
                shading=OxmlElement('w:shd');shading.set(qn('w:fill'),'D9D9D9');cell._tc.get_or_add_tcPr().append(shading)
                p.alignment=WD_ALIGN_PARAGRAPH.CENTER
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

def append_paper(doc,entry,first=True):
    code=entry['code'];sheet=code.endswith('-00') or code.endswith('CARATULA')
    firma=None if sheet or code.startswith('LC-') else (initials(entry.get('author','')),initials(reviewer_of(entry)))
    set_section(doc.sections[-1] if first else doc.add_section(WD_SECTION_START.NEW_PAGE),code,firma,entry.get('landscape',False))
    USED_MARKS.clear()
    text=(ROOT/entry['path']).read_text(encoding='utf-8')
    if '.md' in text:raise ValueError('Repository paths in printable source')
    lines=text.splitlines();i=0
    while i<len(lines):
        line=lines[i].strip()
        if not line:i+=1;continue
        if line.startswith('Marcas:'):i+=1;continue
        m=re.match(r'^!\[([^\]]*)\]\(([^)]+)\)$',line)
        if m:
            img=(ROOT/entry['path']).parent/m.group(2)
            if img.exists():
                maxw=Inches(8.5) if doc.sections[-1].page_width>doc.sections[-1].page_height else Inches(6.5)
                doc.add_picture(str(img),width=maxw);doc.paragraphs[-1].alignment=WD_ALIGN_PARAGRAPH.CENTER
                p=doc.add_paragraph();p.alignment=WD_ALIGN_PARAGRAPH.CENTER;p.paragraph_format.space_after=Pt(6);rich(p,m.group(1),9)
            i+=1;continue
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
            entity_block(doc,line[2:],code.split('-')[0] if code.endswith('-00') else None)
            i+=1;continue
        if line.startswith('## '):
            p=doc.add_paragraph(style='Heading 1');rich(p,line[3:],11,True)
            i+=1;continue
        if line.startswith('### '):p=doc.add_paragraph(style='Heading 2');rich(p,line[4:],11,True);i+=1;continue
        if re.match(r'^\d+\.\s',line) or line.startswith('- '):p=doc.add_paragraph();rich(p,line);i+=1;continue
        parts=[line];i+=1
        while i<len(lines) and lines[i].strip() and not lines[i].strip().startswith(('#','|','- ')) and not re.match(r'^\d+\.\s',lines[i].strip()) and lines[i].strip()!='[[ORGANIGRAMA]]':
            parts.append(lines[i].strip());i+=1
        p=doc.add_paragraph();rich(p,' '.join(parts))
        if line.startswith(('Responsable:','Objeto:','Procedimiento:')):p.paragraph_format.keep_with_next=True
    tr_legend(doc)

def build_docx(phase=None):
    outputs=[]
    for entry in CONFIG['documents']:
        if phase and not entry['code'].startswith(phase+'-'):continue
        doc=setup_doc();append_paper(doc,entry);doc.core_properties.title=entry['title']
        target=(ROOT/entry['path']).with_suffix('.docx');doc.save(target);outputs.append(str(target))
    for leg,name in [('01_LEGAJO_PERMANENTE','LEGAJO_PERMANENTE'),('02_LEGAJO_PLANIFICACION','LEGAJO_PLANIFICACION')]:
        code='LP' if leg.startswith('01_') else 'PL'
        if phase and code!=phase:continue
        doc=setup_doc()
        from generar_aperturas import cover
        cover(doc,code,'LEGAJO PERMANENTE' if code=='LP' else 'LEGAJO DE PLANIFICACIÓN',True)
        for entry in (e for e in CONFIG['documents'] if e['legajo']==leg):append_paper(doc,entry,False)
        doc.core_properties.title=name.replace('_',' ').capitalize()
        target=ROOT/'03_AUDITORIA_SISTEMAS'/leg/(name+'.docx');doc.save(target);outputs.append(str(target))
    return outputs

def main():
    phase=next((arg.split('=',1)[1] for arg in sys.argv if arg.startswith('--phase=')),None)
    if phase not in (None,'LP','PL','LC'):raise ValueError('Phase must be LP, PL or LC')
    outputs=build_docx(phase);print(json.dumps({'docx_created':len(outputs)}),flush=True)
    filelist=ROOT/'03_AUDITORIA_SISTEMAS/00_CONTROL'/('EXPORTAR_'+(phase or 'TODOS')+'.json')
    filelist.write_text(json.dumps([Path(p).relative_to(ROOT).as_posix() for p in outputs],ensure_ascii=False,indent=2),encoding='utf-8')
    if '--docx-only' not in sys.argv:
        subprocess.run(['powershell.exe','-NoProfile','-File',str(ROOT/'herramientas/exportar_word.ps1'),'-Root',str(ROOT),'-FileList',str(filelist)],check=True)
        from registrar_documentos import main as register
        register()

if __name__=='__main__':main()
