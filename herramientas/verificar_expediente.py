"""Read-only checks of active documentation, PDF integrity and navigation."""
from pathlib import Path
import hashlib,json,re,sys
from pypdf import PdfReader

ROOT=Path(__file__).resolve().parents[1]
EXCLUDE=('99_ANTECEDENTES','04_AVANCES')

def verify():
    errors=[];checked=0;link_count=0
    for f in ROOT.rglob('*.md'):
        if any(x in f.parts for x in (*EXCLUDE,'.git','node_modules','vendor')): continue
        text=f.read_text(encoding='utf-8')
        checked+=1
        if text.count('```')%2: errors.append(f'Unclosed code block: {f.relative_to(ROOT)}')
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
    result={'active_markdown':checked,'local_links':link_count,'pdf_files':len(manifest['files']),'errors':errors}
    print(json.dumps(result,ensure_ascii=True))
    return result

if __name__=='__main__':
    result=verify()
    sys.exit(bool(result['errors']))
