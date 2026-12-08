# EV-GOB-04-001 — Matriz de muestra y trazabilidad

**Ketanolab S.R.L. | LC-GOB-04 | Corte documental: 07/12/2026 (UTC−4)**

## Selección
Muestra dirigida, no estadística: cuatro soportes ACC, cuatro COD y tres originales registrados DAT, más una captura derivada DAT. Se eligieron baselines y casos de ambos laboratorios y modos para comparar identificación, origen y vinculación; se priorizó el acceso documental de tres autores. No constituye revisión independiente de las cinco cédulas DAT ni prueba de ejecución técnica. Se revisa además la totalidad de 17 soportes GOB-01/02/03 recibidos en el ZIP acumulativo, únicamente en cuanto a integridad de archivo.

| Código | Cédula | Sistema | Modo | Rama documental | Archivo | Cruce documental | Formato SHA declarado | Prueba de bytes |
|---|---|---|---|---|---|---|---|---|
| EV-ACC-01-001 | LC-ACC-01 | LAB-A/B | ambos | main | EV-ACC-01-001_baseline.json | Coincide índice/cédula | 64 hex | No cotejado con bytes |
| EV-ACC-01-003 | LC-ACC-01 | LAB-A | V | main | EV-ACC-01-003_LAB-A_vulnerable_casos.json | Coincide índice/cédula | 64 hex | No cotejado con bytes |
| EV-ACC-01-005 | LC-ACC-01 | LAB-A | C | main | EV-ACC-01-005_LAB-A_secure_casos.json | Coincide índice/cédula | 64 hex | No cotejado con bytes |
| EV-ACC-01-006 | LC-ACC-01 | LAB-B | C | main | EV-ACC-01-006_LAB-B_secure_casos.json | Coincide índice/cédula | 64 hex | No cotejado con bytes |
| EV-COD-01-001 | LC-COD-01 | LAB-A/B | ambos | main | EV-COD-01-001_baseline.json | Coincide índice/cédula (COD usa correlativo abreviado) | 64 hex | No cotejado con bytes |
| EV-COD-01-003 | LC-COD-01 | LAB-A | V | main | EV-COD-01-003_A-01-V_LAB-A_vulnerable.json | Coincide índice/cédula (COD usa correlativo abreviado) | 64 hex | No cotejado con bytes |
| EV-COD-01-004 | LC-COD-01 | LAB-A | C | main | EV-COD-01-004_A-01-C_LAB-A_corregido.json | Coincide índice/cédula (COD usa correlativo abreviado) | 64 hex | No cotejado con bytes |
| EV-COD-01-010 | LC-COD-01 | LAB-B | C | main | EV-COD-01-010_B-01-C_LAB-B_corregido.json | Coincide índice/cédula (COD usa correlativo abreviado) | 64 hex | No cotejado con bytes |
| EV-DAT-01-001 | LC-DAT-01 | LAB-A/B | ambos | fase3/dat-jhamil | baseline.json | Registro individual en cédula; CSV no visible completo | 64 hex | No cotejado con bytes |
| EV-DAT-01-006 | LC-DAT-01 | LAB-A | C | fase3/dat-jhamil | LAB-A-secure.json | Registro individual en cédula; CSV no visible completo | 64 hex | No cotejado con bytes |
| EV-DAT-01-007 | LC-DAT-01 | LAB-B | C | fase3/dat-jhamil | LAB-B-secure.json | Registro individual en cédula; CSV no visible completo | 64 hex | No cotejado con bytes |

La captura CAP-DAT01-01 se vincula en LC-DAT-01 con EV-DAT-01-006; fecha UTC 07/12/2026 16:50:06.8682973; huella PNG publicada `4e3ea141d8021dd44fd8bae57e26cc748c35baebe07b7a14fe8c66bcd27cd4b9`. Se observó la referencia textual, no se descargó la imagen ni se inspeccionaron sus píxeles. La huella de la captura no debe compararse con la del JSON de origen.

ACC y COD: ocho referencias concordantes entre índice y cédula en los valores publicados; la coincidencia documental no es una verificación de integridad. DAT: tres registros de originales y una captura localizados en la cédula; el CSV agregado solo expuso los encabezados en la consulta. No se acredita correspondencia fila a fila con ese CSV. Las doce huellas declaradas tienen el formato de 64 caracteres hexadecimales.

Fuentes: F01–F11 del soporte EV-GOB-04-005. No se declara conformidad integral de C-12.
