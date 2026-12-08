import urllib.parse
"""Verify editable Word files, Letter PDFs, clean print content and corner codes."""
from pathlib import Path
from zipfile import ZipFile
import hashlib,json,re,sys
import pdfplumber
from docx import Document

ROOT=Path(__file__).resolve().parents[1]
EXCLUDE=('99_ANTECEDENTES','04_AVANCES')
CODE=re.compile(r'(?:(?:LP|PL|LC|LR)-(?:\d{2}(?:-[A-Z]+)?|CARATULA|[A-Z]{3}-\d{2})|(?:H|RT)-\d{3})')

def verify():
    errors=[];checked=0;links=0;corner_codes=0
    for f in ROOT.rglob('*.md'):
        if any(x in f.parts for x in (*EXCLUDE,'.git','node_modules','vendor')):continue
        text=f.read_text(encoding='utf-8');checked+=1
        if text.count('```')%2:errors.append(f'Unclosed code block: {f.relative_to(ROOT)}')
        for target in re.findall(r'\]\(([^)]+)\)',text):
            if '://' in target or target.startswith(('#','mailto:')):continue
            target=urllib.parse.unquote(target.split('#')[0])
            if target:
                links+=1
                if not (f.parent/target).exists():errors.append(f'Broken link: {f.relative_to(ROOT)} -> {target}')
    manifest=json.loads((ROOT/'03_AUDITORIA_SISTEMAS/00_CONTROL/MANIFIESTO_PDF.json').read_text(encoding='utf-8'))
    for entry in manifest['files']:
        path=ROOT/entry['path']
        if hashlib.sha256(path.read_bytes()).hexdigest()!=entry['sha256']:errors.append(f'PDF integrity: {entry["path"]}')
        with pdfplumber.open(path) as pdf:
            if len(pdf.pages)!=entry['pages']:errors.append(f'Page count: {entry["path"]}')
            for i,page in enumerate(pdf.pages,1):
                if abs(page.width-612)>.1 or abs(page.height-792)>.1:errors.append(f'Not Letter: {entry["path"]} {i}')
                text=page.extract_text() or ''
                if len(text.strip())<100:errors.append(f'Near blank page: {entry["path"]} {i}')
                if re.search(r'\.md\b|\bPágina\s+\d|\bFolio\s+\d|Emisión del entregable\s*:?\s*\d|Versión\s+1\.0|pendiente por confirmar',text,re.I):errors.append(f'Print residue: {entry["path"]} {i}')
                for chars in ([c for c in page.chars if c['top']<42],[c for c in page.chars if c['bottom']>750]):
                    label=''.join(c['text'] for c in chars).strip()
                    if not CODE.fullmatch(label):errors.append(f'Corner contains extra text: {entry["path"]} {i} {label!r}')
                    else:corner_codes+=1
                    for c in chars:
                        if not c['text'].strip():continue
                        color=c.get('non_stroking_color') or ()
                        if len(color)!=3 or color[0]<.65 or color[1]>.05 or color[2]>.05 or c['size']<13.5:
                            errors.append(f'Corner styling: {entry["path"]} {i}');break
    for entry in manifest['word_files']:
        path=ROOT/entry['path']
        if hashlib.sha256(path.read_bytes()).hexdigest()!=entry['sha256']:errors.append(f'Word integrity: {entry["path"]}')
        doc=Document(path)
        for section in doc.sections:
            if round(section.page_width.twips)!=12240 or round(section.page_height.twips)!=15840:errors.append(f'Word paper size: {entry["path"]}')
            for part in [section.header,section.footer]:
                label=''.join(p.text for p in part.paragraphs).strip()
                if not CODE.fullmatch(label):errors.append(f'Word corner extra content: {entry["path"]}')
                for p in part.paragraphs:
                    for run in p.runs:
                        if run.text.strip() and (run.font.color.rgb is None or str(run.font.color.rgb)!='C00000' or not run.bold or run.font.size.pt!=14):errors.append(f'Word corner format: {entry["path"]}')
        with ZipFile(path) as z:
            xml=z.read('word/document.xml').decode('utf-8')
            if 'documentProtection' in xml or re.search(r'<w:instrText[^>]*>\s*(PAGE|NUMPAGES)',xml):errors.append(f'Word protection or page fields: {entry["path"]}')
            if re.search(r'\.md\b',xml,re.I):errors.append(f'Markdown path in Word: {entry["path"]}')
    result={'active_markdown':checked,'local_links':links,'pdf_files':len(manifest['files']),'word_files':len(manifest['word_files']),'verified_corner_codes':corner_codes,'paper_size':'LETTER','errors':errors}
    print(json.dumps(result,ensure_ascii=True));return result

if __name__=='__main__':sys.exit(bool(verify()['errors']))
