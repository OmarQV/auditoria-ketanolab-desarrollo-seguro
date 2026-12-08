# EV-GOB-04-004 — Comprobación de custodia y saneamiento

**Ketanolab S.R.L. | LC-GOB-04 | Corte documental: 07/12/2026 (UTC−4)**

## Evaluación por objeto

| Objeto | Custodia y saneamiento documentados | Verificación realizada | Limitación |
|---|---|---|---|
| ACC | Índice designa a Omar; LC-ACC-01 ubica baseline original en runtime y declara omisión de cookies, tokens y contraseñas | Cotejo de 4 referencias; apertura de la vista del baseline | No descarga binaria; no examen exhaustivo de secretos |
| COD | Índice designa a José Luis Quispe; cédula refiere artifacts y salidas sin credenciales | Cotejo de 4 referencias con sección 6 | Vista del baseline no accesible; no se revisaron todos los contenidos |
| DAT | Índice designa a Jhamil; originales en artifacts/runtime/backups fuera de Git; distingue recortes y capturas directas | Cédula y registro general consultados; se identifica enlace captura/origen | Originales y píxeles de capturas no disponibles; no se ejecutó audit:dat-verify |
| ENT | PL-09 exige original bajo custodia del autor y copia saneada | Revisión del criterio de conservación | Sin acceso a originales institucionales ni verificación de permisos, retención o copias |
| GOB | Paquete acumulativo recibido y registro de 17 soportes | 17 hashes recalculados y concordantes | Sin acreditación de custodia externa ni revisión independiente |

## Observaciones y medidas
- O1: documentar la diferencia entre hash declarado y calculado; preservar valor original, registrar cualquier corrección y vincular la versión del soporte.
- O2: solicitar acceso de solo lectura a los originales seleccionados de ACC/COD/DAT o una sesión controlada de cotejo; registrar custodio, localizador exacto, fecha, resultado y revisor. No copiar bases, certificados, cookies ni secretos a Git.
- O3: comprobar las copias publicables con revisión manual, incluidos archivos JSON, scripts, registros e imágenes; revisar valores y contexto, no solo buscar palabras clave. Documentar qué campos se omitieron, si existe un original restringido y el hash de cada versión.
- O4: formalizar permisos, conservación y recuperación de evidencias de ENT y LAB; no asumir que la mera publicación en GitHub prueba estas medidas.

## Propuesta operativa de custodia (para el manual)
1. El autor registra EV, cédula, caso, sistema, modo, SHA del código, fecha real y descripción del archivo en origen. Calcula SHA-256 antes de transferir.
2. Mantiene original inalterado en área restringida; registra custodio, permisos y plazo de conservación acordado por la coordinación. No establecer plazo ficticio.
3. Genera copia publicable solo cuando proceda; elimina datos personales innecesarios y secretos; registra método, referencia al original y hash propio.
4. El revisor recibe acceso controlado, calcula la huella de la copia exacta y contrasta el contenido con la cédula; registra discrepancias, fecha y decisión.
5. Conservar versiones, no sobrescribir evidencias sin registrar la sustitución; escalar discrepancias a Omar y documentar nuevas pruebas si corresponden.

La propuesta es una mejora, no un procedimiento institucional acreditado. Para la revisión de soportes DAT, solicitar a Omar un revisor adicional que no sea el autor de la evidencia examinada.
