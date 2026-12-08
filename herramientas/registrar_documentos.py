"""Record the actual Word and PDF deliverables after export."""
from pathlib import Path
import hashlib,json
from pypdf import PdfReader
from docx import Document

ROOT=Path(__file__).resolve().parents[1]
def main():
    cfg=json.loads((ROOT/'herramientas/expediente.json').read_text(encoding='utf-8'))
    stems=[(ROOT/e['path']).with_suffix('') for e in cfg['documents']]
    stems += [ROOT/'03_AUDITORIA_SISTEMAS/01_LEGAJO_PERMANENTE/LEGAJO_PERMANENTE',ROOT/'03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/LEGAJO_PLANIFICACION']
    pdfs=[];words=[]
    for stem in stems:
        pdf=stem.with_suffix('.pdf');word=stem.with_suffix('.docx')
        pdfs.append({'path':pdf.relative_to(ROOT).as_posix(),'pages':len(PdfReader(pdf).pages),'sha256':hashlib.sha256(pdf.read_bytes()).hexdigest()})
        words.append({'path':word.relative_to(ROOT).as_posix(),'sections':len(Document(word).sections),'sha256':hashlib.sha256(word.read_bytes()).hexdigest()})
    data={'paper_size':'LETTER','corner_code_size_pt':18,'audit_reference_color':'#C00000','files':pdfs,'word_files':words}
    (ROOT/'03_AUDITORIA_SISTEMAS/00_CONTROL/MANIFIESTO_PDF.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(json.dumps({'pdf':len(pdfs),'word':len(words),'binders':pdfs[-2:]},ensure_ascii=True))

if __name__=='__main__':main()
