# Auditoría de sistemas de Ketanolab

**Chiqui Market y VíaPass** son las dos aplicaciones de referencia confirmadas para el trabajo académico. Este repositorio reúne sus especificaciones, las tareas de seis auditores y el cartapacio de auditoría. Los laboratorios utilizan datos sintéticos; la información empresarial conserva sus propias fuentes.

| Información principal | Estado al 07/12/2026 |
|---|---|
| Empresa destinataria | Ketanolab S.R.L. |
| Interlocutor | Roger Dante Prado Lafuente |
| Coordinador | Omar Quispe Vargas |
| Aplicación principal | Chiqui Market, PHP nativo y PDO_SQLite |
| Aplicación complementaria | VíaPass, Node.js y node:sqlite |
| Repositorio técnico | [ketanolab-apps](https://github.com/Alex-David-Tola-Julian/ketanolab-apps), baseline 93a6733 |
| Documentación institucional | Certificación SIAT y certificado SEPREC recibidos; originales con custodia local |
| NIT | 250832024 consignado en SIAT; correlativo reservado para incorporar la copia NIT |
| Fase Conocer | Quince documentos LP, más carátula; integrado de dieciséis hojas |
| Fase Planificar | Doce documentos PL, más carátula; treinta procedimientos y 190 horas previstas |
| Construcción y despliegue | Dos laboratorios locales disponibles; demostración estática separada |
| Trabajo de campo | Treinta cédulas en Markdown con revisión confirmada por la coordinación |
| Entrega final | Nueve documentos LR-01 a LR-09 en Markdown con revisión confirmada (informe, carta, matriz, validación, manual revisado, plan de acción, seguimiento, entrega y memorándum) |

## Empieza por tu función

| Si vas a | Lee |
|---|---|
| Entender el encargo | [Documento maestro](00_DOCUMENTACION/00_DOCUMENTO_MAESTRO_AUDITORIA_KETANOLAB.md) |
| Examinar el comercio electrónico | [Chiqui Market](01_SOFTWARES/01_CHIQUI_MARKET/README.md) |
| Examinar el laboratorio vehicular | [VíaPass](01_SOFTWARES/02_VIAPASS/README.md) |
| Auditar y defender tu trabajo | [Guía individual del equipo](02_EQUIPO/README.md) |
| Empezar la fase 3 | [Guía común, preparación y entrega](03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md) |
| Documentar una prueba | [Plantilla común de cédula](03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) |
| Consultar las cédulas revisadas | [Índice de los 30 papeles](03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/INDICE_CEDULAS.md) |
| Consultar el estado de revisión | [Control de los 30 procedimientos](03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md) |
| Imprimir carátulas e índices | [Aperturas del cartapacio y sus legajos](03_AUDITORIA_SISTEMAS/00_APERTURA_CARTAPACIO/README.md) |
| Imprimir el permanente | [PDF integrado](03_AUDITORIA_SISTEMAS/01_LEGAJO_PERMANENTE/LEGAJO_PERMANENTE.pdf) |
| Imprimir la planificación | [PDF integrado](03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/LEGAJO_PLANIFICACION.pdf) |
| Encontrar un documento | [Índice general del cartapacio](03_AUDITORIA_SISTEMAS/00_CONTROL/INDICE_GENERAL.md) |

## Organización del repositorio

```text
00_DOCUMENTACION/          contexto propuesta manual fuentes y antecedentes
01_SOFTWARES/
  01_CHIQUI_MARKET/        ficha de conexión al repositorio técnico
  02_VIAPASS/             ficha de conexión al repositorio técnico
02_EQUIPO/                seis guías individuales
03_AUDITORIA_SISTEMAS/
  00_CONTROL/             índice control documental y verificación
  01_LEGAJO_PERMANENTE/   quince documentos, anexos de referencia y sus Word/PDF
  02_LEGAJO_PLANIFICACION/doce documentos y sus Word y PDF integrados
  03_LEGAJO_CORRIENTE/    áreas de ejecución y plantillas
  04_LEGAJO_RESUMEN/      productos de cierre
04_AVANCES/               presentaciones históricas
herramientas/             regeneración de PDF y verificaciones
```

## Qué vamos a hacer

```mermaid
flowchart LR
  A[Conocer empresa y activos] --> B[Planificar riesgos y pruebas]
  B --> D[Ejecutar y documentar]
  D --> E[Validar hallazgos]
  E --> F[Corregir y repetir pruebas]
  F --> G[Entregar informe y manual]
```

El permanente conserva el contexto. La planificación define qué comprobar. El corriente contiene lo ejecutado y su evidencia. El resumen reúne conclusiones y entregables. Este es el orden adoptado para el cartapacio, no una exigencia universal de ISO.

## Responsabilidades

| Integrante | Función | Pareja | Papeles |
| --- | --- | --- | --- |
| Omar Quispe Vargas | Auditor líder y auditor de accesos | P2 | ACC-01 a 05 |
| José Luis Quispe Vargas | Auditor de código y aplicación | P1 | COD-01 a 05 |
| Amílcar Quispe Santos | Auditor de dependencias y analista de riesgos | P1 | SUM-01 a 05 |
| Jhamil Calixto Mamani Quea | Auditor de datos y continuidad | P2 | DAT-01 a 05 |
| Alex David Tola Julian | Auditor de infraestructura y arquitectura | P3 | INF-01 a 05 |
| José Luis Gutiérrez Morales | Auditor de gobierno y documentación | P3 | GOB-01 a 05 |

El código y sus modos vulnerable y corregido se conservan en el repositorio técnico separado. Cada auditor registra versión, procedimiento, evidencia y conclusión. Las revisiones cruzadas están en PL-02. Cinco papeles por persona son una meta de cobertura; los hallazgos dependen de resultados comprobados.

## Qué está preparado

- [x] Dos aplicaciones, tecnologías y alcance confirmados por el equipo.
- [x] Fichas tecnológicas sincronizadas con el baseline recibido 93a6733.
- [x] Seis guías con roles, tareas, revisor y defensa individual.
- [x] Documentos y PDF del permanente y planificación.
- [x] Modelo funcional de organigrama identificado para validación.
- [x] Instrucciones de fase 3 para cada integrante, guía de arranque y plantillas uniformes.
- [x] Control de treinta procedimientos actualizado con la revisión confirmada por la coordinación.
- [x] Registro de los certificados SIAT y SEPREC recibidos, con custodia local de originales.
- [ ] Incorporación de la copia NIT en LP-02-NIT.
- [ ] Validación del organigrama y acuerdos del relevamiento.
- [x] Dos laboratorios locales disponibles en el repositorio técnico.
- [x] Registro de condiciones de instalación y ejecución en las treinta cédulas del legajo corriente.
- [x] Pruebas, quince hallazgos validados y comparaciones en modo corregido documentados (pendientes RT-015 y RT-016 posteriores al baseline).
- [x] Informe final, carta de gerencia, plan de acción y Manual de Desarrollo Seguro revisados en Markdown (pendiente exportación final Word/PDF de cierre).

## Cómo trabajar desde ahora

1. Leer el documento maestro y la guía individual; revisar PL-07 y el criterio de aceptación PL-10.
2. Antes de editar, actualizar la rama de trabajo y coordinar documentos compartidos con su responsable.
3. Obtener el baseline del repositorio técnico separado y registrar versión, modo e instalación de cada prueba según PL-10.
4. Crear cédulas en el área LC correspondiente solo al ejecutar; conservar reportes originales y referencias.
5. Presentar los cambios para revisión; identificar dominio y prueba en el mensaje del commit.

Los documentos legales, secretos y evidencia restringida no se publican por el hecho de estar en este repositorio. El [control documental](03_AUDITORIA_SISTEMAS/00_CONTROL/CONTROL_DOCUMENTAL.md) explica su custodia. Los [antecedentes](00_DOCUMENTACION/99_ANTECEDENTES/README.md) y [avances anteriores](04_AVANCES/README.md) se conservan con su fecha.

## Formato del cartapacio

Los entregables son Word editables y PDF en tamaño carta. Las esquinas superior e inferior muestran únicamente el código del papel en rojo y negrita, a 14 puntos. No hay numeración de páginas, folios, encabezados corporativos ni referencias a archivos de trabajo en la impresión.

- [Word del permanente](03_AUDITORIA_SISTEMAS/01_LEGAJO_PERMANENTE/LEGAJO_PERMANENTE.docx)
- [Word de planificación](03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/LEGAJO_PLANIFICACION.docx)
- [Regla de formato](03_AUDITORIA_SISTEMAS/00_CONTROL/FORMATO_Y_MARCAS.md)
