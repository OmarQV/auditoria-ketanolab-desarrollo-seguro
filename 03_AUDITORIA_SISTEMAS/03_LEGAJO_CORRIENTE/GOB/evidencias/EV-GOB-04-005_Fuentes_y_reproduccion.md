# EV-GOB-04-005 — Fuentes y reproducción de la comprobación

**Ketanolab S.R.L. | LC-GOB-04 | Corte documental: 07/12/2026 (UTC−4)**

| Ref. | Fuente | Localizador | Alcance |
|---|---|---|---|
| F01 | Guía individual | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/02_EQUIPO/06_JOSE_LUIS_GUTIERREZ_MORALES.md | GOB-04; alcance y mínimo |
| F02 | PL-09 | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-09_EVIDENCIA_Y_REFERENCIAS.md | Identificación, contenido y conservación |
| F03 | Índice ACC | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/evidencias/INDICE.md | Registros declarados y custodio |
| F04 | LC-ACC-01 | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/LC-ACC-01.md | Sección de evidencias y custodia |
| F05 | Índice COD | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/COD/evidencias/INDICE.md | Registros declarados y custodio |
| F06 | LC-COD-01 | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/COD/LC-COD-01.md | Sección de evidencias y custodia |
| F07 | Índice DAT | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/fase3/dat-jhamil/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/DAT/evidencias/INDICE.md | Registros declarados y custodio |
| F08 | LC-DAT-01 | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/fase3/dat-jhamil/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/DAT/LC-DAT-01.md | Sección de evidencias y custodia |
| F09 | Registro DAT | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/fase3/dat-jhamil/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/DAT/evidencias/registros/REGISTRO_EVIDENCIA_DAT.csv | Vista expuso encabezados, no todas las filas |
| F10 | Baseline ACC | https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/evidencias/EV-ACC-01-001_baseline.json | Vista web accesible, Raw bloqueado |
| F11 | ZIP anterior | LC-GOB-03_Ketanolab.zip | 17 soportes e índice; bytes locales |

## Registro técnico de acceso
Se intentó `git ls-remote https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro.git HEAD`; respuesta: `Could not resolve host: github.com`. El acceso web a Raw del baseline ACC y CSV DAT tampoco devolvió los bytes. No se sustituyó la comprobación por el hash de una página HTML. La consulta de la vista COD baseline no fue accesible. No se accedió a originales restringidos. Las ramas son localizadores observados, no SHA del árbol documental fijado; al reproducir registrar el commit documental concreto.

## Reproducción local de ACC y COD
Con Git instalado, clonar el repositorio de auditoría sin modificar el remoto, registrar `git rev-parse HEAD`, conservar copia exacta del blob y calcular SHA-256. Ejemplo desde la raíz, usando Python para no depender de la codificación de redirección de PowerShell:

```bash
git clone https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro.git
cd auditoria-ketanolab-desarrollo-seguro
git rev-parse HEAD
python -c "import subprocess,hashlib; p='03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/evidencias/EV-ACC-01-001_baseline.json'; b=subprocess.check_output(['git','show','HEAD:'+p]); print(hashlib.sha256(b).hexdigest())"
```

El script EV-GOB-04-006 automatiza este paso para los ocho registros públicos y conserva los resultados en CSV. No requiere ejecutar los laboratorios; compara los bytes del blob exacto. Los originales DAT se cotejan con el custodio, fuera de Git: el índice indica `npm run audit:dat-verify` en el repositorio técnico del autor. Ese comando no se ejecutó. Repetir cálculo sobre captura PNG y sobre JSON por separado. Registrar acceso, fecha y SHA de los originales; los valores declarados de longitud incorrecta se contrastan con fuente y no se normalizan automáticamente.

Para GOB, `python` y `zipfile`/`hashlib` permiten reproducir el cotejo descrito en EV-GOB-04-003. Los soportes nuevos se verifican adicionalmente contra el índice acumulativo.
