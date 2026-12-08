# LC-GOB-04 — Custodia de evidencia

**Ketanolab S.R.L. | Legajo corriente | Dominio GOB**

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-GOB-04 |
| Autor | José Luis Gutiérrez Morales |
| Revisor asignado | Jhamil Calixto Mamani Quea |
| Fecha | 07/12/2026, Bolivia (UTC−4); hora exacta no registrada |
| Objeto | ENT, LAB-A y LAB-B; ambos modos |
| Versión | `93a673361d3a254faffdac4c8fd3999271635414` como referencia de software; main y fase3/dat-jhamil como fuentes documentales |
| Modalidad | Consulta web y comprobación local del paquete acumulativo |
| Criterio | PL-07 GOB-04; PL-06 C-12; PL-09; ISO 19011 cl. 6.4.7; ISO/IEC 27002:2022 controles 5.14, 8.15 y 8.33; NIST SP 800-218 PS.2 |
| Riesgo | R12 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

Verificar que el expediente permita identificar cada soporte, su autor, origen, versión, fecha, cédula y caso, y que el archivo examinado tenga la huella correspondiente. Evaluar acceso al original, registro de transformaciones, conservación y saneamiento. La concordancia entre registros no reemplaza la comprobación sobre bytes; la huella no acredita por sí sola la veracidad del contenido. Se acepta integralmente el control cuando se obtiene acceso autorizado a los soportes y se comprueba integridad, trazabilidad y custodia en la muestra.

## 3. Universo, muestra y preparación

Universo: evidencias institucionales y de los seis dominios. Muestra dirigida: 4 registros ACC, 4 COD, 3 originales DAT registrados y 1 captura DAT relacionada. Censo de 17 soportes GOB-01/02/03 del ZIP anterior. La selección cubre autores distintos, ambos sistemas y ambos modos, baselines, resultados y derivados. No es representativa estadísticamente de todo el universo. SUM e INF no se incluyen en este corte. No se emplearon cuentas, datos reales ni sesiones de aplicaciones. No se copiaron originales institucionales. No se fija SHA del árbol documental remoto porque no se obtuvo el clon.

## 4. Casos y resultados

| Caso | Objeto | Resultado esperado | Resultado observado | EV | Evaluación |
|---|---|---|---|---|---|
| GOB-04-01 | ACC/COD | Índice y cédula concordantes | 8 referencias coinciden en código/huella declarada; COD abrevia el correlativo | 001,002 | V: concordancia documental; integridad externa no evaluada |
| GOB-04-02 | DAT | Original y derivado trazables | 3 registros y 1 referencia captura/origen en cédula; CSV no visible íntegro | 001,002 | V: identificación; cotejo de original no evaluado |
| GOB-04-03 | GOB | SHA registrado igual a SHA de archivo | 17/17 soportes del ZIP anterior coinciden | 003 | V: integridad local |
| GOB-04-04 | ENT/LAB | Original protegido y accesible al revisor; copia saneada | Reglas y declaraciones de custodia identificadas; acceso y saneamiento efectivo no acreditados | 004 | Evaluación limitada |
| GOB-04-05 | ACC/COD/DAT | Recalcular SHA de originales seleccionados | Descarga Raw y clon no disponibles; manifiesto externo preparado sin SHA calculados | 002,005,006 | No evaluado por limitación |

Las 12 huellas externas declaradas tienen formato válido de 64 caracteres hexadecimales; su contenido se conserva literalmente para el cotejo posterior. No se ha demostrado alteración de los archivos.

## 5. Procedimiento ejecutado

| Paso | Actividad | Fecha | Soporte |
|---|---|---|---|
| 1 | Revisar guía, PL-09 e índices ACC/COD/DAT | 07/12/2026 | 001,005 |
| 2 | Comparar cuatro códigos por dominio ACC/COD con la sección 6 de las cédulas | 07/12/2026 | 001,002 |
| 3 | Inspeccionar registro original y referencia de captura DAT; consultar CSV | 07/12/2026 | 001,002 |
| 4 | Intentar acceso Git y Raw; registrar bloqueo sin sustituir bytes | 07/12/2026 | 005 |
| 5 | Leer índice anterior y recalcular SHA-256 sobre los 17 soportes exactos del ZIP | 07/12/2026 | 003 |
| 6 | Documentar custodia, elaborar propuesta y script reproducible | 07/12/2026 | 004,006 |

## 6. Evidencias y custodia

| Código | Archivo | SHA-256 |
|---|---|---|
| EV-GOB-04-001 | Matriz de muestra y trazabilidad de evidencias | `88a1631cda2bdef11bc8d19ef94078c8816f584ac9bb6d3d13ac3033bd22cd03` |
| EV-GOB-04-002 | Manifiesto externo de huellas declaradas (`CSV`) | `5b0ea4e21c3496289767b8e183c1c1a39a137f945e9e42f9bd4ee5a4edf39aa5` |
| EV-GOB-04-003 | Verificación de integridad de 17 soportes GOB | `5cbd4bb667c1ce2e6cda3c0e1122e26e5d7be65d17afcd3622cc2de4725de970` |
| EV-GOB-04-004 | Comprobación de reglas de custodia y saneamiento | `e5ba8d607a57acf79dbc6de3e19ace2bbb49c9f742480207d3edf552fab08533` |
| EV-GOB-04-005 | Fuentes documentales e instrucciones de reproducción | `a261a9d0dc4e0a3758457db65a91941ab5b415c94d18e072caab15f8e91a1c39` |
| EV-GOB-04-006 | Script verificador reproducible de huellas SHA-256 | `16f5fb23c921d066dbc990bf3a71bd6663e9fcdc236c68983e6ff0564a20b250` |

Soportes publicables de análisis y herramienta de reproducción registrados en el índice acumulativo de evidencias del dominio GOB. No se incorporan secretos ni originales restringidos. Las huellas de esta tabla corresponden al material generado, no a las evidencias externas.

## 7. Análisis y conclusión por objeto

ACC y COD: concordancia documental de los ocho registros seleccionados. No se acredita la integridad de los originales mediante esta revisión. DAT: se identifica un esquema de custodia local y relación de una captura con su fuente; no se verificó el acceso ni los bytes originales. ENT: criterio definido, conservación efectiva sin corroborar. GOB: 17 de 17 soportes previos conservan la huella registrada en el índice recibido; no demuestra autenticidad o suficiencia de contenido.

**Conclusión global:** conformidad en los aspectos comprobados de identificación documental y en el cotejo de integridad del paquete GOB. C-12 no puede considerarse íntegramente satisfecho por falta de acceso a los soportes externos, originales institucionales y comprobación de saneamiento. Recomendar cotejo controlado y actualización del manifiesto. No asignar correlativo H ni emitir conclusión de alteración sin evidencia. Relacionar las limitaciones con LC-GOB-02 y acciones con LC-GOB-05.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Jhamil Calixto Mamani Quea | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

La revisión de la cédula queda registrada. La evaluación independiente de los soportes que el revisor produjo en DAT conserva la limitación indicada en el examen.

## 9. Registro de esfuerzo

Actividad: revisión documental, cotejo del paquete anterior, preparación del manifiesto y verificador, 07/12/2026. Las horas efectivas deberán registrarse por el auditor asignado según su ejecución real. No se imputan horas presupuestadas.

Marcas: V = verificación directa del aspecto indicado; D = diferencia documentada; I = indagación; R = revisión registrada. No se aplica R sin revisión efectiva.

**LC-GOB-04**
