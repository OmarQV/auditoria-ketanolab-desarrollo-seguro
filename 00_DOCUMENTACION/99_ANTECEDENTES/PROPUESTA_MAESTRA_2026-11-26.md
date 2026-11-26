---
title: "KETANOLAB · Documento maestro de la auditoría"
date: 2026-11-26
version: "0.1 · Propuesta para confirmación de sistemas"
tags:
  - auditoria/ketanolab
  - auditoria/planificacion
  - auditoria/laboratorio
---

# Documento maestro de la auditoría de sistemas · Ketanolab S.R.L.

| Información principal | Definición |
|---|---|
| Código | KL-DMA-01 |
| Fecha | 26 de noviembre de 2026 |
| Estado | Propuesta de alcance, aplicaciones y organización documental para confirmación del equipo |
| Empresa de referencia y destinataria | Ketanolab S.R.L., La Paz, Bolivia |
| Interlocutor | Roger Dante Prado Lafuente, propietario, según el contexto proporcionado por el equipo |
| Coordinador | Omar Quispe Vargas |
| Equipo | Seis integrantes, organizados en tres parejas con responsabilidades individuales |
| Trabajo propuesto | Auditoría académica de seguridad de aplicaciones de referencia en laboratorio y evaluación documental del desarrollo de software de Ketanolab |
| Aplicación A propuesta | **KetanoMarket**: portal de pedidos y abastecimiento B2B, con Laravel/PHP |
| Aplicación B propuesta | **VíaPass Lab**: gestión de cuentas vehiculares y cobro simulado de peaje, con Node.js/TypeScript y Supabase |
| Cantidad recomendada | Un sistema principal con revisión integral; un segundo sistema de alcance reducido si ambos funcionan antes de comenzar las pruebas |
| Datos | Datos sintéticos, usuarios de prueba y transacciones simuladas |
| Criterios principales | Controles seleccionados de ISO/IEC 27002:2022 y Anexo A de ISO/IEC 27001:2022; riesgos según ISO/IEC 27005:2022; criterios técnicos OWASP y NIST SSDF |
| Expediente | Cartapacio con legajos permanente, de planificación, corriente y de resumen |
| Entregable principal | Manual de Desarrollo Seguro KL-MDS-01 revisado a partir de resultados comprobados |
| Resultado técnico | Evidencia de evaluación inicial, correcciones seleccionadas y repetición de pruebas |
| Producción documental actual | Este documento maestro; la generación de los legajos individuales comienza después de confirmar los sistemas |

## 1. Propósito y relación con el expediente existente

Este documento reúne la propuesta de aplicaciones, objetivos, alcance, responsabilidades, metodología y organización del cartapacio. Permite acordar qué se construirá y qué se auditará antes de producir documentos individuales.

El expediente existente contiene el [contexto de Ketanolab](01_CONTEXTO_KETANOLAB.md), la [propuesta del 18 de noviembre](02_PROPUESTA_AUDITORIA_KETANOLAB.md), el [manual en borrador](03_MANUAL_DESARROLLO_SEGURO_KETANOLAB.md), las guías de trabajo por dominio y el [guion del avance del 24 de noviembre](../05_INFORME_FINAL/AVANCE_01_2026-11-24/GUION_7_MINUTOS.md).

La propuesta inicial menciona NuSimi, ferias y monitoreo de obras; la presentación posterior selecciona peaje y NuSimi. La alternativa desarrollada aquí consiste en aplicaciones de referencia creadas para el ejercicio. Su confirmación permitirá actualizar de forma coordinada el contexto, la propuesta, el README, los programas de trabajo y la presentación. Este documento no registra esas aplicaciones como sistemas existentes de la empresa.

### 1.1 Contexto del encargo

Ketanolab se dedica al desarrollo de software y a la asesoría de proyectos tecnológicos, según la información ya documentada por el equipo. El propietario ha comunicado que no dispone de políticas y procedimientos formales de seguridad. El equipo busca evaluar controles, aprender mediante pruebas reproducibles y entregar un manual aplicable al desarrollo de software.

Los documentos legales serán proporcionados por el propietario. La ficha institucional se completará con los datos de esos documentos: razón social, NIT, matrícula de comercio ante SEPREC, domicilio y representación. No se asignan números ni se elaboran certificados sustitutivos.

Si el equipo reconstruye el organigrama a partir de entrevistas, el documento se identificará como **organigrama elaborado para el relevamiento**, indicando quién confirmó los cargos y relaciones. Un organigrama propuesto para mejorar la organización llevará esa denominación. La reconstrucción no se presentará como un documento histórico de la empresa.

### 1.2 Naturaleza de los sistemas y alcance de las conclusiones

Las aplicaciones propuestas serán prototipos funcionales de referencia: tendrán código, base de datos, arquitectura, datos de prueba, despliegue y versiones identificables. Podrán producir evidencia técnica real y verificable.

Denominación para el alcance del informe:

> Evaluación académica de seguridad de dos aplicaciones de referencia en entorno de laboratorio, representativas de servicios de desarrollo de software, con datos sintéticos. Los resultados técnicos corresponden a las versiones y entornos examinados. La evaluación organizacional se sustenta en documentación y entrevistas de Ketanolab.

Las pruebas de un laboratorio permiten concluir sobre ese laboratorio. No demuestran por sí solas que los sistemas productivos de Ketanolab, sus clientes o sus procesos históricos tengan las mismas deficiencias. Tampoco constituyen réplicas de sistemas reales sin disponer de una base técnica que permita acreditar esa equivalencia.

## 2. Evaluación de la propuesta recibida

| Elemento | Evaluación | Decisión de diseño propuesta |
|---|---|---|
| Tres parejas con tareas documentadas | Distribución útil para seis personas | Conservar parejas por especialidad y asignar a cada integrante sus propios procedimientos y evidencias |
| Juice Shop más DVWA como un sistema y crAPI como otro | En la práctica son tres aplicaciones, con diferentes arquitecturas y objetivos de entrenamiento | Usarlas como material de aprendizaje opcional, sin integrarlas a la fuerza en los sistemas principales |
| DVWA como panel de Laravel | DVWA es una aplicación PHP/MariaDB de entrenamiento, no un módulo administrativo de Laravel | Elegir una aplicación Laravel coherente con el proceso de negocio |
| crAPI como sistema de peaje | Su temática vehicular no incorpora por sí sola la operación de un peaje | Definir explícitamente cuentas, tarifas, pasos y cobros simulados en el candidato B |
| Montar todo en una tarde | Arrancar contenedores no acredita integración funcional, comprensión del negocio ni evidencia suficiente | Exigir un recorrido funcional reproducible antes de iniciar las pruebas |
| Cinco vulnerabilidades por persona | Una cuota de resultados favorece duplicados o conclusiones sin respaldo | Fijar cinco papeles de trabajo por persona; registrar los hallazgos que realmente resulten |
| Cuestionarios de control interno | Son un instrumento útil de relevamiento, pero una respuesta no prueba la eficacia del control | Complementar respuestas con inspección, configuración y pruebas; pueden emplearse listas de verificación equivalentes |
| El manual corrige los hallazgos | El manual establece reglas; el cierre técnico necesita cambios y nueva evidencia | Vincular hallazgo, regla, corrección y repetición de la prueba |
| Publicar sistemas y repositorios | Aporta trazabilidad y una demostración verificable | Publicar la demostración corregida; mantener los escenarios deliberadamente inseguros en un laboratorio aislado |

