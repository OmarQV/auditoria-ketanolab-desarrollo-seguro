"""Render the controlled LP/PL Markdown sources and assemble printable binders."""
from pathlib import Path
import hashlib, html, io, json, re
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether
from reportlab.graphics.shapes import Drawing, Rect, String, Line
from pypdf import PdfReader, PdfWriter

ROOT=Path(__file__).resolve().parents[1]
CONFIG=json.loads((ROOT/'herramientas/expediente.json').read_text(encoding='utf-8'))
PAGE_W,PAGE_H=A4
MARGIN=46
WIDTH=PAGE_W-2*MARGIN
AUDIT_RED=colors.HexColor('#C00000')
REFERENCE_DATE=CONFIG.get('reference_date','2026-11-12')
AUDIT_REFERENCE=re.compile(r'\b(?:(?:LP|PL|LR|LC|EV|PT|H|RT|PA|ACC|COD|SUM|DAT|INF|GOB|R)(?:-[A-Z0-9]+)+|R\d{2,3})\b')
FONT_FILES=[
    (Path('C:/Windows/Fonts/arial.ttf'),Path('C:/Windows/Fonts/arialbd.ttf')),
    (Path('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'),Path('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')),
]
for normal,bold in FONT_FILES:
    if normal.exists() and bold.exists():
        pdfmetrics.registerFont(TTFont('Audit',str(normal)))
        pdfmetrics.registerFont(TTFont('AuditBold',str(bold)))
        pdfmetrics.registerFontFamily('Audit',normal='Audit',bold='AuditBold',italic='Audit',boldItalic='AuditBold')
        break
else:
    raise RuntimeError('Install Arial or DejaVu Sans to preserve Spanish text.')

STYLE={
    'title':ParagraphStyle('Title',fontName='AuditBold',fontSize=19,leading=23,textColor=colors.black,spaceAfter=13,keepWithNext=True),
    'h2':ParagraphStyle('Heading',fontName='AuditBold',fontSize=12.2,leading=16,spaceBefore=12,spaceAfter=6,keepWithNext=True,textColor=colors.black),
    'h3':ParagraphStyle('Subheading',fontName='AuditBold',fontSize=10.8,leading=14,spaceBefore=9,spaceAfter=5,keepWithNext=True,textColor=colors.black),
    'body':ParagraphStyle('Body',fontName='Audit',fontSize=10.2,leading=14.4,spaceAfter=5,alignment=TA_LEFT,textColor=colors.black,splitLongWords=True),
    'cell':ParagraphStyle('Cell',fontName='Audit',fontSize=9.0,leading=12.4,spaceAfter=0,textColor=colors.black,splitLongWords=True),
    'head':ParagraphStyle('CellHead',fontName='AuditBold',fontSize=9,leading=12.4,textColor=colors.black),
    'small':ParagraphStyle('Small',fontName='Audit',fontSize=8.5,leading=11.5,spaceAfter=6,textColor=colors.black),
}

def inline(s):
    s=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',s)
    s=s.replace('`','').replace('–','-').replace('—','-').replace('‑','-')
    s=html.escape(s)
    s=re.sub(r'\*\*([^*]+)\*\*',r'<b>\1</b>',s)
    s=AUDIT_REFERENCE.sub(lambda m:f'<font color="#C00000"><b>{m.group(0)}</b></font>',s)
    return re.sub(r'<b>([VDIR✓✗])</b>',r'<font color="#C00000"><b>\1</b></font>',s)

def p(s,style='body'):
    return Paragraph(inline(s),STYLE[style])

def table(rows):
    metadata=rows[0][0]=='Control del documento'
    if metadata:
        values={r[0]:r[1] for r in rows[1:]}
        rows=[['Control documental','Identificación y responsabilidad'],
              ['Referencia',f"{values['Referencia']} · Fecha de referencia {values['Fecha de referencia']}"],
              ['Encargo','Ketanolab · Chiqui Market y VíaPass'],
              ['Preparación',values['Preparación']],['Estado',values['Estado']]]
    cols=len(rows[0])
    headers=[x.lower() for x in rows[0]]
    if cols==2:
        widths=[WIDTH*.30,WIDTH*.70]
    elif cols==3:
        if headers[0].startswith('pregunta'):
            widths=[WIDTH*.38,WIDTH*.36,WIDTH*.26]
        elif headers[0]=='id':
            widths=[WIDTH*.10,WIDTH*.57,WIDTH*.33]
        else:
            widths=[WIDTH*.20,WIDTH*.40,WIDTH*.40]
    elif cols==4:
        widths=[WIDTH*.21,WIDTH*.13,WIDTH*.33,WIDTH*.33]
    elif cols==6 and 'p' in headers and 'i' in headers:
        widths=[32,52,WIDTH-32-52-21-21-68,21,21,68]
    else:
        widths=[WIDTH/cols]*cols
    data=[[p(f'**{cell}**' if rows[0][0]=='Marca' and i>0 and j==0 else cell,'head' if i==0 else 'cell') for j,cell in enumerate(row)] for i,row in enumerate(rows)]
    t=Table(data,colWidths=widths,repeatRows=1,hAlign='LEFT',splitByRow=1)
    t.setStyle(TableStyle([
        ('BACKGROUND',(0,0),(-1,0),colors.HexColor('#e9ecef')),
        ('VALIGN',(0,0),(-1,-1),'TOP'),
        ('LEFTPADDING',(0,0),(-1,-1),7),('RIGHTPADDING',(0,0),(-1,-1),7),
        ('TOPPADDING',(0,0),(-1,-1),3 if metadata else 5),('BOTTOMPADDING',(0,0),(-1,-1),3 if metadata else 5),
        ('LINEBELOW',(0,0),(-1,0),.6,colors.HexColor('#5d6268')),
        ('LINEBELOW',(0,1),(-1,-1),.3,colors.HexColor('#cfd3d7')),
    ]))
    return t

