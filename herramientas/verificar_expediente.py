"""Read-only checks of active documentation, PDF integrity and navigation."""
from pathlib import Path
import hashlib,json,re,sys
from pypdf import PdfReader
from pypdf.generic import ContentStream

ROOT=Path(__file__).resolve().parents[1]
EXCLUDE=('99_ANTECEDENTES','04_AVANCES')
REFERENCE=re.compile(r'\b(?:(?:LP|PL|LR|LC|EV|PT|H|RT|PA|ACC|COD|SUM|DAT|INF|GOB|R)(?:-[A-Z0-9]+)+|R\d{2,3})\b')

def red_references(page,reader):
    color=(0.,0.,0.);stack=[];red=0;wrong=[]
    for operands,operator in ContentStream(page.get_contents(),reader).operations:
        if operator==b'q': stack.append(color)
        elif operator==b'Q': color=stack.pop() if stack else (0.,0.,0.)
        elif operator==b'rg': color=tuple(float(v) for v in operands)
        elif operator==b'g': color=(float(operands[0]),)*3
        elif operator in (b'Tj',b'TJ'):
            text=''.join(x for x in (operands[0] if operator==b'TJ' else operands) if isinstance(x,str))
            matches=REFERENCE.findall(text)
            if matches:
                if color[0]>.65 and color[1]<.05 and color[2]<.05: red+=len(matches)
                else: wrong.extend(matches)
    return red,wrong

def verify():
    errors=[];checked=0;link_count=0;red_count=0
    for f in ROOT.rglob('*.md'):
        if any(x in f.parts for x in (*EXCLUDE,'.git','node_modules','vendor')): continue
        text=f.read_text(encoding='utf-8')
        checked+=1
        if text.count('```')%2: errors.append(f'Unclosed code block: {f.relative_to(ROOT)}')
        if any(part in f.parts for part in ('01_LEGAJO_PERMANENTE','02_LEGAJO_PLANIFICACION')) and f.name!='README.md':
            if re.search(r'^\| (?:Versión|Emisión documental) \|',text,re.M): errors.append(f'Obsolete document metadata: {f.relative_to(ROOT)}')
        for target in re.findall(r'\]\(([^)]+)\)',text):
            if '://' in target or target.startswith(('#','mailto:')): continue
            target=target.split('#')[0]
            if not target:continue
            link_count+=1
            if not (f.parent/target).exists():
                errors.append(f'Broken link: {f.relative_to(ROOT)} -> {target}')
    manifest=json.loads((ROOT/'03_AUDITORIA_SISTEMAS/00_CONTROL/MANIFIESTO_PDF.json').read_text(encoding='utf-8'))
    for entry in manifest['files']:
        path=ROOT/entry['path']
        if not path.exists(): errors.append(f'Missing PDF: {entry["path"]}');continue
        if hashlib.sha256(path.read_bytes()).hexdigest()!=entry['sha256']: errors.append(f'PDF hash mismatch: {entry["path"]}')
        reader=PdfReader(path)
        if len(reader.pages)!=entry['pages']: errors.append(f'PDF page count: {entry["path"]}')
        for i,page in enumerate(reader.pages,1):
            text=page.extract_text() or ''
            if len(text.strip())<100: errors.append(f'Blank or near blank PDF page: {entry["path"]} {i}')
            if re.search(r'Emisión\s+\d|Versión\s+1\.0',text): errors.append(f'Obsolete PDF metadata: {entry["path"]} {i}')
            red,wrong=red_references(page,reader)
            red_count+=red
            if wrong: errors.append(f'Non-red audit references: {entry["path"]} page {i}: {wrong[:6]}')
            if red==0: errors.append(f'No red audit references: {entry["path"]} page {i}')
    result={'active_markdown':checked,'local_links':link_count,'pdf_files':len(manifest['files']),'red_reference_instances':red_count,'errors':errors}
    print(json.dumps(result,ensure_ascii=True))
    return result

if __name__=='__main__':
    result=verify()
    sys.exit(bool(result['errors']))
