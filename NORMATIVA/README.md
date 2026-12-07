# Normativa del encargo

Índice de las normas y marcos que reunió el equipo. Cada documento está en PDF (original recibido) y en Markdown (texto extraído para buscar y citar; el PDF prevalece ante cualquier diferencia). Para citar en una cédula se usa el **código N-xx**, la edición y la cláusula o requisito exacto; citar solo el nombre de la norma no define una prueba.

Uso:

- **Principal**: criterio que los programas PL-06 y PL-07 ya aplican.
- **Apoyo**: sustenta metodología, riesgos, recomendaciones o el manual.
- **Contexto**: marco legal boliviano de la empresa; no se presenta como obligación del laboratorio.
- **No usar**: duplicado, superado o sin relación con el alcance.

## 1. Seguridad de la información y desarrollo seguro

| Código | Norma y edición | Archivos | Uso | Dónde se aplica | Cláusulas que más se citan |
|---|---|---|---|---|---|
| N-01 | ISO/IEC 27001:2022 (3.ª ed., 2022-10), inglés | [PDF](iso-iec-27001-2022.pdf) · [MD](iso-iec-27001-2022.md) | Principal | LP-07; marco de gestión y Anexo A | Cl. 6.1.2–6.1.3 riesgos; Anexo A 5.15, 8.4, 8.25–8.33 |
| N-02 | ISO/IEC 27001:2022, traducción automática al español | [PDF](iso27001-2022-espaol-pr.pdf) · [MD](iso27001-2022-espaol-pr.md) | Apoyo (lectura) | Solo para comprender; se cita N-01 | — |
| N-03 | ISO/IEC 27002:2022 (3.ª ed., 2022-02), traducción al español | [PDF](iso-27002-2022-10-.pdf) · [MD](iso-27002-2022-10-.md) | **Principal** | PL-06, todas las cédulas | 5.15 acceso; 8.4 código fuente; 8.8 vulnerabilidades; 8.9 configuración; 8.13 respaldo; 8.15 registros; 8.25 ciclo seguro; 8.26 requisitos; 8.28 codificación segura (pág. 132); 8.29 pruebas; 8.31 ambientes; 8.32 cambios |
| N-04 | OWASP ASVS 5.0.0 (inglés) | [PDF](OWASP_Application_Security_Verification_Standard_5.0.0_en.pdf) · [MD](OWASP_Application_Security_Verification_Standard_5.0.0_en.md) | **Principal** | LP-07, PL-06; programas ACC, COD, INF | Citar como `v5.0.0-<req>`: 1.2.4 consultas parametrizadas (pág. 26); 1.2.x salida segura; 2.2.1–2.2.3 validación de entrada; 2.3 lógica de negocio; V3 web frontend; V6–V8 autenticación, sesión y autorización; V16 registros |
| N-05 | NIST SP 800-218 SSDF v1.1 (2022), inglés | [PDF](nist.sp.800-218.pdf) · [MD](nist.sp.800-218.md) | **Principal** | Manual de Desarrollo Seguro; COD-05, GOB-03, SUM | PW.5.1 codificación segura; PW.7 revisión de código; PW.8 pruebas; PS.1 protección del código; RV.1–RV.3 respuesta a vulnerabilidades |
| N-06 | NIST SP 800-218, traducción al español | [PDF](NIST.SP.800-218.spa.pdf) · [MD](NIST.SP.800-218.spa.md) | Apoyo (lectura) | Se cita N-05 | — |
| N-07 | ISO/IEC 27005:2022 (4.ª ed.), español | [PDF](ISO-27005-2022%20espanol%204ta%20edicion.pdf) · [MD](ISO-27005-2022%20espanol%204ta%20edicion.md) | Apoyo | PL-05 matriz de riesgos; valoración P × I de hallazgos | 7.3 análisis (7.3.2 consecuencias, 7.3.3 probabilidad); 7.4 evaluación y priorización |
| N-08 | ISO/IEC 27003:2017 (2.ª ed.), inglés | [PDF](iso-iec-27003-2017-p.pdf) · [MD](iso-iec-27003-2017-p.md) | Apoyo | Recomendaciones e informe (implantación del SGSI) | Guía de las cláusulas 4–10 de 27001 |
| N-09 | ISO/IEC 27004:2016 (2.ª ed.), inglés | [PDF](iso-27004-2016-pr.pdf) · [MD](iso-27004-2016-pr.md) | Apoyo opcional | Solo si el informe propone indicadores | Medición y evaluación |
| N-10 | ISO/IEC TS 27110 | [PDF](ISO%2027110.pdf) · [MD](ISO%2027110.md) | Apoyo opcional | Estructura de marcos de ciberseguridad (manual) | — |

## 2. Auditoría, riesgo y control interno