def organigram():
    d=Drawing(WIDTH,186)
    d.add(String(WIDTH/2,172,'Modelo funcional elaborado para validación',fontName='Audit',fontSize=9,textAnchor='middle'))
    x=WIDTH/2-108
    d.add(Rect(x,111,216,44,fillColor=colors.HexColor('#f1f3f5'),strokeColor=colors.black,strokeWidth=.6))
    d.add(String(WIDTH/2,137,'Dirección y relación con clientes',fontName='AuditBold',fontSize=10,textAnchor='middle'))
    d.add(String(WIDTH/2,121,'Interlocutor: Roger Prado',fontName='Audit',fontSize=9,textAnchor='middle'))
    positions=[(0,'Desarrollo de software','Requisitos código y pruebas'),(WIDTH/3+2,'Infraestructura y operación','Cuentas despliegue y copias'),(2*WIDTH/3+4,'Administración y comercial','Documentos y coordinación')]
    d.add(Line(WIDTH/2,111,WIDTH/2,91,strokeWidth=.6))
    d.add(Line(79,91,WIDTH-79,91,strokeWidth=.6))
    bw=(WIDTH-12)/3
    for xx,title,desc in positions:
        cx=xx+bw/2
        d.add(Line(cx,91,cx,73,strokeWidth=.6))
        d.add(Rect(xx,22,bw,51,fillColor=colors.white,strokeColor=colors.black,strokeWidth=.6))
        d.add(String(cx,55,title,fontName='AuditBold',fontSize=8.5,textAnchor='middle'))
        d.add(String(cx,39,desc,fontName='Audit',fontSize=7.8,textAnchor='middle'))
    d.add(String(WIDTH/2,6,'Las funciones pueden recaer en una misma persona; responsables por relevar.',fontName='Audit',fontSize=8,textAnchor='middle'))
    return d

