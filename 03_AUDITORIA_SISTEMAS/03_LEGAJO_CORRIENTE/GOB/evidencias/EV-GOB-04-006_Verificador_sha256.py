#!/usr/bin/env python3
"""Verifica blobs de ACC/COD sin escribir al repositorio. Uso:
python EV-GOB-04-006_Verificador_sha256.py RUTA_CLON SALIDA.csv [--ref main]
Los originales DAT se cotejan por separado, con acceso controlado.
"""
import argparse, csv, hashlib, re, subprocess
from pathlib import Path
from datetime import datetime, timezone
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('repo',type=Path); p.add_argument('salida',type=Path); p.add_argument('--ref',default='HEAD')
a=p.parse_args()
def git(*args): return subprocess.check_output(['git','-C',str(a.repo),*args])
commit=git('rev-parse',a.ref).decode().strip()
manifest=Path(__file__).with_name('EV-GOB-04-002_Manifiesto_externo.csv')
fields=['codigo','commit_documental','fecha_utc','ruta','sha256_declarado','sha256_calculado','resultado']
with manifest.open(encoding='utf-8',newline='') as f, a.salida.open('x',encoding='utf-8',newline='') as o:
    w=csv.DictWriter(o,fieldnames=fields); w.writeheader()
    for row in csv.DictReader(f):
        if not row['codigo'].startswith(('EV-ACC-','EV-COD-')): continue
        path=row['ruta_o_localizador']; expected=row['sha256_declarado']; actual=''
        try:
            actual=hashlib.sha256(git('show',commit+':'+path)).hexdigest()
            status=('FORMATO_NO_VALIDO' if not re.fullmatch(r'[0-9a-f]{64}',expected) else 'COINCIDE' if actual==expected else 'DIFERENCIA')
        except subprocess.CalledProcessError: status='NO_ACCESIBLE'
        w.writerow(dict(codigo=row['codigo'],commit_documental=commit,fecha_utc=datetime.now(timezone.utc).isoformat(),ruta=path,sha256_declarado=expected,sha256_calculado=actual,resultado=status))