| Código | Norma y edición | Archivos | Uso | Dónde se aplica | Cláusulas que más se citan |
|---|---|---|---|---|---|
| N-11 | ISO 19011:2018 (3.ª ed.), español | [PDF](ISO%2019011-2018.pdf) · [MD](ISO%2019011-2018.md) | **Principal (metodología)** | LP-07, PL-03, PL-09; todas las cédulas y hallazgos | 6.4.7 recopilación y verificación de información; 6.4.8 hallazgos; 6.4.9 conclusiones; 6.5 informe; 6.7 seguimiento |
| N-12 | ISO 31000:2018 | [PDF](iso%2031000.pdf) · [MD](iso%2031000.md) | Apoyo | PL-05; vocabulario y proceso de riesgo | 6.4 evaluación del riesgo |
| N-13 | COBIT 2019 — Marco de referencia: introducción y metodología | [PDF](COBIT%202019%20marco%20de%20referencia%20-introduccion%20y%20metodologia.pdf) · [MD](COBIT%202019%20marco%20de%20referencia%20-introduccion%20y%20metodologia.md) | Apoyo | Niveles de capacidad para la madurez (informe) | — |
| N-14 | COBIT 2019 — Objetivos de gobierno y gestión | [PDF](COBIT%202019%20Objetivos_de_gobierno_y_gestion.pdf) · [MD](COBIT%202019%20Objetivos_de_gobierno_y_gestion.md) | Apoyo | GOB; recomendaciones | APO12 riesgo; APO13 seguridad; BAI03 soluciones; BAI06 cambios; DSS04 continuidad; DSS05 servicios de seguridad |
| N-15 | COBIT 2019 — Guía de implementación | [PDF](COBIT%202019%20implementacion%20y%20optimizacion%20de%20una%20solucion%20de%20gobierno%20de%20informacion%20y%20tecnologia.pdf) · [MD](COBIT%202019%20implementacion%20y%20optimizacion%20de%20una%20solucion%20de%20gobierno%20de%20informacion%20y%20tecnologia.md) | Apoyo opcional | Hoja de ruta del plan de acción | — |
| N-16 | COSO Control Interno — Marco Integrado (2013), OCR | [PDF](COSO-2013-MARCO-y-apendicespdf.pdf) · [MD](COSO-2013-MARCO-y-apendicespdf.md) | Apoyo | Carta de gerencia y terminología de control interno | 5 componentes y 17 principios. El MD es OCR: verificar la cita contra el PDF |
| N-17 | CMMI para Desarrollo 1.3 | [PDF](CMMI%20para%20desarrollo%201.3.pdf) · [MD](CMMI%20para%20desarrollo%201.3.md) | Apoyo opcional | Escala de madurez del proceso de desarrollo | — |
| N-18 | COSO ERM 2017, OCR | [PDF](coso-erm-2017-espanol.pdf) · [MD](coso-erm-2017-espanol.md) | No usar | Riesgo empresarial estratégico; fuera del alcance técnico | — |
| N-19 | COBIT 5 (2012) | [PDF](COBIT5-Framework-Spanish.pdf) · [MD](COBIT5-Framework-Spanish.md) | No usar | Superado por COBIT 2019 (N-13, N-14) | — |

## 3. Marco legal boliviano

| Código | Norma | Archivos | Uso | Dónde se aplica | Artículos que más se citan |
|---|---|---|---|---|---|
| N-20 | Constitución Política del Estado (2009) | [PDF](nueva_constitucion_politica_del_estado.pdf) · [MD](nueva_constitucion_politica_del_estado.md) | Contexto | Datos personales; manual | Art. 21.2 privacidad e imagen; art. 130 acción de protección de privacidad |
| N-21 | Ley N.º 164 de Telecomunicaciones y TIC (08/08/2011) | [PDF](ley_164___ley_general_de_telecomunicaciones_tecnologias_de_informacin_y_comunicacion.pdf) · [MD](ley_164___ley_general_de_telecomunicaciones_tecnologias_de_informacin_y_comunicacion.md) | Contexto | LP-07; manual | Desarrollo de contenidos y aplicaciones; documentos y firma digital |
| N-22 | D.S. N.º 1793 (2013), Reglamento de la Ley 164 para el desarrollo de TIC | [PDF](2013%20-%20DS%201793%20-%20Reglamenta%20la%20Ley%20N°%20164.pdf) · [MD](2013%20-%20DS%201793%20-%20Reglamenta%20la%20Ley%20N°%20164.md) | Contexto | LP-07; manual | Art. 3.VI definición de seguridad informática; art. 8 plan de contingencia (entidades públicas) |
| N-23 | D.S. N.º 24582 (25/04/1997), Reglamento del soporte lógico o software | [PDF](normativa-19970425-01-nro-24582-reglamento-del-soporte-logico-o-software.pdf) · [MD](normativa-19970425-01-nro-24582-reglamento-del-soporte-logico-o-software.md) | Contexto | LP-08 titularidad; GOB | Art. 12 obras por encargo (titularidad del software); art. 10–11 licencias y contratos |

Las obligaciones de entidades públicas (por ejemplo, el art. 8 del D.S. 1793) se citan como referencia, no como exigencia a Ketanolab S.R.L.

## 4. Archivos que sobran

| Archivo | Motivo | Acción sugerida |
|---|---|---|
| `iso27002-2022-.pdf` / `.md` | Segunda copia de la misma traducción de ISO/IEC 27002; su PDF está dañado (no abre completo) | Eliminar; usar N-03 |
| `iso-iec-27003-2017-p (1).pdf` / `.md` | Duplicado de N-08 | Eliminar |
| `iso-27000.pdf` / `.md` | Presentación académica sobre la familia ISO 27000, no la norma ISO/IEC 27000 | Usar solo como apoyo de glosario; no citar como norma |

## 5. Pendientes y diferencias con el expediente

- **ISO 19011:** el expediente (LP-07, 04_FUENTES_Y_CRITERIOS) menciona la edición **2026**, pero el archivo disponible es la de **2018**. Hay que decidir cuál se cita y corregir el otro lado.
- **Ley N.º 1322 de Derecho de Autor** no está en la carpeta, aunque el contexto y el D.S. 24582 la citan. Conviene agregarla.
- Las ISO tienen derechos de autor («© ISO/IEC – All rights reserved»). Mantener sus PDF fuera de un repositorio público; OWASP ASVS, NIST SP 800-218 y la normativa boliviana son de libre acceso.