def parse_markdown(text):
    lines=text.splitlines()
    flow=[]
    i=0
    while i<len(lines):
        line=lines[i].strip()
        if not line:
            i+=1;continue
        if line=='[[ORGANIGRAMA]]':
            flow.extend([organigram(),Spacer(1,8)]);i+=1;continue
        if line.startswith('|'):
            rows=[]
            while i<len(lines) and lines[i].strip().startswith('|'):
                cells=[c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?',c.replace(' ','')) for c in cells):
                    rows.append(cells)
                i+=1
            if any(len(r)!=len(rows[0]) for r in rows):
                raise ValueError('Malformed table')
            flow.extend([table(rows),Spacer(1,7)])
            continue
        if line.startswith('# '):
            flow.append(p(line[2:],'title'));i+=1;continue
        if line.startswith('## '):
            flow.append(p(line[3:],'h2'));i+=1;continue
        if line.startswith('### '):
            j=i+1
            while j<len(lines) and not lines[j].strip().startswith('#'):
                j+=1
            block=[p(line[4:],'h3')]+parse_markdown('\n'.join(lines[i+1:j]))
            flow.append(KeepTogether(block));i=j;continue
        if re.match(r'^\d+\.\s',line):
            flow.append(p(line));i+=1;continue
        if line.startswith('- '):
            flow.append(p('• '+line[2:]));i+=1;continue
        paragraph=[line]
        i+=1
        while i<len(lines) and lines[i].strip() and not lines[i].strip().startswith(('#','|','- ')) and not re.match(r'^\d+\.\s',lines[i].strip()) and lines[i].strip()!='[[ORGANIGRAMA]]':
            paragraph.append(lines[i].strip());i+=1
        para=p(' '.join(paragraph))
        if line.startswith('Responsable:'):
            para.keepWithNext=True
        flow.append(para)
    return flow

def page_decoration(code,title):
    def draw(c,doc):
        c.saveState()
        c.setFillColor(colors.black)
        c.setFont('AuditBold',8.5)
        c.drawString(MARGIN,PAGE_H-28,'KETANOLAB  |  AUDITORÍA ACADÉMICA DE SISTEMAS')
        c.setFillColor(AUDIT_RED if code!='ÍNDICE' else colors.black)
        c.setFont('AuditBold',9)
        c.drawRightString(PAGE_W-MARGIN,PAGE_H-28,code)
        c.setStrokeColor(colors.HexColor('#b7bdc3'))
        c.setLineWidth(.4);c.line(MARGIN,42,PAGE_W-MARGIN,42)
        c.setFillColor(AUDIT_RED if code!='ÍNDICE' else colors.black)
        c.setFont('AuditBold',8.5)
        c.drawString(MARGIN,29,code)
        c.setFillColor(colors.black)
        c.setFont('Audit',7.8)
        c.drawRightString(PAGE_W-MARGIN,29,f'Página {doc.page}')
        c.restoreState()
    return draw

def render_one(entry):
    source=ROOT/entry['path']
    destination=source.with_suffix('.pdf')
    doc=SimpleDocTemplate(str(destination),pagesize=A4,rightMargin=MARGIN,leftMargin=MARGIN,topMargin=53,bottomMargin=54,
        title=f"{entry['code']} {entry['title']}",author='Equipo de auditoría académica',subject='Ketanolab Chiqui Market y VíaPass')
    draw=page_decoration(entry['code'],entry['title'])
    doc.build(parse_markdown(source.read_text(encoding='utf-8')),onFirstPage=draw,onLaterPages=draw)
    reader=PdfReader(destination)
    if not reader.pages: raise RuntimeError(f'Empty PDF: {destination}')
    return {'path':destination.relative_to(ROOT).as_posix(),'pages':len(reader.pages),'sha256':hashlib.sha256(destination.read_bytes()).hexdigest()}

def binder(entries,name):
    folder=ROOT/Path(entries[0]['path']).parent
    documents=[PdfReader((ROOT/e['path']).with_suffix('.pdf')) for e in entries]
    title='Legajo permanente' if 'PERMANENTE' in name else 'Legajo de planificación'
    index_path=folder/(name.replace('.pdf','_INDICE_TEMP.pdf'))
    index_rows=[['Referencia','Documento','Folio inicial']]
    page=2
    for entry,reader in zip(entries,documents):
        index_rows.append([entry['code'],entry['title'],str(page)])
        page+=len(reader.pages)
    date_label='/'.join(reversed(REFERENCE_DATE.split('-')))
    flow=[p(title,'title'),p('Índice de impresión','h2'),p(f'Ketanolab S.R.L. · Chiqui Market y VíaPass · Fecha de referencia {date_label}'),
        p('Documentos elaborados para el encargo académico. Las fuentes empresariales, los modelos y los planes se identifican en cada sección. Los anexos legales originales se incorporan por separado al recibirse.'),
        table(index_rows),Spacer(1,10),p('Orden: índice de impresión, documentos individuales y anexos restringidos bajo custodia. El folio global figura al pie; cada documento conserva su referencia y página interna.','small')]
    doc=SimpleDocTemplate(str(index_path),pagesize=A4,leftMargin=MARGIN,rightMargin=MARGIN,topMargin=53,bottomMargin=54,title=title)
    doc.build(flow,onFirstPage=page_decoration('ÍNDICE',title),onLaterPages=page_decoration('ÍNDICE',title))
    index_reader=PdfReader(index_path)
    if len(index_reader.pages)!=1:
        raise RuntimeError('The binder index must fit one page for its folio offsets.')
    writer=PdfWriter()
    writer.append(index_reader)
    for entry,reader in zip(entries,documents):
        writer.append(reader,outline_item=f"{entry['code']} {entry['title']}")
    total=len(writer.pages)
    for number,page in enumerate(writer.pages,1):
        overlay=io.BytesIO()
        c=canvas.Canvas(overlay,pagesize=A4)
        c.setFont('Audit',7.3)
        c.drawCentredString(PAGE_W/2,15,f'{title}  |  Folio {number} de {total}')
        c.save();overlay.seek(0)
        page.merge_page(PdfReader(overlay).pages[0])
    writer.add_metadata({'/Title':title,'/Author':'Equipo de auditoría académica','/Subject':'Expediente de Ketanolab con aplicaciones de referencia'})
    output=folder/name
    with output.open('wb') as handle: writer.write(handle)
    index_path.unlink()
    return {'path':output.relative_to(ROOT).as_posix(),'pages':total,'sha256':hashlib.sha256(output.read_bytes()).hexdigest()}

def main():
    manifest=[]
    for entry in CONFIG['documents']:
        manifest.append(render_one(entry))
    for leg,name in [('01_LEGAJO_PERMANENTE','LEGAJO_PERMANENTE.pdf'),('02_LEGAJO_PLANIFICACION','LEGAJO_PLANIFICACION.pdf')]:
        entries=[e for e in CONFIG['documents'] if e['legajo']==leg]
        manifest.append(binder(entries,name))
    control=ROOT/'03_AUDITORIA_SISTEMAS/00_CONTROL'
    control.mkdir(parents=True,exist_ok=True)
    (control/'MANIFIESTO_PDF.json').write_text(json.dumps({'reference_date':REFERENCE_DATE,'audit_reference_color':'#C00000','files':manifest},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(json.dumps({'individual_documents':len(CONFIG['documents']),'pdf_files':len(manifest),'binders':manifest[-2:]},ensure_ascii=True))

if __name__=='__main__': main()