Juice Shop se describe oficialmente como una aplicación de entrenamiento escrita en Node.js, Express y Angular. crAPI es una aplicación vulnerable basada en microservicios. DVWA indica expresamente que su instalación vulnerable no debe exponerse a Internet. Estas características explican la diferencia entre un laboratorio OWASP y una aplicación empresarial de referencia. [Juice Shop](https://owasp.org/projects/juice-shop), [crAPI](https://github.com/OWASP/crAPI), [DVWA](https://github.com/digininja/DVWA).

## 3. Recomendación: uno o dos sistemas

**Recomendación principal: un sistema completo y un segundo sistema con pruebas delimitadas.** Si solo se dispone de tiempo para preparar uno, seleccionar KetanoMarket y completar el ciclo de evaluación, corrección y nueva prueba.

| Modalidad | Cobertura | Ventaja | Exigencia y decisión |
|---|---|---|---|
| Un sistema: KetanoMarket | Proceso comercial, código, datos, accesos, infraestructura, documentación y correcciones | Mayor profundidad y menor tiempo de construcción | Opción preferente cuando la fecha de entrega es cercana o ninguna aplicación existe todavía |
| Dos sistemas con alcance diferenciado | KetanoMarket integral y VíaPass Lab limitado a autorización, datos y transacciones de peaje | Compara Laravel/PHP con Node.js y Supabase sin duplicar todo el expediente | Ampliación recomendada si ambos candidatos superan el recorrido funcional inicial |
| Dos sistemas completos | Dos procesos de negocio, dos arquitecturas y dos ciclos completos de pruebas y correcciones | Más variedad tecnológica | No se recomienda para este avance: consume tiempo de auditoría en construcción e integración |

La unidad de esfuerzo será el procedimiento ejecutado, con evidencia y revisión. El segundo sistema no obliga a repetir todos los procedimientos: se documentará qué pruebas cubren ambos y cuáles solo uno. Un resultado compartido deberá señalar exactamente las versiones y componentes comunes.

### 3.1 Condiciones de entrada al trabajo de campo

1. La aplicación puede instalarse desde un repositorio siguiendo instrucciones verificadas.
2. Existe una versión inicial identificada por commit y etiqueta, con versiones de herramientas y dependencias.
3. Funciona al menos un recorrido completo del proceso de negocio.
4. Hay cuentas de prueba de distintos roles y de dos organizaciones o titulares diferentes.
5. La base contiene datos sintéticos y puede restablecerse al estado inicial.
6. El equipo dispone del código, esquema de datos, configuración y registros necesarios para el alcance acordado.

Si el candidato B no alcanza estas condiciones, el expediente y los seis roles se mantienen aplicados al candidato A. El documento de alcance registrará la decisión antes de ejecutar pruebas.

## 4. Dos candidatos de software

### 4.1 Candidato A · KetanoMarket

**Tipo:** portal B2B de pedidos y abastecimiento entre empresas. Su nombre es una propuesta del ejercicio, no un producto acreditado de Ketanolab.

| Elemento | Diseño funcional propuesto |
|---|---|
| Propósito | Registrar proveedores, compradores, productos, pedidos y entregas simuladas |
| Usuarios | Administrador, proveedor, comprador y responsable de almacén |
| Proceso central | Publicar producto → solicitar pedido → aprobar → registrar entrega → consultar reporte |
| Módulos | Usuarios y empresas; catálogo; pedidos; documentos adjuntos; movimientos de inventario; reportes y bitácora |
| Tecnología | Laravel y PHP con soporte vigente; Blade para limitar complejidad; Composer; npm/Vite para recursos de interfaz |
| Datos | PostgreSQL, migraciones, restricciones y datos de prueba reproducibles |
| Infraestructura propia | Docker para reproducibilidad; Nginx y PHP-FPM en un entorno que permita revisar su configuración |
| Despliegue de demostración | Host con soporte para Laravel o contenedores; HTTPS y datos sintéticos |
| Repositorio propuesto | `ketanomarket-lab`, nombre de trabajo sin URL asignada |
| Fuera del producto mínimo | Importaciones aduaneras reales, facturación fiscal, integración con proveedores internacionales, pagos y datos de clientes reales |

**Escenarios de auditoría:** separación de pedidos entre empresas, permisos para aprobar y modificar, descarga de adjuntos, validación de cantidades y precios, integridad de inventario, manejo de sesiones, dependencias Composer/npm, configuración y recuperación de datos.

Recorrido de aceptación: un proveedor publica un producto; un comprador de otra empresa crea un pedido; el responsable autorizado lo aprueba; almacén registra la entrega; el reporte refleja la operación y la bitácora identifica al responsable.

La documentación oficial de Laravel proporciona pautas de despliegue con Nginx y configuración de producción. La versión de Laravel/PHP se fijará al crear el repositorio, usando una combinación con soporte; no se elige una versión antigua para asegurar hallazgos. [Despliegue](https://laravel.com/docs/13.x/deployment), [soporte de Laravel](https://laravel.com/docs/13.x/releases).

### 4.2 Candidato B · VíaPass Lab

**Tipo:** sistema web de gestión de cuentas vehiculares y transacciones simuladas de peaje. Es una aplicación académica de referencia, independiente del sistema de peaje mencionado por Roger.

| Elemento | Diseño funcional propuesto |
|---|---|
| Propósito | Registrar vehículos, asignar una categoría y procesar pasos con una tarifa simulada |
| Usuarios | Titular de cuenta, operador y administrador |
| Proceso central | Registrar vehículo → cargar saldo de prueba → registrar paso → calcular tarifa → descontar una vez → emitir comprobante |
| Módulos mínimos | Cuentas y vehículos; tarifas; transacciones y bitácora |
| Tecnología | Next.js/React con TypeScript, rutas de servidor sobre Node.js y dependencias npm |
| Datos y autenticación | Supabase: PostgreSQL y Auth; políticas de acceso por titular o entidad operadora |
| Infraestructura | Demostración en Vercel con Supabase; entorno de prueba separado para reproducir escenarios |
| Repositorio propuesto | `viapass-lab`, nombre de trabajo sin URL asignada |
| Fuera del producto mínimo | Barreras físicas, cámaras, reconocimiento de matrículas, conexión con carreteras reales y cobros bancarios |

**Escenarios de auditoría:** acceso a vehículos de otro titular, autorización de cambios de tarifa, cálculo de importes en servidor, duplicación de un paso, integridad del saldo, privilegios de la API, políticas RLS y claves privilegiadas fuera del navegador.

Recorrido de aceptación: un titular registra un vehículo y recibe saldo sintético; un operador registra un paso; el sistema calcula la tarifa; una repetición de la misma solicitud no debe duplicar el cargo; el titular consulta su propio comprobante.

En Supabase deben examinarse tanto los privilegios sobre tablas como las políticas que restringen filas. La revisión se realizará con usuarios ordinarios y contexto de autenticación documentado; una consulta administrativa que eluda esas políticas no demuestra su eficacia. [Documentación de RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

### 4.3 Comparación para la elección

| Criterio | KetanoMarket | VíaPass Lab |
|---|---|---|
| Afinidad con la propuesta del equipo | Plataforma comercial con Laravel/PHP | Sistema de peaje con Node.js y Supabase |
| Código y dependencias | Backend PHP, interfaz y Composer/npm | TypeScript, código de servidor y npm |
| Datos | Relaciones, transacciones, restricciones, privilegios y recuperación | Lo anterior, más autorización de filas y separación entre usuarios de la API |
| Infraestructura observable | Configuración propia de Nginx, contenedores y PHP-FPM | Configuración disponible en servicios gestionados y límites de responsabilidad |
| Prueba de negocio destacada | Una empresa no puede acceder a los pedidos de otra | Un paso no debe cobrarse dos veces |
| Prioridad propuesta | Principal | Complementario y acotado |

Vercel soporta Node.js como entorno oficial de funciones; PHP requiere alternativas adicionales, como entornos comunitarios, según su documentación. Para auditar Nginx se necesita un despliegue bajo control del equipo; una aplicación alojada en Vercel no da acceso al Nginx interno del proveedor. [Entornos de Vercel](https://vercel.com/docs/functions/runtimes).

En servicios gestionados se revisarán los controles accesibles al cliente. No se registrarán como inspeccionados el sistema operativo, la infraestructura física ni otros componentes administrados por Supabase o Vercel sin evidencia de acceso. [Responsabilidad compartida de Supabase](https://supabase.com/docs/guides/deployment/shared-responsibility-model).

## 5. Objetivos, alcance y criterios

### 5.1 Objetivo general

Evaluar el diseño y la operación observada de controles de seguridad en las aplicaciones de referencia y en los documentos organizacionales incluidos en el alcance, identificar brechas verificables, priorizar su tratamiento y proponer reglas de desarrollo seguro respaldadas por evidencia.

### 5.2 Objetivos específicos

1. Identificar procesos, activos, versiones, responsables y fronteras de confianza.
2. Evaluar código, autenticación, autorización, datos, dependencias y configuración.
3. Documentar controles conformes, deficiencias y procedimientos sin evidencia suficiente.
4. Valorar los riesgos de las deficiencias comprobadas, evitando duplicados.
5. Corregir una selección priorizada y repetir las mismas pruebas sobre otra versión.
6. Vincular resultados con el Manual de Desarrollo Seguro y un plan de acción.

### 5.3 Cobertura y tipos de evidencia

| Identificación | Fuente | Qué permite concluir |
|---|---|---|
| ENT | Documentos y entrevistas reales de Ketanolab | Situación organizacional efectivamente documentada |
| LAB-A | Código, datos y entorno de KetanoMarket | Estado de la versión examinada del candidato A |
| LAB-B | Código, datos y entorno de VíaPass Lab | Estado de la versión examinada del candidato B |
| REF | Normas, documentación técnica y estudios externos | Criterios y antecedentes metodológicos |

La ausencia de un documento solicitado se registrará como información no recibida, salvo que una declaración del responsable u otra prueba permita concluir que el documento no existe. Las observaciones públicas previas conservarán sus fechas y fuentes; no se convertirán automáticamente en hallazgos del nuevo laboratorio.

### 5.4 Criterios propuestos

| Referencia | Uso en este trabajo |
|---|---|
| ISO/IEC 27001:2022 | Marco de gestión y selección de controles; la revisión de aplicaciones no acredita conformidad integral del SGSI |
| ISO/IEC 27002:2022 | Correspondencia de controles con procedimientos y recomendaciones; énfasis en 8.4, 8.8, 8.9, 8.13, 8.15, 8.24 y 8.25–8.33 |
| ISO/IEC 27005:2022 | Evaluación y tratamiento de riesgos adaptados al ejercicio |
| OWASP ASVS y guías de pruebas web/API | Requisitos técnicos verificables; edición y requisito exacto identificados al elaborar el programa |
| NIST SP 800-218, SSDF | Desarrollo, construcción y mantenimiento seguros |
| Documentación de Laravel, PHP, Node.js, PostgreSQL, Supabase y Nginx | Criterios de configuración compatibles con las versiones elegidas |
| Normativa y contratos aplicables a Ketanolab | Matriz legal con fuente, requisito, aplicabilidad y documento que lo sustenta |

ISO/IEC 27001 establece requisitos del sistema de gestión; ISO/IEC 27002 desarrolla orientación sobre controles. Las conclusiones se limitarán a los criterios seleccionados y a la evidencia disponible. [ISO 27001](https://www.iso.org/standard/27001), [ISO 27002](https://www.iso.org/standard/75652.html).

Los cuestionarios y listas de verificación documentarán la comprensión del control. La eficacia se comprobará con evidencia adicional. Un incumplimiento documental, una vulnerabilidad técnica y una limitación de acceso tienen tratamientos diferentes.

## 6. Equipo: tres parejas y responsabilidades individuales

Se propone conservar las especialidades ya asignadas y agruparlas para ejecutar el trabajo. Las parejas cubren los sistemas aprobados; cada persona prepara y defiende sus propios papeles.

| Pareja | Integrantes | Cobertura coordinada |
|---|---|---|
| P1 · Código y construcción | José Luis Quispe Vargas y Amílcar Quispe Santos | Código, dependencias, secretos y proceso de construcción |
| P2 · Accesos, datos y continuidad | Omar Quispe Vargas y Jhamil Calixto Mamani Quea | Autorización, integridad de datos, recuperación y trazabilidad |
| P3 · Infraestructura y gobierno | Alex David Tola Julián y José Luis Gutiérrez Morales | Despliegue, arquitectura, documentos organizacionales y criterios |

### 6.1 Asignación individual y productos

| Integrante | Responsabilidad individual | Cinco papeles de trabajo propuestos | Evidencias que debe reunir | Aporte al cierre |
|---|---|---|---|---|
| **Omar Quispe Vargas** | Coordinación, alcance, cuentas, autorización y trazabilidad del proceso | ACC-01 matriz de roles; ACC-02 autenticación y sesiones; ACC-03 acceso entre titulares/empresas; ACC-04 privilegios y cambios de permisos; ACC-05 trazabilidad de operaciones críticas | Matriz esperada, solicitudes y respuestas de prueba, registros, identidad y rol usados | Integración de legajos, informe y carta de gerencia |
| **José Luis Quispe Vargas** | Revisión de código de aplicación y controles de negocio | COD-01 validación en servidor; COD-02 consultas y persistencia; COD-03 archivos y descargas; COD-04 salidas y tratamiento de errores; COD-05 lógica de pedidos o cobros e idempotencia | Referencias a commit/archivo/línea, casos de prueba, resultados de análisis y reproducciones manuales | Consolidación técnica del manual y propuestas de corrección |
| **Amílcar Quispe Santos** | Dependencias, secretos, construcción, riesgos y calidad | SUM-01 inventario y archivos lock; SUM-02 avisos de seguridad aplicables; SUM-03 secretos y variables; SUM-04 revisión y permisos del pipeline; SUM-05 separación de versiones y pruebas de entrega | Inventario de componentes, reportes originales, avisos del mantenedor, configuración y ejecuciones de CI | Matriz de riesgos, índice de hallazgos y coordinación de revisión cruzada |
| **Jhamil Calixto Mamani Quea** | Base de datos, integridad, respaldos y recuperación | DAT-01 esquema y restricciones; DAT-02 privilegios/RLS según sistema; DAT-03 integridad y concurrencia; DAT-04 copia y restauración; DAT-05 conservación y registros de cambios | Esquemas, resultados con distintos usuarios, conciliaciones, bitácora de copia y recuperación | Procedimientos de respaldo, continuidad y tratamiento de información |
| **Alex David Tola Julián** | Arquitectura, infraestructura y despliegue | INF-01 arquitectura y exposición; INF-02 configuración Nginx/contenedores; INF-03 TLS y encabezados; INF-04 ambientes, secretos de despliegue y configuración; INF-05 registros y actualizaciones | Diagramas, configuraciones exportadas, versiones, encabezados y registros del entorno evaluado | Reglas de despliegue, configuración y operación segura |
| **José Luis Gutiérrez Morales** | Gobierno, documentación, criterios y derechos sobre el software | GOB-01 contexto, organización y activos; GOB-02 documentación y responsabilidades; GOB-03 propiedad y licencias; GOB-04 personal, terceros y accesos documentados; GOB-05 datos, requisitos y aplicabilidad | Documentos de empresa recibidos, actas, inventarios, licencias y matrices de criterios | Legajo permanente, revisión documental del manual y matriz de aplicabilidad |

Los códigos definitivos tendrán el prefijo `LC-`, por ejemplo `LC-COD-01`. La columna de cinco papeles representa **treinta procedimientos previstos para el equipo**, no treinta vulnerabilidades ni treinta papeles obligatorios por sistema.

ACC-03 prueba la autorización de la aplicación; DAT-02 prueba los privilegios y políticas de la base. Si ambos revelan una única causa y consecuencia, se relacionan en una sola ficha de hallazgo. INF-02 se aplica a Nginx propio en A; en B solo se evalúa lo que el proveedor permite configurar.

Cada papel identifica los sistemas y dominios cubiertos. Cuando proceda, podrá contener resultados separados de A y B; si los procedimientos son muy diferentes, se usarán subcédulas `-A` y `-B`.

### 6.2 Revisión y defensa individual

| Producto preparado por | Revisión propuesta |
|---|---|
| P1 · Código y construcción | P2 revisa reproducibilidad y evidencia de los resultados |
| P2 · Accesos y datos | P3 revisa criterios, referencias y evidencia |
| P3 · Infraestructura y gobierno | P1 revisa sustento técnico y correspondencia con controles |
| Matriz de riesgos preparada por Amílcar | Revisión de José Luis Gutiérrez y Omar |
| Integración del informe por Omar | Revisión de José Luis Gutiérrez y Amílcar, excluyendo sus propias conclusiones sin segunda revisión |

Quien haya desarrollado una función declara esa participación y otra persona valida la prueba y conclusión sobre esa función. El informe describirá el carácter académico y la participación del equipo en la construcción; la revisión cruzada no lo convierte en un encargo independiente de una firma externa.

Para la defensa, cada integrante expondrá: objetivo de su procedimiento, criterio utilizado, versión y entorno, evidencia obtenida, resultado, riesgo cuando exista deficiencia y comprobación de la corrección cuando se haya realizado.

## 7. Cartapacio: legajos, orden e índice documental

**Orden de presentación adoptado: Permanente → Planificación → Corriente → Resumen.** Es la organización propuesta para este expediente; no se presenta como un orden universal exigido por ISO ni como una clasificación contable de activo corriente/no corriente.

En otras metodologías la planificación forma parte del archivo corriente o el resumen se coloca al inicio. Se conservará un único índice que explique dónde se encuentra cada documento.

La guía boliviana G/CI-013 describe el legajo permanente como documentación para consulta continua y actualización. Su ámbito es la auditoría interna del sector público; aquí se utiliza como referencia de organización documental, sin atribuirle obligatoriedad sobre una empresa privada. [Guía de la Contraloría](https://www.contraloria.gob.bo/wp-content/uploads/2022/06/20121217_346.pdf).

### 7.1 Documentos individuales del legajo permanente

| Índice | Documento individual previsto | Contenido y origen | Preparación |
|---|---|---|---|
| LP-00 | Índice y control del legajo | Referencia, documento, versión, fuente y folios | José Luis G. |
| LP-01 | Ficha institucional y antecedentes | Razón social, servicios, trayectoria y responsable, con fuentes | José Luis G. |
| LP-02 | Documentación legal | Copias recibidas de NIT, matrícula SEPREC, constitución y representación pertinentes | Omar recibe; José Luis G. organiza |
| LP-03 | Organización y funciones | Organigrama relevado y confirmado, funciones e interlocutores | José Luis G. |
| LP-04 | Servicios y procesos de desarrollo | Narrativa, clientes por tipo y proceso de desarrollo efectivamente relevado | José Luis Q. y José Luis G. |
| LP-05 | Inventario de activos y aplicaciones | Activo, titular, entorno, uso, responsable y clasificación ENT/LAB | Alex y Jhamil |
| LP-06 | Arquitectura y flujos | Diagramas del laboratorio aprobado, componentes y fronteras de confianza | Alex |
| LP-07 | Marco de criterios y aplicabilidad | Normas, requisitos técnicos, contratos y fundamento de aplicación | José Luis G. y Amílcar |
| LP-08 | Titularidad, licencias y proveedores | Origen de código, licencias y servicios utilizados | José Luis G. |
| LP-09 | Antecedentes de seguridad | Observaciones históricas fechadas y documentos recibidos de revisiones anteriores | Omar y Alex |

Se imprimirán copias autorizadas de los documentos legales, conservando su origen. Las descripciones y diagramas elaborados por el equipo llevarán autor, fecha y fuente; no reemplazan documentos emitidos por terceros.

### 7.2 Documentos individuales del legajo de planificación

| Índice | Documento individual previsto | Contenido | Preparación |
|---|---|---|---|
| PL-00 | Índice y control del legajo | Documentos y referencias al permanente | Omar |
| PL-01 | Acuerdo del encargo y alcance | Entidad, laboratorio, sistemas, entornos, pruebas y destinatarios | Omar |
| PL-02 | Participación, independencia y confidencialidad | Relación con Ketanolab, funciones desarrolladas y revisión asignada | Todos; integra Omar |
| PL-03 | Memorándum de planificación de auditoría | Antecedentes, objetivos, alcance, criterios, enfoque, limitaciones y productos | Omar |
| PL-04 | Relevamiento y solicitud de información | Guía de entrevista, solicitud y actas; origen de las respuestas | José Luis G. |
| PL-05 | Matriz de riesgos inicial | Activo, escenario, impacto, probabilidad, control previsto y prioridad | Amílcar |
| PL-06 | Evaluación preliminar del control interno | Cuestionarios o listas de verificación y evidencia requerida por control | Cada responsable |
| PL-07 | Programas de auditoría | Objetivo, procedimiento, alcance, muestra, criterio y evidencia esperada | Cada responsable |
| PL-08 | Equipo, cronograma y presupuesto de horas | Treinta procedimientos, responsables, revisión, hitos y horas acordadas | Omar |
| PL-09 | Gestión de evidencia y referencias | Códigos, archivos originales, metadatos, custodia y versiones | Amílcar |
| PL-10 | Especificación del laboratorio | Datos sintéticos, cuentas, instalación, versiones y recorrido funcional | Alex, José Luis Q. y Jhamil |
| PL-11 | Revisión del plan | Confirmación de los sistemas, cobertura y control de cambios del alcance | Equipo y coordinador |

La evaluación preliminar identifica controles existentes, declarados, propuestos y no evaluados. Se examinarán controles de desarrollo, cambios, accesos y operación pertinentes al alcance, sin llamar a toda prueba de una aplicación una evaluación completa de controles generales de TI.

### 7.3 Documentos del legajo corriente

| Sección | Documentos y evidencias | Responsable |
|---|---|---|
| LC-COD | Papeles COD-01 a COD-05 y evidencias de código | José Luis Q. |
| LC-SUM | Papeles SUM-01 a SUM-05 y evidencias de dependencias/construcción | Amílcar |
| LC-ACC | Papeles ACC-01 a ACC-05 y evidencias de acceso | Omar |
| LC-DAT | Papeles DAT-01 a DAT-05 y evidencias de datos/recuperación | Jhamil |
| LC-INF | Papeles INF-01 a INF-05 y evidencias de infraestructura | Alex |
| LC-GOB | Papeles GOB-01 a GOB-05 y evidencias organizacionales | José Luis G. |
| LC-H | Fichas de hallazgo vinculadas con los papeles que las sustentan | Autor del resultado; consolida Amílcar |
| LC-RT | Repetición de pruebas después de correcciones | Auditor del procedimiento y revisor asignado |
| LC-QC | Observaciones de revisión y resolución | Revisores cruzados |

El legajo corriente documenta resultados conformes y no conformes, además de las limitaciones. No es solo un catálogo de vulnerabilidades.

### 7.4 Documentos del legajo de resumen

| Índice | Documento individual previsto | Contenido | Preparación |
|---|---|---|---|
| LR-00 | Índice del legajo | Referencias y folios | Omar |
| LR-01 | Informe de auditoría | Alcance, criterios, resultados, hallazgos, limitaciones y conclusiones por objeto examinado | Omar con aportes de todos |
| LR-02 | Carta de gerencia | Resumen para el propietario y acciones prioritarias | Omar |
| LR-03 | Matriz consolidada de hallazgos | Riesgo, evidencia, responsable propuesto, plazo y estado | Amílcar |
| LR-04 | Validación de resultados | Comentarios efectivamente recibidos y resolución de discrepancias | Omar |
| LR-05 | Manual de Desarrollo Seguro v2 | Reglas vinculadas a resultados y criterios | José Luis Q.; revisión de todos |
| LR-06 | Plan de acción | Medidas técnicas, documentales y de seguimiento | Cada responsable; integra Omar |
| LR-07 | Resultados de correcciones y nueva prueba | Versión inicial, versión corregida, evidencia y estado de riesgos | Autores y revisores |
| LR-08 | Entrega y presentación | Acta de entrega cuando se produzca y material de exposición | Omar |

### 7.5 Carpeta propuesta para el cartapacio

La siguiente estructura se materializará después de confirmar los sistemas. Los nombres de documentos corresponden al índice anterior.

```text
01_KETANOLAB/
├── docs/
│   └── 00_DOCUMENTO_MAESTRO_AUDITORIA_KETANOLAB.md
└── CARTAPACIO/
    ├── 00_CONTROL/
    │   ├── INDICE_GENERAL.md
    │   ├── EQUIPO_Y_ASIGNACIONES.md
    │   └── CONTROL_DOCUMENTAL.md
    ├── 01_LEGAJO_PERMANENTE/
    │   ├── LP-00_INDICE.md
    │   ├── LP-01_FICHA_INSTITUCIONAL.md
    │   ├── LP-02_DOCUMENTACION_LEGAL.md
    │   ├── LP-03_ORGANIZACION_Y_FUNCIONES.md
    │   ├── LP-04_SERVICIOS_Y_DESARROLLO.md
    │   ├── LP-05_INVENTARIO.md
    │   ├── LP-06_ARQUITECTURA.md
    │   ├── LP-07_CRITERIOS_Y_APLICABILIDAD.md
    │   ├── LP-08_TITULARIDAD_Y_PROVEEDORES.md
    │   ├── LP-09_ANTECEDENTES_SEGURIDAD.md
    │   └── anexos/
    ├── 02_LEGAJO_PLANIFICACION/
    │   ├── PL-00_INDICE.md
    │   ├── PL-01_ENCARGO_Y_ALCANCE.md
    │   ├── PL-02_PARTICIPACION_Y_CONFIDENCIALIDAD.md
    │   ├── PL-03_MEMORANDUM_PLANIFICACION.md
    │   ├── PL-04_RELEVAMIENTO.md
    │   ├── PL-05_RIESGOS.md
    │   ├── PL-06_CONTROL_INTERNO.md
    │   ├── PL-07_PROGRAMAS.md
    │   ├── PL-08_EQUIPO_Y_CRONOGRAMA.md
    │   ├── PL-09_EVIDENCIA_Y_REFERENCIAS.md
    │   ├── PL-10_LABORATORIO.md
    │   └── PL-11_REVISION_DEL_PLAN.md
    ├── 03_LEGAJO_CORRIENTE/
    │   ├── CODIGO_Y_CONSTRUCCION/
    │   ├── ACCESOS_Y_DATOS/
    │   ├── INFRAESTRUCTURA_Y_GOBIERNO/
    │   ├── HALLAZGOS/
    │   ├── REPRUEBAS/
    │   └── REVISION_CALIDAD/
    └── 04_LEGAJO_RESUMEN/
        ├── LR-00_INDICE.md
        ├── LR-01_INFORME.md
        ├── LR-02_CARTA_GERENCIA.md
        ├── LR-03_MATRIZ_HALLAZGOS.md
        ├── LR-04_VALIDACION.md
        ├── LR-05_MANUAL_DESARROLLO_SEGURO.md
        ├── LR-06_PLAN_ACCION.md
        ├── LR-07_CORRECCIONES_Y_REPRUEBAS.md
        └── LR-08_ENTREGA_Y_PRESENTACION.md
```

Los originales editables podrán mantenerse en Markdown o Word; se exportarán PDF individuales para cada documento y un PDF integrado por legajo. El índice registrará una única versión vigente. El cartapacio físico tendrá separadores, índice y foliación; archivos ejecutables, registros extensos y exportaciones se referenciarán en un anexo digital.

### 7.6 Conexión con las carpetas existentes

| Carpeta actual | Ubicación futura de su contenido |
|---|---|
| `docs/` | Documentos maestros y antecedentes de versiones |
| `01_PLANIFICACION/` | `CARTAPACIO/02_LEGAJO_PLANIFICACION/` |
| `02_PAPELES_DE_TRABAJO/` | `CARTAPACIO/03_LEGAJO_CORRIENTE/`, conservando un campo de dominio D1–D5 |
| `03_HALLAZGOS/` | `CARTAPACIO/03_LEGAJO_CORRIENTE/HALLAZGOS/` |
| `04_ENTREGABLES/` | Manual, políticas y anexos referenciados desde el legajo de resumen |
| `05_INFORME_FINAL/` | Informes y avances históricos; versión de entrega referenciada desde el resumen |

La reorganización posterior deberá conservar los avances y reparar sus enlaces. El cartapacio será el expediente de entrega; no habrá dos versiones de un mismo papel evolucionando en paralelo.

## 8. Fases y flujo de trabajo

| Fase | Qué se realiza | Documentos y salida | Condición de terminación |
|---|---|---|---|
| 1 · Definición | Confirmar A, B o ambos; fijar objetivos y alcance | Documento maestro confirmado, PL-01 y PL-03 | Se identifica qué será empresa real y qué será laboratorio |
| 2 · Conocimiento | Recibir documentos de empresa y relevamiento; describir servicios y activos | LP-01 a LP-09; PL-04 | Cada afirmación relevante tiene origen identificado |
| 3 · Preparación técnica | Construir o adaptar el producto mínimo; documentar origen/licencia; probar su instalación | PL-10, arquitectura e inventario versionado | Recorrido funcional y restauración del estado inicial disponibles |
| 4 · Planificación de pruebas | Seleccionar controles, riesgos, procedimientos, cuentas y muestras | PL-05 a PL-09 y PL-11 | Los seis auditores conocen sus procedimientos y evidencias esperadas |
| 5 · Ejecución | Revisar documentos, código, datos y configuración; ejecutar casos acordados | LC-COD/SUM/ACC/DAT/INF/GOB | Resultados reproducibles y revisados |
| 6 · Evaluación | Confirmar alertas, valorar impacto y agrupar causas comunes | LC-H y matriz de riesgos actualizada | Cada hallazgo está sustentado y tiene alcance preciso |
| 7 · Corrección y nueva prueba | Aplicar cambios seleccionados y repetir los casos | LC-RT, versiones comparables | Se acredita qué se corrigió y qué permanece abierto |
| 8 · Informe y entrega | Consolidar resultados, manual y plan de acción | LR-01 a LR-08 | Conclusiones coherentes con la evidencia y los límites del trabajo |

```mermaid
flowchart TD
    A[Confirmar sistemas y alcance] --> B[Legajo permanente: empresa y entorno]
    B --> C[Planificación: riesgos, controles y programas]
    C --> D[Versión inicial y recorrido funcional]
    D --> E[Pruebas y papeles de trabajo]
    E --> F{Resultado comprobado}
    F -->|Control conforme| G[Conclusión y evidencia]
    F -->|Deficiencia| H[Hallazgo y valoración de riesgo]
    F -->|Evidencia insuficiente| I[Limitación documentada]
    H --> J[Corrección seleccionada y regla del manual]
    J --> K[Repetir prueba en versión corregida]
    G --> L[Informe, manual y plan de acción]
    I --> L
    K --> L
```

La matriz inicial se actualiza conforme se obtiene evidencia. El riesgo residual posterior a una corrección se reevalúa después de comprobar su funcionamiento; no se reduce solo porque exista una recomendación o una política redactada.

## 9. Procedimientos, evidencia y hallazgos

### 9.1 Contenido de cada papel de trabajo

| Campo | Contenido |
|---|---|
| Identificación | Código, título, autor, revisor y fechas |
| Objeto | ENT, LAB-A o LAB-B; proceso, componente y dominio D1–D5 |
| Estado examinado | Commit, despliegue, versiones y configuración relevante |
| Objetivo y criterio | Qué se comprueba y requisito exacto que se utiliza |
| Riesgo relacionado | Referencia a la matriz y consecuencia posible |
| Alcance y muestra | Universo conocido, casos elegidos y fundamento de selección |
| Procedimiento | Pasos, herramienta/versión, rol y parámetros necesarios para repetirlo |
| Resultado esperado y observado | Descripción factual y comparación |
| Evidencia | Archivos originales, capturas, registros o documentos y su ubicación |
| Conclusión | Conforme, deficiencia comprobada, no aplicable justificado o no evaluado por limitación |
| Seguimiento | Hallazgo relacionado, corrección y nueva prueba cuando correspondan |

### 9.2 Ejemplo de recorrido completo

Ejemplo didáctico propuesto; no constituye una prueba ejecutada ni un hallazgo existente:

1. **Requisito:** un comprador solo puede consultar pedidos de su empresa.
2. **Riesgo:** exposición de pedidos de otra empresa.
3. **Procedimiento:** `LC-ACC-03`, usando dos compradores de empresas distintas y un pedido de cada una.
4. **Prueba:** consultar el pedido ajeno con la cuenta del primer comprador y registrar la respuesta.
5. **Evidencia:** petición, respuesta, rol y registro del servidor; si corresponde, política de autorización y referencia de código.
6. **Conclusión:** si el acceso indebido se confirma, preparar `H-A-001`; si se deniega conforme al criterio, registrar control conforme.
7. **Tratamiento:** corregir autorización en servidor; en B, comprobar también privilegios y políticas de datos aplicables.
8. **Manual:** revisar la correspondencia con R-10 y R-11 del borrador, y con controles de acceso y codificación segura.
9. **Nueva prueba:** repetir el caso sobre la versión corregida y comprobar también que el titular legítimo conserva acceso.

### 9.3 Contenido de cada ficha de hallazgo

Código, objeto examinado, título, condición, criterio, causa sustentada o no determinada, efecto observado y riesgo potencial diferenciados, prioridad, referencias a papeles y evidencias, recomendación, comentario recibido, responsable propuesto y estado de seguimiento.

Una alerta automática será un resultado por validar. El hallazgo exige confirmar su aplicabilidad y explicar su efecto en el sistema examinado. Si varias herramientas detectan la misma causa, sus reportes se incorporan a la misma ficha.

### 9.4 Índices y referencias cruzadas

| Elemento | Ejemplo de código | Relación |
|---|---|---|
| Papel de trabajo | `LC-ACC-03` | Procedimiento aprobado en PL-07 |
| Subcédula de un sistema | `LC-ACC-03-A` | Prueba de autorización en LAB-A |
| Evidencia | `EV-A-ACC-03-01` | Archivo original y fecha en el registro de evidencia |
| Hallazgo | `H-A-001` | Deficiencia sustentada en una o más cédulas |
| Corrección y nueva prueba | `RT-A-001` | Hallazgo, commit de corrección y repetición del caso |
| Acción y regla del manual | `PA-001` y `R-XX` | Responsable, plazo y práctica que previene recurrencia |

Las marcas impresas tendrán leyenda: V = verificado con evidencia; D = diferencia; I = indagación; R = referencia cruzada. Una marca de indagación no equivale a una comprobación técnica.

Los registros y capturas conservarán contexto suficiente para repetir la prueba. El inventario digital incluirá nombre, fecha, autor y, para archivos exportados, huella SHA-256 cuando resulte útil para controlar integridad. El expediente de auditoría con datos empresariales y evidencias sensibles conservará acceso restringido; los repositorios públicos de demostración contendrán código publicable y datos sintéticos.

## 10. Dependencias, configuración y correcciones

| Componente | Procedimiento previsto | Qué se debe acreditar |
|---|---|---|
| Laravel/PHP y paquetes Composer | Inventariar versiones y archivo lock; revisar avisos y ejecutar análisis de dependencias | Paquete instalado, versión afectada, aviso oficial y aplicabilidad |
| Node.js y npm | Revisar árbol de dependencias, lockfile y avisos; validar contexto de ejecución | Diferencia entre dependencias de desarrollo y de ejecución, ruta afectada e impacto |
| Código propio o generado con IA | Revisar autorización, validación, secretos, errores y lógica de negocio | Referencia al código y reproducción del comportamiento |
| Nginx y contenedores propios | Inspeccionar configuración, permisos, exposición y actualización | Configuración real del entorno y evidencia de comportamiento |
| Supabase | Revisar usuarios, privilegios, RLS, funciones y claves por contexto de uso | Pruebas con distintos titulares y operaciones permitidas/denegadas |
| Recuperación | Copiar y restaurar en un destino de prueba; conciliar una muestra de datos | Registro de ejecución y resultado de recuperación; cobertura de archivos separada de la base |

`composer audit` y `npm audit` aportan reportes de avisos conocidos; se conservarán sus resultados originales antes de cambiar dependencias. La ausencia de avisos no demuestra que el software esté libre de fallas. La actualización se hará sobre una versión separada y se acompañará de pruebas funcionales. [Composer](https://getcomposer.org/doc/03-cli.md#audit), [npm](https://docs.npmjs.com/cli/v11/commands/npm-audit/).

No es necesario incorporar Java, PHP, Node.js y todos los gestores de paquetes para que el trabajo tenga profundidad. Se examinarán los componentes realmente usados. Un incidente de prensa no se registrará como vulnerabilidad del laboratorio sin correspondencia comprobada con su inventario.

### 10.1 Demostración publicada y entorno de prueba

| Entorno | Uso | Evidencia |
|---|---|---|
| Laboratorio inicial | Pruebas reproducibles con datos sintéticos; escenarios didácticos identificados si se incorporan | Commit inicial, configuración y resultados anteriores a correcciones |
| Laboratorio corregido | Repetición de pruebas y comprobación de controles | Commit posterior y comparación del mismo caso |
| Demostración publicada | Presentación funcional con los controles de publicación revisados | URL real cuando exista, identificador de despliegue y versión |

Los escenarios deliberadamente vulnerables se documentarán como tales y se ejecutarán en un entorno aislado. La demostración pública utilizará la versión revisada. Si se detecta una falla en la demostración, se documentará y corregirá antes de continuar su exposición. Los servicios de correo, pago y hardware serán simulados o de prueba dentro del alcance definido.

### 10.2 Medición del avance y de resultados

- **Cobertura de procedimientos:** ejecutados y revisados respecto de los procedimientos aplicables aprobados.
- **Cobertura de controles:** controles con evidencia suficiente respecto de controles seleccionados; se declaran los no evaluados.
- **Hallazgos:** únicos, validados y clasificados por riesgo y objeto examinado.
- **Correcciones:** cerradas con nueva prueba respecto de las correcciones seleccionadas para el ejercicio.
- **Documentación:** documentos emitidos, revisados y con anexos de soporte identificados.

No se asignará una madurez general a Ketanolab a partir de resultados de laboratorio. Si se evalúa madurez organizacional, se definirán por separado los criterios y la evidencia empresarial de cada nivel. Los porcentajes del avance anterior no se trasladan automáticamente al nuevo alcance.

## 11. Secuencia de entregas y esfuerzo

| Entrega | Trabajo | Producto | Participación |
|---|---|---|---|
| E0 · Actual | Propuesta de sistemas, alcance, roles y cartapacio | Este documento maestro | Coordinación con el equipo |
| E1 · Tras confirmar sistemas | Actualizar documentos base y producir documentos del permanente con información disponible | LP individual y PDF integrado, con anexos legales recibidos | José Luis G. y Omar, apoyo técnico |
| E2 · Antes de las pruebas | Completar laboratorio, riesgos, programas y asignaciones | PL individual y PDF integrado | Todos según rol |
| E3 · Trabajo de campo | Ejecutar y revisar los treinta procedimientos previstos o su cobertura ajustada | LC con evidencias y fichas comprobadas | Cada integrante y su revisor |
| E4 · Cierre | Seleccionar correcciones, repetir pruebas y consolidar resultados | LR, manual v2 y presentación | Todos; integra Omar |

Las fechas y horas se fijarán con la entrega real de la materia. La estimación debe reservar tiempo para construcción, documentación, revisión y corrección. Preparar dos aplicaciones desde cero es una actividad adicional a auditarlas.

Si se necesitan tres bloques de trabajo, usar: preparación y LP/PL; ejecución y evidencia; correcciones y cierre. Cada bloque comienza cuando existe su entrada verificable; no equivale automáticamente a una semana de calendario.

## 12. Estudios recibidos y fuentes técnicas

### 12.1 Estudio sobre digitalización de archivos con Laravel

**Título:** *Gap Audit and ISO/IEC 27001:2022 Control Implementation for Improving the Control Conformity of a Web-Based Local Archive Digitization System*.

El texto propone evaluación inicial, análisis de riesgos, corrección y repetición de pruebas en laboratorio. Es útil como referencia de ese ciclo. Su primera página indica aceptación el 30/11/2026 y publicación el 16/12/2026, fechas posteriores a este documento; además, muestra campos provisionales de DOI e ISSN. Se registra como material recibido con metadatos editoriales por verificar, sin atribuirle validación editorial consolidada ni transferir sus resultados al ejercicio.

[Enlace recibido](https://ejournal.unuja.ac.id/index.php/jicai/article/view/17756/6763) · [PDF consultado](https://ejournal.unuja.ac.id/index.php/jicai/article/download/17756/6763).

### 12.2 Estudio sobre el sistema de inventarios Phoenix

**Título:** *Análisis de vulnerabilidades en el sistema de inventarios Phoenix en una IPS nivel 1*, de Ricardo Alfonso Ruiz Cortes, Jhon Carlos Ruiz Cortes y Hector Manuel Herrera Herrera, Fundación Universitaria Los Libertadores.

Describe un sistema PHP/MySQL y organiza el trabajo en identificación del entorno, pruebas de seguridad y presentación de resultados. Aporta un ejemplo de conexión entre reconocimiento, riesgos y recomendaciones. Sus resultados pertenecen a su propio caso; no son evidencia sobre Ketanolab ni prescriben el orden del cartapacio propuesto aquí.

[Enlace recibido](https://repository.libertadores.edu.co/server/api/core/bitstreams/c5ec9328-c954-4af3-a864-76e8b8427d13/content) · [Descarga alternativa consultada, mismo identificador](https://repository.libertadores.edu.co/bitstreams/c5ec9328-c954-4af3-a864-76e8b8427d13/download).

### 12.3 Referencias de uso técnico y documental

| Fuente | Uso |
|---|---|
| [ISO/IEC 27001:2022](https://www.iso.org/standard/27001) y [27002:2022](https://www.iso.org/standard/75652.html) | Marco y controles; no reproducen una certificación del trabajo |
| [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) | Selección de requisitos técnicos para programas |
| [NIST SSDF](https://csrc.nist.gov/pubs/sp/800/218/final) | Prácticas de desarrollo y mantenimiento |
| [Laravel: despliegue](https://laravel.com/docs/13.x/deployment) y [soporte](https://laravel.com/docs/13.x/releases) | Configuración y elección de versiones |
| [Composer: audit](https://getcomposer.org/doc/03-cli.md#audit) y [npm: audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/) | Reportes de dependencias |
| [Supabase: RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) y [responsabilidad compartida](https://supabase.com/docs/guides/deployment/shared-responsibility-model) | Acceso a datos y límites de la revisión del proveedor |
| [Vercel: entornos de funciones](https://vercel.com/docs/functions/runtimes) | Selección del despliegue de Node.js |
| [CGE: guía G/CI-013](https://www.contraloria.gob.bo/wp-content/uploads/2022/06/20121217_346.pdf) | Referencia de archivo permanente, con ámbito público diferenciado |

## 13. Decisión que habilita la siguiente versión

| Opción a confirmar | Efecto sobre la siguiente etapa |
|---|---|
| **A · Solo KetanoMarket** | Expediente completo sobre un sistema Laravel, con los seis roles y mayor profundidad |
| **B · Solo VíaPass Lab** | Expediente completo sobre Node.js/Supabase; la revisión de Nginx propio solo se incluye si se instala un entorno adicional pertinente |
| **C · KetanoMarket principal y VíaPass Lab acotado** | Alternativa recomendada para conservar ambos lenguajes y tecnologías con alcance controlado |

Después de confirmar se emitirán los documentos individuales del permanente y la planificación, se actualizarán los documentos base y se organizará el cartapacio. El legajo corriente se completará durante la ejecución con resultados efectivamente obtenidos.
