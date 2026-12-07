# NIST.SP.800-218.spa

> Fuente: `NIST.SP.800-218.spa.pdf` · 39 páginas · texto extraído del PDF original sin alterar su contenido.

<!-- página 1 -->

Publicación especial del NIST 800-218 spa

Marco de Desarrollo Seguro de Software

(SSDF) Versión 1.1:

Recomendaciones para mitigar el riesgo de vulnerabilidades del software

Murugiah Souppaya

Karen Scarfone

Donna Dodson

Esta publicación se puede obtener de forma gratuita en

https://doi.org/10.6028/NIST.SP.800-218.spa

<!-- página 2 -->

Publicación especial del NIST 800-218 spa

Marco de Desarrollo Seguro de Software

(SSDF) Versión 1.1:

Recomendaciones para mitigar el riesgo de vulnerabilidades del software

Murugiah Souppaya División de Seguridad Informática Laboratorio de Tecnologías de la Información

Karen Scarfone Ciberseguridad Scarfone

Clifton, VA

Donna Dodson*

* Antigua empleada del NIST; todo el trabajo para esta publicación se realizó mientras trabajaba en el

NIST.

Esta publicación se puede obtener de forma gratuita en

https://doi.org/10.6028/NIST.SP.800-218.spa

Febrero 2022

Departamento de Comercio de EE. UU.

Gina M. Raimondo, Secretaria

Instituto Nacional de Normas y Tecnología James K. Olthoff, Desempeño de las funciones y obligaciones no exclusivas del Subsecretario de Comercio

de Normas y Tecnología y director del Instituto Nacional de Normas y Tecnología

<!-- página 3 -->

Autoridad

Esta publicación ha sido elaborada por el NIST de conformidad con sus responsabilidades legales en virtud de la Ley Federal de Modernización de la Seguridad de la Información (FISMA) de 2014, 44 U.S.C. § 3551 y siguientes, Ley Pública (P. L.) 113-283. El NIST es responsable de desarrollar normas y directrices de seguridad de la información, incluidos los requisitos mínimos para los sistemas de información federales, pero dichas normas y directrices no se aplicarán a los sistemas de seguridad nacional sin la aprobación expresa de los funcionarios federales competentes que ejerzan la autoridad política sobre dichos sistemas. Esta directriz es coherente con los requisitos de la Circular A-130 de la Oficina de Gestión y Presupuesto (OMB).

Nada de lo contenido en esta publicación se debe interpretar como contradictorio con las normas y directrices que el secretario de Comercio ha hecho obligatorias y vinculantes para los organismos federales en virtud de la autoridad legal. Estas directrices tampoco se deben interpretar en el sentido de que alteran o sustituyen las competencias del secretario de Comercio, del director de la OMB o cualquier otro funcionario federal. Esta publicación puede ser utilizada por organizaciones no gubernamentales de forma voluntaria y no está sujeta a derechos de autor en Estados Unidos. No obstante, el NIST agradecería la atribución.

Publicación especial del Instituto Nacional de Normalización y Tecnología 800-218 spa

Nacional Pub Especial del Inst. Nac, de Norm. 800-218 spa, 36 páginas (Febrero 2022)

CODEN: NSPUE2

Esta publicación está disponible de forma gratuita en:

https://doi.org/10.6028/NIST.SP.800-218.spa

Ciertas entidades comerciales, equipos o materiales pueden ser identificados en este documento con el fin de describir adecuadamente un procedimiento o concepto experimental. Dicha identificación no pretende implicar una recomendación o aprobación por parte del NIST, ni que las entidades, materiales o equipos sean necesariamente los mejores disponibles para cada propósito.

Puede haber referencias en esta publicación a otras publicaciones actualmente en desarrollo por el NIST de acuerdo con sus responsabilidades estatutarias asignadas. La información contenida en esta publicación, incluidos conceptos y metodologías, puede ser utilizada por los organismos federales incluso antes de que se completen dichas publicaciones complementarias. Así pues, hasta que se complete cada publicación, los requisitos, directrices y procedimientos actuales, cuando existan, seguirán siendo operativos. A efectos de planificación y transición, las agencias federales pueden seguir de cerca el desarrollo de estas nuevas publicaciones del NIST.

Se anima a las organizaciones a revisar todos los borradores de publicaciones durante los periodos de comentario público y a proporcionar sus comentarios al NIST. Muchas publicaciones sobre ciberseguridad del NIST, aparte de las mencionadas anteriormente, están disponibles en https://csrc.nist.gov/publications.

Envíe sus comentarios sobre esta publicación a ssdf@nist.gov

Instituto Nacional de Normas y Tecnología Atn: División de Seguridad Informática, Laboratorio de Tecnología de la Información 100 Bureau Drive

(Mail Stop 8930) Gaithersburg, MD 20899-8930

Todos los comentarios están sujetos a la Ley de Libertad de Información (FOIA).

Traducido para NIST por Taika Translations LLC bajo contrato {133ND23PNB770271}. Traducción oficial

del Gobierno de EE. UU. Todos los derechos reservados, Secretaría de Comercio de EE. UU.

Translated for NIST by TaikaTranslations LLC under contract {133ND23PNB770271}. Official U.S.

Government Translation. All rights reserved, US Secretary of Commerce.

<!-- página 4 -->

Informes sobre tecnología de sistemas informáticos

El Laboratorio de Tecnología de la Información (ITL) del Instituto Nacional de Normalización y Tecnología (NIST) promueve la economía y el bienestar público de Estados Unidos proporcionando liderazgo técnico para la infraestructura de medición y normalización del país. El ITL desarrolla pruebas, métodos de prueba, datos de referencia, pruebas de concepto y análisis técnicos para avanzar en el desarrollo y el uso productivo de la tecnología de la información. Las responsabilidades del ITL incluyen el desarrollo de normas y directrices de gestión, administrativas, técnicas y físicas para la seguridad rentable y la privacidad de la información no relacionada con la seguridad nacional en los sistemas de información federales. La serie de publicaciones especiales 800 informa sobre las investigaciones, directrices y actividades de divulgación del DIT en materia de seguridad de los sistemas de información, así como sobre sus actividades de colaboración con organizaciones industriales, gubernamentales y académicas.

Resumen

Pocos modelos de ciclo de vida de desarrollo de software (SDLC) abordan de forma explícita la seguridad del software en detalle, por lo que las prácticas de desarrollo de software seguro normalmente se deben añadir a cada modelo SDLC para garantizar que el software que se está desarrollando está bien protegido. Este documento recomienda el Marco de Desarrollo Seguro de Software (SSDF) - un conjunto básico de prácticas de desarrollo seguro de software de alto nivel que se pueden integrar en cada implementación SDLC. El seguimiento de estas prácticas debería ayudar a los productores de software a reducir el número de vulnerabilidades en el software publicado, reducir el impacto potencial de la explotación de vulnerabilidades no detectadas o no abordadas, y abordar las causas profundas de las vulnerabilidades para evitar que se repitan en el futuro. Dado que el marco proporciona un vocabulario común para el desarrollo de software seguro, los compradores de software también pueden utilizarlo para fomentar la comunicación con los proveedores en los procesos de adquisición y otras actividades de gestión.

Palabras clave

Desarrollo seguro de software; Marco de Desarrollo Seguro de Software (SSDF); Prácticas de desarrollo seguro de software; Adquisición de software; Desarrollo de software; Ciclo de Vida del Desarrollo de Software (SDLC); Seguridad del software.

Información sobre marcas

Todas las marcas registradas o comerciales pertenecen a sus respectivas organizaciones.

<!-- página 5 -->

Agradecimientos

Los autores agradecen a todas las organizaciones y personas que han contribuido a esta actualización del SSDF. En respuesta a la Sección 4 de la Orden Ejecutiva (EO) 14028 sobre "Mejora de la Ciberseguridad de la Nación", el NIST celebró un taller en junio de 2021 y recibió más de 150 documentos expositivos, muchos de los cuales sugerían prácticas de desarrollo de software seguro, tareas, ejemplos de implementaciones y referencias para su consideración en esta actualización del SSDF. Los autores agradecen todas esas sugerencias, así como las aportes de quienes intervinieron o asistieron al taller y compartieron sus ideas durante o después del mismo.

Además, los autores agradecen los comentarios públicos enviados por docenas de organizaciones y personas y desean agradecer la información especialmente útil de Amazon Web Services, Apiiro, Blackberry, BSA | The Software Alliance, la Enterprise Cloud Coalition, la General Services Administration (GSA), Google, IBM, Medical Imaging & Technology Alliance (MITA), Microsoft, Oracle, el Software Assurance Forum for Excellence in Code (SAFECode), Synopsys, la Marina de los Estados Unidos, Xoomworks y Robert Grupe. Representantes de Siemens Energy y Synopsys contribuyeron con mapas a nuevas referencias.

Los autores agradecen a todos sus colegas del NIST su apoyo durante la actualización del SSDF, especialmente a Curt Barker, Paul Black, Jon Boyens, Jim Foti, Barbara Guttman, Mat Heyman, Nicole Keller, Matt Scholl, Adam Sedgewick, Kevin Stine e Isabel Van Wyk.

Los autores también desean agradecer a todas las personas y organizaciones que aportaron comentarios sobre los borradores de la versión original del SSDF, incluidas las Oficinas Administrativas de los Tribunales de EE. UU., The Aerospace Corporation, BSA Courts, The Aerospace Corporation, BSA | The Software Alliance, Capitis Solutions, the Consortium for Information & Software Quality (CISQ), HackerOne, Honeycomb Secure Systems, iNovex, Ishpi Information Technologies, the Information Security and Privacy Advisory Board (ISPAB), Juniper Networks, Microsoft, MITA, Naval Sea Systems Command (NAVSEA), NIST, Northrop Grumman, la Oficina del Subsecretario de Defensa para Investigación e Ingeniería, Red Hat, SAFECode y el Software Engineering Institute (SEI).

Audiencia

Este documento tiene dos destinatarios principales. El primero son los productores de software (por ejemplo, vendedores de productos comerciales listos para usar [COTS], desarrolladores de software gubernamental listo para usar [GOTS], desarrolladores de software a medida, equipos de desarrollo internos) independientemente de su tamaño, sector o nivel de madurez. El segundo son los compradores de software, tanto agencias federales como otras organizaciones. No se espera que los lectores de este documento sean expertos en el desarrollo de software seguro para entenderlo, pero sí que lo sean para aplicar las prácticas recomendadas.

Es muy probable que esta publicación sea de interés para el personal de las siguientes categorías de personal y áreas de especialización del marco de personal de ciberseguridad de la Iniciativa Nacional para la Educación sobre Ciberseguridad (NICE) [SP800181]:

<!-- página 6 -->

• Aprovisionamiento seguro (SP): Gestión de riesgos (RSK), Desarrollo de software

(DEV), Planificación de requisitos de sistemas (SRP), Pruebas y evaluación (TST), Desarrollo de sistemas (SYS)

• Operar y mantener (OM): Análisis de sistemas (ANA)

• Supervisar y Gobernar (OV): Formación, Educación y Concienciación (TEA); Gestión de

la Ciberseguridad (MGT); Ciberliderazgo Ejecutivo (EXL); Gestión de Programas/Proyectos (PMA) y Adquisición

• Proteger y defender (PR): Respuesta a incidentes (CIR), Evaluación y gestión de

vulnerabilidades (VAM)

• Analizar (AN): Análisis de amenazas (TWA), Análisis de explotación (EXP)

Nota a los lectores

Le animamos a que nos haga llegar sus comentarios sobre el SSDF en cualquier momento, especialmente a medida que lo vaya implementando en su propia organización y en sus esfuerzos de desarrollo de software. Contar con las aportes de diversos productores de software nos será especialmente útil para perfeccionar y revisar el SSDF. La publicación se actualizará periódicamente para reflejar sus aportes y comentarios.

Si pertenece a una organización de desarrollo de normas o a otra organización que haya elaborado un conjunto de prácticas seguras y desea asignar su norma o guía de desarrollo seguro de software al SSDF, escríbanos a ssdf@nist.gov. Nos gustaría presentarle el Programa Nacional de Referencias Informativas en Línea (OLIR ) para que desde allí pueda enviar su cartografía con el fin de aumentar el conjunto de referencias informativas existentes.

<!-- página 7 -->

Aviso de divulgación de patentes

AVISO: el Laboratorio de Tecnología de la Información (ITL) ha solicitado que los titulares de reivindicaciones de patentes cuyo uso pueda ser necesario para el cumplimiento de las orientaciones o requisitos de esta publicación divulguen dichas reivindicaciones de patentes al ITL. Sin embargo, los titulares de patentes no están obligados a responder a las solicitudes de patentes de ITL, y ITL no ha realizado una búsqueda de patentes para identificar qué patentes, si las hubiera, se pueden aplicar a esta publicación.

En la fecha de publicación y tras la(s) petición(es) de identificación de reivindicaciones de patentes cuyo uso pueda ser necesario para el cumplimiento de las orientaciones o requisitos de esta publicación, el DIT no ha identificado ninguna reivindicación de patente de este tipo.

ITL no garantiza ni da a entender que no se requieran licencias para evitar la infracción de patentes en el uso de esta publicación.

<!-- página 8 -->

Resumen ejecutivo

Este documento describe un conjunto de prácticas fundamentales y sólidas para el desarrollo seguro de software denominado Marco de Desarrollo Seguro de Software (SSDF). Las organizaciones deben integrar el SSDF en todas sus prácticas de desarrollo de software existentes, expresar sus requisitos de desarrollo de software seguro a terceros proveedores utilizando las convenciones del SSDF y adquirir software que cumpla las prácticas descritas en el SSDF. El uso del SSDF ayuda a las organizaciones a cumplir las siguientes recomendaciones para el desarrollo seguro de software:

• Las organizaciones se deben asegurar de que su personal, sus procesos y su tecnología están preparados para llevar a cabo un desarrollo de software seguro.

• Las organizaciones deben proteger todos los componentes de su software contra la manipulación y el acceso no autorizado.

• Las organizaciones deben producir software bien protegido con un mínimo de vulnerabilidades de seguridad en sus versiones.

• Las organizaciones deben identificar las vulnerabilidades residuales en sus versiones de software y responder adecuadamente para solucionarlas y evitar que se produzcan otras similares en el futuro.

El SSDF no establece cómo aplicar cada práctica. La atención se centra en los resultados de las prácticas y no tanto en las herramientas, técnicas y mecanismos para llevarlas a cabo. Esto significa que el SSDF puede ser utilizado por organizaciones de cualquier sector o comunidad, independientemente de su tamaño o sofisticación en materia de ciberseguridad. También se puede utilizar para cualquier tipo de desarrollo de software, independientemente de la tecnología, la plataforma, el lenguaje de programación o el entorno operativo.

El SSDF define solo un subconjunto de alto nivel de lo que las organizaciones pueden necesitar hacer, por lo que las organizaciones deben consultar las referencias y otros recursos para obtener información adicional sobre la aplicación de las prácticas. No todas las prácticas son aplicables a todos los casos de uso; las organizaciones deben adoptar un enfoque en base al riesgo para determinar qué prácticas son relevantes, apropiadas y eficaces para mitigar las amenazas a sus prácticas de desarrollo de software.

Las organizaciones pueden comunicar cómo están abordando las cláusulas de la Sección 4 de la Orden Ejecutiva (OE) del Presidente sobre "Mejora de la Ciberseguridad de la Nación (14028)" haciendo referencia a las prácticas y tareas SSDF descritas en el Apéndice A.

<!-- página 9 -->

Tabla de Contenidos

Resumen ejecutivo  ·  vi

1 Introducción  ·  1

2 Marco de desarrollo de software seguro  ·  5

Referencias  ·  22 Appendix A: La SSDF y el decret 14028 La SSDF y el decreto 14028  ·  26 Appendix B: Acronimos Acrónimos  ·  27 Appendix C: Registro de cambios Registro de cambios  ·  29

Lista de cuadros

Cuadro 1: Marco Seguro de Desarrollo de Software (SSDF) Versión 1.1  ·  7

Cuadro 2: Prácticas de la SSDF correspondientes a la OE 14028 Subsecciones  ·  26

<!-- página 10 -->

1 Introducción

es una metodología formal o informal para diseñar, crear y mantener software (incluido el código integrado en hardware). Existen muchos modelos de SDLC, como los de cascada, en espiral, ágiles y, en particular, ágiles combinados con prácticas de desarrollo de software y operaciones de TI (DevOps). Pocos modelos de SDLC abordan de forma explícita la seguridad del software en detalle, por lo que las prácticas de desarrollo de software seguro normalmente se deben añadir e integrar en cada modelo de SDLC. Independientemente del modelo de SDLC que se utilice, las prácticas de desarrollo de software seguro se deben integrar en todo el proceso por tres razones: para reducir el número de vulnerabilidades en el software publicado, para reducir el impacto potencial de la explotación de vulnerabilidades no detectadas o no abordadas, y para abordar las causas fundamentales de las vulnerabilidades para evitar que se repitan. Las vulnerabilidades no solo incluyen fallos causados por defectos de codificación, sino también debilidades causadas por ajustes de configuración de seguridad, suposiciones de confianza incorrectas y análisis de riesgos obsoletos. [IR7864]

Un ciclo de vida de desarrollo de software (SDLC)1

La mayoría de los aspectos de la seguridad se pueden abordar varias veces dentro de un SDLC, pero en general, cuanto antes se aborde la seguridad en el SDLC, menor será el esfuerzo y el costo necesarios para lograr el mismo nivel de seguridad. Este principio, conocido como desplazamiento a la izquierda, es de vital importancia independientemente del modelo de SDLC. El desplazamiento a la izquierda minimiza cualquier deuda técnica que requiera remediar los primeros fallos de seguridad al final del desarrollo o después de que el software esté en producción. El cambio a la izquierda también puede dar lugar a un software más seguro y resistente.

Existen muchos documentos sobre prácticas seguras de desarrollo de software, incluidos los que se enumeran en la sección de Referencias. Este documento no introduce nuevas prácticas ni define nueva terminología. En su lugar, describe un conjunto de prácticas de alto nivel basadas en normas establecidas, orientaciones y documentos de prácticas de desarrollo de software seguro. Estas prácticas, denominadas colectivamente Marco para el Desarrollo Seguro de Software (SSDF, por sus siglas en inglés), pretenden ayudar a los destinatarios a alcanzar objetivos de desarrollo seguro de software. Muchas de las prácticas afectan directamente al propio software, mientras que otras lo hacen indirectamente (por ejemplo, la seguridad del entorno de desarrollo).

El trabajo futuro puede ampliar esta publicación y cubrir potencialmente temas tales como la forma en que se puede aplicar y variar el SSDF para metodologías de desarrollo de software particulares y prácticas asociadas como DevOps, cómo una organización puede hacer la transición de sus prácticas actuales de desarrollo de software para incorporar también las prácticas SSDF, y cómo el SSDF se podría aplicar en el contexto del software de código abierto. Es probable que en el futuro los trabajos adopten la forma de casos de uso para que los conocimientos sean más fácilmente aplicables a tipos específicos de entornos de desarrollo, y

1 Tenga en cuenta que SDLC también se utiliza ampliamente para "ciclo de vida de desarrollo de sistemas" Todo uso de "SDLC" en este documento se refiere a software, no a sistemas.

<!-- página 11 -->

que incluyan la colaboración con la comunidad de código abierto y otros grupos y organizaciones.

Este documento identifica las prácticas de desarrollo de software seguro, pero no establece cómo aplicarlas. La atención se centra en los resultados de las prácticas que se deben aplicar, más que en las herramientas, técnicas y mecanismos utilizados para ello. Entre las ventajas de especificar las prácticas a un alto nivel figuran las siguientes:

• Puede ser utilizado por organizaciones de cualquier sector o comunidad, independientemente de su tamaño o sofisticación en materia de ciberseguridad

• Se puede aplicar al software desarrollado para apoyar la tecnología de la información (TI), los sistemas de control industrial (ICS), los sistemas ciberfísicos (CPS) o la Internet de los objetos (IoT)

• Se puede integrar en cualquier flujo de trabajo de desarrollo de software y cadena de herramientas automatizadas existentes; no debería afectar negativamente a las organizaciones que ya cuentan con sólidas prácticas de desarrollo de software seguro

• Hace que las prácticas sean ampliamente aplicables, no específicas de determinadas tecnologías, plataformas, lenguajes de programación, modelos de SDLC, entornos de desarrollo, entornos operativos, herramientas, etc.

• Puede ayudar a una organización a documentar sus prácticas actuales de desarrollo seguro de software y a definir sus prácticas futuras como parte de su proceso de mejora continua

• Puede ayudar a una organización que actualmente utiliza un modelo de desarrollo de software clásico a realizar la transición de sus prácticas de desarrollo de software seguro para su uso con un modelo de desarrollo de software moderno (por ejemplo, ágil, DevOps)

• Puede ayudar a las organizaciones que adquieren y utilizan software a comprender las prácticas de desarrollo seguro de software empleadas por sus proveedores

Este documento proporciona un lenguaje común para describir las prácticas fundamentales de desarrollo seguro de software. Este enfoque es similar al adoptado por el Marco para mejorar la ciberseguridad de las infraestructuras críticas, también conocido como Marco de Ciberseguridad del NIST [NISTCSF].2

No es necesario tener experiencia en el desarrollo de software seguro para entender las prácticas. El lenguaje común ayuda a facilitar las comunicaciones sobre prácticas de software seguras entre las partes interesadas internas y externas de la organización, como:

• Propietarios de empresas, desarrolladores de software, directores y jefes de proyecto, profesionales de la ciberseguridad e ingenieros de operaciones y plataformas de una

2 Las prácticas SSDF pueden ayudar a apoyar las Funciones, Categorías y Subcategorías del Marco de Ciberseguridad del NIST, pero las prácticas SSDF no se corresponden con ellas y suelen están bajo la responsabilidad de diferentes partes. Los desarrolladores pueden adoptar prácticas SSDF, y los resultados de su trabajo podrían ayudar a las organizaciones con su seguridad operativa en apoyo del Marco de Ciberseguridad.

<!-- página 12 -->

organización que se necesitan comunicar claramente entre sí sobre el desarrollo seguro de software

• Adquirentes de software, incluidas agencias federales y otras organizaciones, que deseen

definir las características requeridas o deseadas para el software en sus procesos de adquisición con el fin de disponer de software de mayor calidad (en particular, con menos vulnerabilidades de seguridad significativas)3

• Productores de software (por ejemplo, vendedores de productos COTS, desarrolladores

de software GOTS, desarrolladores de software que trabajan dentro o en nombre de organizaciones de adquisición de software) que desean integrar prácticas de desarrollo de software seguro en sus SDLC, expresar sus prácticas de software seguro a sus clientes o definir requisitos para sus proveedores

Las prácticas de este documento no se basan en el supuesto de que todas las organizaciones tengan los mismos objetivos y prioridades de seguridad. Más bien, las recomendaciones reflejan que cada productor de software puede tener supuestos de seguridad únicos, y cada adquirente de software puede tener necesidades y requisitos de seguridad únicos. Aunque el objetivo es que cada productor de software siga todas las prácticas aplicables, se espera que el grado de implantación de cada práctica y la formalidad de la implantación varíen en función de los supuestos de seguridad del productor. Las prácticas ofrecen flexibilidad a los responsables de su aplicación, pero también son claras para evitar que queden demasiado abiertas a la interpretación.

Aunque la mayoría de estas prácticas son relevantes para cualquier iniciativa de desarrollo de software, algunas no lo son. Por ejemplo, si el desarrollo de un determinado programa informático no implica el uso de un compilador, no sería necesario seguir una práctica sobre la configuración del compilador para mejorar la seguridad de los ejecutables. Algunas prácticas son fundamentales, mientras que otras son más avanzadas y dependen de la existencia de ciertas prácticas fundamentales. Además, no todas las prácticas tienen la misma importancia en todos los casos.

Factores como el riesgo, el costo, la viabilidad y la aplicabilidad se deben tener en cuenta a la hora de decidir qué prácticas utilizar y cuánto tiempo y recursos dedicar a cada una de ellas.4

La automatización también es un factor importante que hay que tener en cuenta, sobre todo para aplicar prácticas a gran escala. Las prácticas, tareas y ejemplos de aplicación representan un punto de partida a tener en cuenta; están pensadas para ser modificadas y personalizadas, y no están priorizadas. Cualquier frecuencia establecida para la realización de prácticas es teórica. La intención del SSDF no es crear una lista de comprobación a seguir, sino proporcionar una base

3 El trabajo futuro puede proporcionar más orientación práctica a los compradores de software sobre cómo pueden aprovechar el SSDF en casos de uso específicos.

4 Las organizaciones que busquen orientación sobre cómo empezar con el desarrollo de software seguro pueden consultar muchas referencias disponibles públicamente, como "SDL That Won't Break the Bank" de Steve Lipner de SAFECode (https://i.blackhat.com/us-18/Thu-August-9/us-18-Lipner-SDL-For-The-Rest-Of-Us.pdf), "Application Software Security and the CIS Controls: A Reference Paper" de Steve Lipner y Stacy Simpson de SAFECode (https://safecode.org/resource-publications/cis-controls/), y "Simplified Implementation of the Microsoft SDL" de Microsoft (https://www.microsoft.com/en-us/download/details.aspx?id=12379).

<!-- página 13 -->

para planificar e implementar un enfoque basado en el riesgo para adoptar prácticas seguras de desarrollo de software.

La responsabilidad de implementar las prácticas se puede distribuir entre diferentes organizaciones en función de la entrega del software y los servicios (por ejemplo, infraestructura como servicio, software como servicio, plataforma como servicio, contenedor como servicio, sin servidor). En estas situaciones, es probable que se siga un modelo de responsabilidad compartida en el que participen los proveedores de plataformas/servicios y la organización arrendataria que consume dichas plataformas/servicios. La organización arrendataria debe establecer un acuerdo con los proveedores en el que se especifique qué parte es responsable de cada práctica y tarea y cómo certificará cada proveedor su conformidad con el acuerdo.

<!-- página 14 -->

2 Marco de desarrollo de software seguro

Este documento define la versión 1.1 del Marco Seguro de Desarrollo de Software (SSDF) con prácticas recomendadas fundamentales, sólidas y seguras basadas en documentos establecidos de prácticas seguras de desarrollo de software. Las prácticas se organizan en cuatro grupos:

1. Preparar la Organización (PO): las organizaciones se deben asegurar de que su

personal, sus procesos y su tecnología están preparados para llevar a cabo un desarrollo de software seguro a nivel organizativo. Muchas organizaciones encontrarán que algunas prácticas de PO también son aplicables a subconjuntos de su desarrollo de software, como grupos de desarrollo o proyectos individuales.

2. Proteger el software (PS): las organizaciones deben proteger todos los componentes de

su software contra la manipulación y el acceso no autorizado.

3. Producir software bien protegido (PW): las organizaciones deben producir software

bien protegido con un mínimo de vulnerabilidades de seguridad en sus versiones.

4. Responder a las vulnerabilidades (RV): las organizaciones deben identificar las

vulnerabilidades residuales en sus versiones de software y responder adecuadamente para solucionarlas y evitar que se produzcan otras similares en el futuro.

Cada definición de práctica incluye los siguientes elementos:

• Práctica: el nombre de la práctica y un identificador único, seguido de una breve explicación de qué es la práctica y por qué es beneficiosa

• Tareas: una o varias acciones que pueden ser necesarias para realizar una práctica

• Ejemplos de aplicación teórica: uno o varios ejemplos teóricos de tipos de herramientas, procesos u otros métodos que se podrían utilizar para ayudar a ejecutar una tarea. No se requiere ningún ejemplo o combinación de ejemplos, y los ejemplos indicados no son las únicas opciones viables. Algunos ejemplos pueden no ser aplicables a determinadas organizaciones y situaciones.

• Referencias: punteros a uno o varios documentos de prácticas de desarrollo seguro establecidas y sus correspondencias con una tarea concreta. No todas las referencias se aplicarán a todos los casos de desarrollo de software.

Table 1 define las prácticas. Son solo un subconjunto de lo que una organización puede necesitar hacer. La información de la tabla está limitada por el espacio; en las referencias se puede encontrar mucha más información sobre cada práctica. Tenga en cuenta que el orden de las prácticas, tareas y ejemplos de aplicación teórica en la tabla no pretende implicar la secuencia de aplicación o la importancia relativa de cualquier práctica, tarea o ejemplo.

La tabla utiliza términos como "datos sensibles", "persona cualificada" y "bien protegido", que no se definen en esta publicación. Las organizaciones que adopten el SSDF deberán definir estos términos en el contexto de sus propios entornos y casos de uso. Lo mismo ocurre con los nombres de los entornos, como "desarrollo", "compilación", "puesta en escena", "integración", "prueba", "producción" y "distribución", que varían mucho entre organizaciones y proyectos. Es

<!-- página 15 -->

necesario enumerar sus entornos para asegurarlos adecuadamente, y especialmente para prevenir el movimiento lateral de los atacantes de un entorno a otro.

<!-- página 16 -->

Cuadro 1: Marco Seguro de Desarrollo de Software (SSDF) Versión 1.1

Prácticas Tareas Ejemplos de aplicación teórica Referencias

Preparar la Organización (PO)

PO.1.1: identificar y documentar todos los requisitos de seguridad para las infraestructuras y procesos de desarrollo de software de la organización, y mantener los requisitos a lo largo del tiempo.

BSAFSS: SM.3, DE.1, IA.1, IA.2 BSIMM: CP1.1, CP1.3, SR1.1, SR2.2, SE1.2, SE2.6 EO14028: 4e(ix) IEC62443: SM-7, SM-9 NISTCSF: ID.GV-3 OWASPASVS: 1.1.1 OWASPMASVS: 1.10 OWASPSAMM: PC1-A, PC1-B, PC2-A PCISSLC: 2.1, 2.2 SCFPSSD: planificación de la implantación y el despliegue de prácticas de desarrollo seguras SP80053: SA-1, SA-8, SA-15, SR-3 SP800160: 3.1.2, 3.2.1, 3.2.2, 3.3.1, 3.4.2, 3.4.3 SP800161: SA-1, SA-8, SA-15, SR-3 SP800181: T0414; K0003, K0039, K0044, K0157, K0168, K0177, K0211, K0260, K0261, K0262, K0524; S0010, S0357, S0368; A0033, A0123, A0151 PO.1.2: identificar y documentar todos los requisitos de seguridad del software desarrollado por la organización para cumplirlos y mantenerlos a lo largo del tiempo.

Ejemplo 1: definir políticas para asegurar las infraestructuras de desarrollo de software y sus componentes, incluidos los puntos finales de desarrollo, a lo largo del SDLC y mantener esa seguridad. Ejemplo 2: definir políticas para asegurar los procesos de desarrollo de software a lo largo del SDLC y mantener esa seguridad, incluidos los componentes de software de código abierto y otros componentes de software de terceros utilizados por el software que se está desarrollando. Ejemplo 3: revisar y actualizar los requisitos de seguridad al menos una vez al año, o antes si hay nuevos requisitos de fuentes internas o externas, o se ha producido un incidente de seguridad importante que afecte a la infraestructura de desarrollo de software. Ejemplo 4: informar a las personas afectadas de los cambios inminentes en los requisitos.

Definir los requisitos de seguridad para el desarrollo de software (PO.1): garantizar que los requisitos de seguridad para el desarrollo de software se conocen en todo momento, de modo que se puedan tener en cuenta a lo largo del SDLC y se pueda minimizar la duplicación de esfuerzos, ya que la información sobre los requisitos se puede recopilar una vez y compartirse. Esto incluye los requisitos de fuentes internas (por ejemplo, las políticas de la organización, los objetivos empresariales y la estrategia de gestión de riesgos) y externas (por ejemplo, las leyes y normativas aplicables).

Ejemplo 1: definir políticas que especifiquen los requisitos de arquitectura y diseño de software basados en el riesgo, como hacer que el código sea modular para facilitar la reutilización y las actualizaciones del código; aislar los componentes de seguridad de otros componentes durante la ejecución; evitar comandos y configuraciones no documentados; y proporcionar características que ayuden a los adquirentes de software con el despliegue, el funcionamiento y el mantenimiento seguros del software. Ejemplo 2: definir políticas que especifiquen los requisitos de seguridad para el software de la organización, y verificar el cumplimiento en puntos clave del SDLC (por ejemplo, clases de defectos de software verificados por puertas, respuestas a vulnerabilidades descubiertas en software liberado). Ejemplo 3: analizar el riesgo de las pilas tecnológicas aplicables (por ejemplo, lenguajes, entornos, modelos de despliegue) y recomendar o exigir el uso de pilas que reduzcan el riesgo en comparación con otras. Ejemplo 4: definir políticas que especifiquen qué se debe archivar para cada versión de software (por ejemplo, código, archivos de paquetes, bibliotecas de terceros, documentación, inventario de datos) y cuánto tiempo se debe conservar en función del modelo SDLC, el fin de la vida útil del software y otros factores. Ejemplo 5: asegurarse de que las políticas cubren todo el ciclo de vida del software, incluida la notificación a los usuarios del final inminente del soporte del software y la fecha del fin de la vida útil del software. Ejemplo 6: revisar todos los requisitos de seguridad al menos una vez al año, o antes si hay nuevos requisitos de fuentes internas o externas, se descubre una vulnerabilidad importante en el software publicado o se ha producido un incidente de seguridad significativo que afecte al software desarrollado por la organización. Ejemplo 7: establecer y seguir procesos para gestionar las solicitudes de excepción de requisitos, incluidas revisiones periódicas de todas las excepciones aprobadas.

BSAFSS: SC.1-1, SC.2, PD.1-1, PD.1-2, PD.1-3, PD.2-2, SI, PA, CS, AA, LO, EE BSIMM: SM1.1, SM1.4, SM2.2, CP1.1, CP1.2, CP1.3, CP2.1, CP2.3, AM1.2, SFD1.1, SFD2.1, SFD3.2, SR1.1, SR1.3, SR2.2, SR3.3, SR3.4 EO14028: 4e(ix) IEC62443: SR-3, SR-4, SR-5, SD-4 ISO27034: 7.3.2 MSSDL: 2, 5 NISTCSF: ID.GV-3 OWASPMASVS: 1.12 OWASPSAMM: PC1-A, PC1-B, PC2-A, PC3-A, SR1-A, SR1-B, SR2-B, SA1-B, IR1-A PCISSLC: 2.1, 2.2, 2.3, 3.3 SCFPSSD: establecer normas y convenciones de codificación SP80053: SA-8, SA-8(3), SA-15, SR-3 SP800160: 3.1.2, 3.2.1, 3.3.1 SP800161: SA-8, SA-15, SR-3 SP800181: T0414; K0003, K0039, K0044, K0157, K0168, K0177, K0211, K0260, K0261, K0262, K0524; S0010, S0357, S0368; A0033, A0123, A0151

PO.1.3: comunicar los requisitos a todos los terceros que vayan a proporcionar componentes de software comercial a la organización para su reutilización por el software propio de la organización. [Anteriormente PW.3.1]

Ejemplo 1: definir un conjunto básico de requisitos de seguridad para los componentes de software e incluirlo en los documentos de adquisición, contratos de software y otros acuerdos con terceros. Ejemplo 2: definir criterios relacionados con la seguridad para seleccionar el software; los criterios pueden incluir el programa de divulgación de vulnerabilidades del tercero y las capacidades de respuesta a incidentes de

BSAFSS: SM.1, SM.2, SM.2-1, SM.2-4 BSIMM: CP2.4, CP3.2, SR2.5, SR3.2 EO14028: 4e(vi), 4e(ix) IDASOAR: 19, 21 IEC62443: SM-9, SM-10

<!-- página 17 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias seguridad del producto o la adhesión del tercero a las prácticas definidas por la organización. Ejemplo 3: exigir a terceros que certifiquen que su software cumple los requisitos de seguridad de la organización. Ejemplo 4: exigir a terceros que proporcionen datos de procedencia5

MSSDL: 7 NISTCSF: ID.SC-3 OWASPSAMM: SR3-A SCAGILE: tareas que requieren la ayuda de expertos en seguridad 8 SCFPSSD: gestionar el riesgo de seguridad inherente al uso de componentes de terceros SCSIC: controles de integridad de los proveedores SP80053: SA-4, SA-9, SA-10, SA-10(1), SA-15, SR-3, SR-4, SR-5 SP800160: 3.1.1, 3.1.2 SP800161: SA-4, SA-9, SA-9(1), SA-9(3), SA-10, SA-10(1), SA-15, SR-3, SR-4, SR-5 SP800181: T0203, T0415; K0039; S0374; A0056, A0161

y mecanismos de verificación de integridad para todos los componentes de su software. Ejemplo 5: establecer y seguir procesos para abordar el riesgo cuando existan requisitos de seguridad que no cumplan los componentes de software de terceros que se vayan a adquirir; esto debe incluir revisiones periódicas de todas las excepciones aprobadas a los requisitos.

PO.2.1: crear nuevas funciones y modificar las responsabilidades de las funciones existentes según sea necesario para abarcar todas las partes del SDLC. Revisar y mantener periódicamente las funciones y responsabilidades definidas, actualizándolas en caso necesario.

Ejemplo 1: definir las funciones y responsabilidades relacionadas con el SDLC para todos los miembros del equipo de desarrollo de software. Ejemplo 2: integrar las funciones de seguridad en el equipo de desarrollo de software. Ejemplo 3: definir las funciones y responsabilidades del personal de ciberseguridad, los campeones de seguridad, los gerentes y jefes de proyecto, la alta dirección, los desarrolladores de software, los probadores de software, los jefes y el personal de aseguramiento de software, los propietarios de productos, los ingenieros de operaciones y plataformas, y otros implicados en el SDLC. Ejemplo 4: realizar una revisión anual de todas las funciones y responsabilidades. Ejemplo 5: educar a las personas afectadas sobre los cambios inminentes de funciones y responsabilidades, y confirmar que las personas comprenden los cambios y aceptan seguirlos. Ejemplo 6: implementar y utilizar herramientas y procesos para promover la comunicación y el compromiso entre las personas con funciones y responsabilidades relacionadas con el SDLC, como la creación de canales de mensajería para los debates en equipo. Ejemplo 7: designar a un grupo de personas o a un equipo como propietario del código de cada proyecto.

BSAFSS: PD.2-1, PD.2-2 BSIMM: SM1.1, SM2.3, SM2.7, CR1.7 EO14028: 4e(ix) IEC62443: SM-2, SM-13 NISTCSF: ID.AM-6, ID.GV-2 PCISSLC: 1.2 SCSIC: controles de integridad del desarrollo de software del proveedor SP80053: SA-3 SP800160: 3.2.1, 3.2.4, 3.3.1 SP800161: SA-3 SP800181: K0233

Aplicar funciones y responsabilidades (PO.2): asegurarse de que todas las personas dentro y fuera de la organización involucradas en el SDLC estén preparadas para desempeñar sus funciones y responsabilidades relacionadas con el SDLC a lo largo del SDLC.

PO.2.2: impartir formación basada en funciones a todo el personal con responsabilidades que contribuyan al desarrollo seguro. Revisar periódicamente la competencia del personal y la formación basada en funciones, y actualizar la formación según sea necesario.

Ejemplo 1: documentar los resultados deseados de la formación para cada función. Ejemplo 2: definir el tipo de formación o plan de estudios necesario para lograr el resultado deseado para cada función. Ejemplo 3: crear un plan de formación para cada función. Ejemplo 4: adquirir o crear formación para cada función; es posible que la formación adquirida se deba personalizar para la organización. Ejemplo 5: medir los resultados para identificar las áreas en las que puede ser beneficioso modificar la formación.

BSAFSS: PD.2-2 BSIMM: T1.1, T1.7, T1.8, T2.5, T2.8, T2.9, T3.1, T3.2, T3.4 EO14028: 4e(ix) IEC62443: SM-4 MSSDL: 1 NISTCSF: PR.AT OWASPSAMM: EG1-A, EG2-A PCISSLC: 1.3 SCAGILE: tareas de seguridad operativa 14, 15; tareas que requieren la ayuda de expertos en seguridad 1 SCFPSSD: planificación de la implantación y el despliegue de prácticas de desarrollo seguras SCSIC: controles de integridad del desarrollo de software del proveedor SP80053: SA-8 SP800160: 3.2.4, 3.2.6 SP800161: SA-8 SP800181: OV-TEA-001, OV-TEA-002; T0030, T0073, T0320; K0204, K0208, K0220, K0226, K0243, K0245, K0252; S0100, S0101; A0004, A0057

5 La procedencia es "la cronología del origen, desarrollo, propiedad, ubicación y cambios de un sistema o componente de un sistema y los datos asociados". También puede incluir el personal y los procesos utilizados para interactuar o realizar modificaciones en el sistema, componente o datos asociados" [SP80053].

<!-- página 18 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias

PO.2.3: obtener el compromiso de la alta dirección o del responsable de autorizar el desarrollo seguro, y transmitir ese compromiso a todos los que tengan funciones y responsabilidades relacionadas con el desarrollo.

Ejemplo 1: designar a un único líder o equipo de liderazgo para que sea responsable de todo el proceso de desarrollo de software seguro, incluida la responsabilidad de lanzar el software a producción y delegar responsabilidades según proceda. Ejemplo 2: aumentar la concienciación de los responsables de autorizaciones sobre los riesgos de desarrollar software sin integrar la seguridad en todo el ciclo de vida del desarrollo y la mitigación de riesgos que proporcionan las prácticas de desarrollo seguro. Ejemplo 3: ayudar a la alta dirección a incorporar el apoyo al desarrollo seguro en sus comunicaciones con el personal con funciones y responsabilidades relacionadas con el desarrollo. Ejemplo 4: educar a todo el personal con funciones y responsabilidades relacionadas con el desarrollo sobre el compromiso de la alta dirección con el desarrollo seguro y la importancia del desarrollo seguro para la organización.

BSIMM: SM1.3, SM2.7, CP2.5 EO14028: 4e(ix) NISTCSF: ID.RM-1, ID.SC-1 OWASPSAMM: SM1.A PCISSLC: 1.1 SP800181: T0001, T0004

PO.3.1: especificar qué herramientas o tipos de herramientas se deben o deberían incluir en cada cadena de herramientas para mitigar los riesgos identificados, así como el modo en que los componentes de la cadena de herramientas se deben integrar entre sí.

Ejemplo 1: definir categorías de cadenas de herramientas y especificar las herramientas o tipos de herramientas obligatorias que se deben utilizar para cada categoría. Ejemplo 2: identificar herramientas de seguridad para integrarlas en la cadena de herramientas del desarrollador. Ejemplo 3: definir qué información se debe transmitir entre herramientas y qué formatos de datos deben utilizarse. Ejemplo 4: evaluar las capacidades de firma de las herramientas para crear registros inmutables que se puedan auditar dentro de la cadena de herramientas. Ejemplo 5: utilizar tecnología automatizada para la gestión y orquestación de la cadena de herramientas.

BSIMM: CR1.4, ST1.4, ST2.5, SE2.7 CNCFSSCP: seguridad de los materiales: verificación; seguridad de los procesos de creación: verificación, automatización, autenticación y acceso seguros; seguridad de los artefactos: verificación; seguridad de las implantaciones: verificación EO14028: 4e(iii), 4e(ix) MSSDL: 8 OWASPSAMM: IR2-B, ST2-B SCAGILE: tareas que requieren la ayuda de expertos en seguridad 9 SCSIC: controles de integridad de la entrega de software del proveedor SP80053: SA-15 SP800161: SA-15 SP800181: K0013, K0178

Implantar cadenas de herramientas de apoyo (PO.3): utilizar la automatización para reducir el esfuerzo humano y mejorar la precisión, reproducibilidad, facilidad de uso y exhaustividad de las prácticas de seguridad en todo el SDLC, así como proporcionar una forma de documentar y demostrar el uso de estas prácticas. Las cadenas de herramientas y las herramientas se pueden utilizar en diferentes niveles de la organización, como en toda la organización o en proyectos específicos, y pueden abordar una parte concreta del SDLC, como una canalización de creación.

PO.3.2: siga las prácticas de seguridad recomendadas para implantar, utilizar y mantener herramientas y cadenas de herramientas.

Ejemplo 1: evaluar, seleccionar y adquirir herramientas, y valorar la seguridad de cada una de ellas. Ejemplo 2: integrar las herramientas con otras y con los procesos y flujos de trabajo de desarrollo de software existentes. Ejemplo 3: utilizar la configuración basada en código para las cadenas de herramientas (por ejemplo, pipelines-as-code, toolchains-as-code). Ejemplo 4: implementar las tecnologías y los procesos necesarios para realizar construcciones reproducibles. Ejemplo 5: actualizar, mejorar o sustituir las herramientas según sea necesario para solucionar sus vulnerabilidades o añadir nuevas funciones. Ejemplo 6: supervisar continuamente las herramientas y los registros de herramientas para detectar posibles problemas operativos y de seguridad, incluidas infracciones de las políticas y comportamientos anómalos. Ejemplo 7: verificar periódicamente la integridad y comprobar la procedencia de cada herramienta para detectar posibles problemas. Ejemplo 8: consulte PW.6 en relación con el compilador, el intérprete y las herramientas de compilación. Ejemplo 9: consulte el PO.5 relativo a la implantación y mantenimiento de entornos seguros.

BSAFSS: DE.2 BSIMM: SR1.1, SR1.3, SR3.4 CNCFSSCP: seguridad de los procesos de creación: verificación, automatización, entornos controlados, autenticación y acceso seguros; seguridad de los artefactos: verificación, automatización, entornos controlados, cifrado; seguridad de las implantaciones: verificación, automatización EO14028: 4e(i)(F), 4e(ii), 4e(iii), 4e(v), 4e(vi), 4e(ix) IEC62443: SM-7 IR8397: 2.2 OWASPASVS: 1.14.3, 1.14.4, 14.1, 14.2 OWASPMASVS: 7.9 OWASPSCVS: 3, 5 SCAGILE: tareas que requieren la ayuda de expertos en seguridad 9 SCFPSSD: utilizar las versiones actuales del compilador y de la cadena de herramientas y las opciones seguras del compilador SCSIC: controles de integridad de la entrega de software del proveedor SP80053: SA-15 SP800161: SA-15 SP800181: K0013, K0178

PO.3.3: configurar herramientas para generar artefactos6

Ejemplo 1: utilizar las herramientas existentes (por ejemplo, seguimiento de flujos de trabajo, seguimiento de problemas, mapeo del flujo de valor) para crear un registro de auditoría de las acciones relacionadas con el desarrollo seguro que se realizan con fines de mejora continua.

BSAFSS: PD.1-5 BSIMM: SM1.4, SM3.4, SR1.3 CNCFSSCP: seguridad de los procesos de creación: verificación, automatización, entornos

de su apoyo a las prácticas de desarrollo de software seguro según lo definido por la organización.

6 Un artefacto es "una pieza de evidencia" [adaptado del IR7692]. Las pruebas son "motivos para creer o no creer; datos en los que basar una prueba o establecer la verdad o la falsedad" [SP800160]. Los artefactos proporcionan registros de prácticas seguras de desarrollo de software.

<!-- página 19 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias Ejemplo 2: determinar con qué frecuencia se debe auditar la información recopilada y aplicar los procesos necesarios. Ejemplo 3: establecer y aplicar políticas de seguridad y conservación de los datos de los artefactos. Ejemplo 4: asignar la responsabilidad de crear cualquier artefacto necesario que las herramientas no puedan generar.

controlados; seguridad de los artefactos: verificación EO14028: 4e(i)(F), 4e(ii), 4e(v), 4e(ix) IEC62443: SM-12, SI-2 MSSDL: 8 OWASPSAMM: PC3-B OWASPSCVS: 3.13, 3.14 PCISSLC: 2.5 SCAGILE: tareas que requieren la ayuda de expertos en seguridad 9 SCSIC: controles de integridad de la entrega de software del proveedor SP80053: SA-15 SP800161: SA-15 SP800181: K0013; T0024

PO.4.1: defina criterios para las comprobaciones de seguridad del software y realice un seguimiento a lo largo del SDLC.

Ejemplo 1: garantizar que los criterios indican adecuadamente la eficacia con la que se gestionan los riesgos de seguridad. Ejemplo 2: definir indicadores clave de rendimiento (KPI), indicadores clave de riesgo (KRI), puntuaciones de gravedad de vulnerabilidades y otras medidas para la seguridad del software. Ejemplo 3: añadir criterios de seguridad del software a las comprobaciones existentes (por ejemplo, la Definición de Hecho en metodologías SDLC ágiles). Ejemplo 4: revisar los artefactos generados como parte del sistema de flujo de trabajo de desarrollo de software para determinar si cumplen los criterios. Ejemplo 5: registrar las aprobaciones, rechazos y solicitudes de excepción de las comprobaciones de seguridad como parte del flujo de trabajo y del sistema de seguimiento. Ejemplo 6: analizar los datos recopilados en el contexto de los éxitos y fracasos en materia de seguridad de cada proyecto de desarrollo, y utilizar los resultados para mejorar el SDLC.

BSAFSS: TV.2-1, TV.5-1 BSIMM: SM1.4, SM2.1, SM2.2, SM2.6, SM3.3, CP2.2 EO14028: 4 sexies iv), 4 sexies v), 4 sexies ix) IEC62443: SI-1, SI-2, SVV-3 ISO27034: 7.3.5 MSSDL: 3 OWASPSAMM: PC3-A, DR3-B, IR3-B, ST3-B PCISSLC: 3.3 SP80053: SA-15, SA-15(1) SP800160: 3.2.1, 3.2.5, 3.3.1 SP800161: SA-15, SA-15(1) SP800181: K0153, K0165

Definir y utilizar criterios para las comprobaciones de seguridad del software (PO.4): ayudar a garantizar que el software resultante del SDLC cumple las expectativas de la organización definiendo y utilizando criterios para comprobar la seguridad del software durante el desarrollo.

PO.4.2: implantar procesos, mecanismos, etc. para recopilar y salvaguardar la información necesaria en apoyo de los criterios.

Ejemplo 1: utilizar la cadena de herramientas para recopilar automáticamente información que sirva de base para la toma de decisiones en materia de seguridad. Ejemplo 2: desplegar herramientas adicionales si es necesario para apoyar la generación y recopilación de información que respalde los criterios. Ejemplo 3: automatizar los procesos de toma de decisiones utilizando los criterios, y revisar periódicamente estos procesos. Ejemplo 4: permitir únicamente al personal autorizado el acceso a la información recopilada, e impedir cualquier alteración o supresión de la misma.

BSAFSS: PD.1-4, PD.1-5 BSIMM: SM1.4, SM2.1, SM2.2, SM3.4 EO14028: 4 sexies iv), 4 sexies v), 4 sexies ix) IEC62443: SI-1, SVV-1, SVV-2, SVV-3, SVV-4 OWASPSAMM: PC3-B PCISSLC: 2.5 SCSIC: controles de integridad de la entrega de software del proveedor SP80053: SA-15, SA-15(1), SA-15(11) SP800160: 3.2.5, 3.3.7 SP800161: SA-15, SA-15(1), SA-15(11) SP800181: T0349; K0153

PO.5.1: separe y proteja cada entorno implicado en el desarrollo de software.

Ejemplo 1: utilizar autenticación multifactor basada en riesgos y acceso condicional para cada entorno. Ejemplo 2: utilizar la segmentación de la red y los controles de acceso para separar los entornos entre sí y de los entornos de producción, y para separar los componentes entre sí dentro de cada entorno no de producción, con el fin de reducir las superficies de ataque y el movimiento lateral de los atacantes y la escalada de privilegios/acceso. Ejemplo 3: imponer la autenticación y restringir estrictamente las conexiones que entran y salen de cada entorno de desarrollo de software, lo que incluye minimizar el acceso a Internet a lo estrictamente necesario. Ejemplo 4: minimizar el acceso humano directo a los sistemas de la cadena de herramientas, como los servicios de compilación. Supervisar y auditar continuamente todos los intentos de acceso y todo uso de acceso privilegiado. Ejemplo 5: minimizar el uso de software y servicios del entorno de producción

BSAFSS: DE.1, IA.1, IA.2 CNCFSSCP: protección de los procesos de creación: entornos controlados EO14028: 4e(i)(A), 4e(i)(B), 4e(i)(C), 4e(i)(D), 4e(i)(F), 4e(ii), 4e(iii), 4e(v), 4e(vi), 4e(ix) IEC62443: SM-7 NISTCSF: PR.AC-5, PR.DS-7 SCAGILE: tareas que requieren la ayuda de expertos en seguridad 11 SCSIC: controles de integridad de la entrega de software del proveedor SP80053: SA-3(1), SA-8, SA-15 SP800161: SA-3, SA-8, SA-15 SP800181: OM-NET-001, SP-SYS-001; T0019, T0023, T0144, T0160, T0262, T0438, T0484, T0485, T0553; K0001, K0005, K0007, K0033, K0049, K0056, K0061, K0071, K0104, K0112, K0179, K0326, K0487; S0007, S0084, S0121; A0048

Implementar y mantener entornos seguros para el desarrollo de software (PO.5): garantizar que todos los componentes de los entornos para el desarrollo de software estén fuertemente protegidos frente a amenazas internas y externas para evitar que se pongan en peligro los entornos o el software que se desarrolla o mantiene en ellos. Algunos ejemplos de entornos para el desarrollo de software son los entornos de desarrollo, compilación, prueba y distribución.

<!-- página 20 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias desde entornos que no sean de producción. Ejemplo 6: registrar, supervisar y auditar periódicamente las relaciones de confianza para la autorización y el acceso entre los entornos y entre los componentes dentro de cada entorno. Ejemplo 7: registrar y supervisar continuamente las operaciones y alertas en todos los componentes del entorno de desarrollo para detectar, responder y recuperarse de intentos de incidentes cibernéticos y de incidentes reales. Ejemplo 8: configurar los controles de seguridad y otras herramientas implicadas en la separación y protección de los entornos para generar artefactos para sus actividades. Ejemplo 9: supervisar continuamente todo el software desplegado en cada entorno en busca de nuevas vulnerabilidades, y responder a las vulnerabilidades adecuadamente siguiendo un enfoque basado en el riesgo. Ejemplo 10: configurar y aplicar medidas para proteger las infraestructuras de alojamiento de los entornos siguiendo una arquitectura de confianza cero7

PO.5.2: asegure y refuerce los puntos finales de desarrollo (es decir, los puntos finales para diseñadores de software, desarrolladores, probadores, constructores, etc.) para realizar tareas relacionadas con el desarrollo utilizando un enfoque basado en el riesgo.

Ejemplo 1: configurar cada punto final de desarrollo basándose en guías de refuerzo aprobadas, listas de comprobación, etc.; por ejemplo, active el cifrado conforme a FIPS de todos los datos confidenciales en reposo y en tránsito. Ejemplo 2: configurar cada punto final de desarrollo y los recursos de desarrollo para proporcionar la mínima funcionalidad que necesiten los usuarios y servicios y para aplicar el principio del mínimo privilegio. Ejemplo 3: supervisar continuamente la postura de seguridad de todos los puntos finales de desarrollo, incluida la supervisión y auditoría de todo uso de acceso privilegiado. Ejemplo 4: configurar los controles de seguridad y otras herramientas implicadas en la protección y el refuerzo de los puntos finales de desarrollo para generar artefactos para sus actividades. Ejemplo 5: exigir la autenticación multifactor para todos los accesos a los puntos finales de desarrollo y a los recursos de desarrollo. Ejemplo 6: proporcionar puntos finales de desarrollo dedicados en redes que no sean de producción para realizar todas las tareas relacionadas con el desarrollo. Proporcionar puntos finales independientes en las redes de producción para todas las demás tareas. Ejemplo 7: configurar cada punto final de desarrollo siguiendo una arquitectura de confianza cero.

BSAFSS: DE.1-1, IA.1, IA.2 EO14028: 4e(i)(C), 4e(i)(E), 4e(i)(F), 4e(ii), 4e(iii), 4e(v), 4e(vi), 4e(ix) IEC62443: SM-7 NISTCSF: PR.AC-4, PR.AC-7, PR.IP-1, PR.IP-3, PR.IP-12, PR.PT-1, PR.PT-3, DE.CM SCAGILE: tareas que requieren la ayuda de expertos en seguridad 11 SCSIC: controles de integridad de la entrega de software del proveedor SP80053: SA-15 SP800161: SA-15 SP800181: OM-ADM-001, SP-SYS-001; T0484, T0485, T0489, T0553; K0005, K0007, K0077, K0088, K0130, K0167, K0205, K0275; S0076, S0097, S0121, S0158; A0155

Software de protección (PS)

Proteger todas las formas de código contra el acceso no autorizado y la manipulación (PS.1): ayudar a evitar cambios no autorizados en el código, tanto involuntarios como intencionados, que podrían eludir o anular las características de seguridad previstas del software. Para el código que no está destinado a ser de acceso público, esto ayuda a prevenir el robo del software y puede hacer que sea más difícil o lleve más tiempo a los atacantes encontrar vulnerabilidades en el software.

PS.1.1: almacenar todas las formas de código - incluido el código fuente, el código ejecutable y la configuración como código-basándose en el principio del menor privilegio, de modo que solo tengan acceso el personal, las herramientas, los servicios, etc. autorizados.

Ejemplo 1: almacenar todo el código fuente y la configuración como código en un repositorio de código, y restringir el acceso al mismo en función de la naturaleza del código. Por ejemplo, el código de fuente abierta destinado al acceso público puede necesitar que se proteja su integridad y disponibilidad; otro código también puede necesitar que se proteja su confidencialidad. Ejemplo 2: utilizar las funciones de control de versiones del repositorio para realizar un seguimiento de todos los cambios realizados en el código con responsabilidad para la cuenta individual. Ejemplo 3: utilizar la firma de confirmación para los repositorios de código. Ejemplo 4: hacer que el propietario del código revise y apruebe todos los cambios realizados en el código por otros. Ejemplo 5: utilizar la firma de código8

BSAFSS: IA.1, IA.2, SM.4-1, DE.1-2 BSIMM: SE2.4 CNCFSSCP: seguridad del código fuente: verificación, automatización, entornos controlados, autenticación segura; seguridad de los materiales: automatización EO14028: 4e(iii), 4e(iv), 4e(ix) IDASOAR: ficha 25 IEC62443: SM-6, SM-7, SM-8 NISTCSF: PR.AC-4, PR.DS-6, PR.IP-3 OWASPASVS: 1.10, 10.3.2 OWASPMASVS: 7.1 OWASPSAMM: OE3-B PCISSLC: 5.1, 6.1 SCSIC: controles de integridad de la entrega de software del proveedor, Controles de

para ayudar a proteger la integridad de los ejecutables. Ejemplo 6: utilizar criptografía (por ejemplo, hashes criptográficos) para ayudar a

7 Véase NIST SP 800-207, Zero Trust Architecture, para obtener información adicional (https://doi.org/10.6028/NIST.SP.800-207).

8 Para obtener más información sobre la firma de código, consulte el Libro Blanco sobre Ciberseguridad del NIST, Consideraciones de seguridad para la firma de código (https://doi.org/10.6028/NIST.CSWP.01262018).

<!-- página 21 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias proteger la integridad de los archivos. integridad del desarrollo de software del proveedor SP80053: SA-10 SP800161: SA-8, SA-10

Proporcionar un mecanismo para verificar la integridad de la versión del software (PS.2): ayudar a los compradores de software a asegurarse de que el software que adquieren es legítimo y no ha sido manipulado.

PS.2.1: poner a disposición de los compradores de software información sobre la verificación de la integridad del software.

Ejemplo 1: publicare los hashes criptográficos de los archivos de publicación en un sitio web seguro. Ejemplo 2: utilizar una autoridad de certificación establecida para la firma de código, de modo que los sistemas operativos de los consumidores u otras herramientas y servicios puedan confirmar la validez de las firmas antes de su uso. Ejemplo 3: revisar periódicamente los procesos de firma de código, incluida la renovación, rotación, revocación y protección de certificados.

BSAFSS: SM.4, SM.5, SM.6 BSIMM: SE2.4 CNCFSSCP: seguridad de las implantaciones: verificación EO14028: 4e(iii), 4e(ix), 4e(x) IEC62443: SM-6, SM-8, SUM-4 NISTCSF: PR.DS-6 NISTLABEL: 2.2.2.4 OWASPSAMM: OE3-B OWASPSCVS: 4 PCISSLC: 6.1, 6.2 SCSIC: controles de integridad de la entrega de software del proveedor SP80053: SA-8 SP800161: SA-8 SP800181: K0178

Archivar y proteger cada versión de software (PS.3): conservar las versiones de software para ayudar a identificar, analizar y eliminar las vulnerabilidades descubiertas en el software después de su lanzamiento.

PS.3.1: archivar de forma segura los ficheros necesarios y los datos de apoyo (por ejemplo, información de verificación de integridad, datos de procedencia) que se deben conservar para cada versión de software.

Ejemplo 1: almacenar los archivos de liberación, imágenes asociadas, etc. en repositorios siguiendo la política establecida por la organización. Permitir el acceso de solo lectura a ellos al personal necesario y ningún otro acceso. Ejemplo 2: almacenar y proteger la información de verificación de la integridad de la liberación y los datos de procedencia, por ejemplo, manteniéndolos en una ubicación separada de los archivos de liberación o firmando los datos.

BSAFSS: PD.1-5, DE.1-2, IA.2 CNCFSSCP: seguridad de los artefactos: automatización, entornos controlados, cifrado. Seguridad de las implantaciones: verificación EO14028: 4 sexies (iii), 4 sexies (vi), 4 sexies (ix), 4 sexies (x) IDASOAR: 25 IEC62443: SM-6, SM-7 NISTCSF: PR.IP-4 OWASPSCVS: 1, 3.18, 3.19, 6.3 PCISSLC: 5.2, 6.1, 6.2 SCSIC: controles de integridad de la entrega de software del proveedor SP80053: SA-10, SA-15, SA-15(11), SR-4 SP800161: SA-8, SA-10, SA-15(11), SR-4

PS.3.2: recopilar, salvaguardar, mantener y compartir los datos de procedencia de todos los componentes de cada versión de software (por ejemplo, en una lista de materiales de software [SBOM]).

Ejemplo 1: poner los datos de procedencia a disposición de los compradores de software de acuerdo con las políticas de la organización, preferiblemente utilizando formatos basados en estándares. Ejemplo 2: poner los datos de procedencia a disposición de los equipos de operaciones y respuesta de la organización para ayudarles a mitigar las vulnerabilidades del software. Ejemplo 3: proteger la integridad de los datos de procedencia y proporcionar un medio para que los destinatarios verifiquen la integridad de los datos de procedencia. Ejemplo 4: actualizar los datos de procedencia cada vez que se actualice cualquiera de los componentes del software.

BSAFSS: SM.2 BSIMM: SE3.6 CNCFSSCP: seguridad de los materiales: verificación y automatización EO14028: 4e(vi), 4e(vii), 4e(ix), 4e(x) NTIASBOM: todos OWASPSCVS: 1.4, 2 SCSIC: controles de integridad de la entrega de software del proveedor SCTPC: MAINTAIN3 SP80053: SA-8, SR-3, SR-4 SP800161: SA-8, SR-3, SR-4

<!-- página 22 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias Producir software bien protegido (PW)

Diseñar software para cumplir los requisitos de seguridad y mitigar los riesgos de seguridad (PW.1): identificar y evaluar los requisitos de seguridad del programa informático; determinar los riesgos de seguridad a los que se puede enfrentar el programa informático durante su funcionamiento y cómo el diseño y la arquitectura del programa deben mitigar dichos riesgos; y justificar los casos en los que el análisis basado en el riesgo indique que los requisitos de seguridad se deben relajar o no aplicar. Abordar los requisitos y riesgos de seguridad durante el diseño del software (secure by design) es clave para mejorar la seguridad del software y también ayuda a mejorar la eficiencia del desarrollo.

PW.1.1: utilizar formas de simulación de riesgos - como la simulación de amenazas, la simulación de ataques o el mapeo de superficies de ataque-para ayudar a evaluar el riesgo de seguridad del software.

Ejemplo 1: formar al equipo de desarrollo (a los campeones de seguridad, en particular) o colaborar con un experto en simulación de riesgos para crear modelos y analizar cómo utilizar un enfoque basado en los riesgos para comunicarlos y determinar cómo abordarlos, incluida la aplicación de medidas paliativas. Ejemplo 2: realice evaluaciones más rigurosas para las áreas de alto riesgo, como la protección de datos sensibles y la salvaguarda de la identificación, la autenticación y el control de acceso, incluida la gestión de credenciales. Ejemplo 3: revisar los informes de vulnerabilidad y las estadísticas del software anterior para fundamentar la evaluación de riesgos de seguridad. Ejemplo 4: utilizar métodos de clasificación de datos para identificar y caracterizar cada tipo de datos con los que interactuará el software.

BSAFSS: SC.1 BSIMM: AM1.2, AM1.3, AM1.5, AM2.1, AM2.2, AM2.5, AM2.6, AM2.7, SFD2.2, AA1.1, AA1.2, AA1.3, AA2.1 EO14028: 4e(ix) IDASOAR: 1 IEC62443: SM-4, SR-1, SR-2, SD-1 IR8397: 2.1 ISO27034: 7.3.3 MSSDL: 4 NISTCSF: ID.RA OWASPASVS: 1.1.2, 1.2, 1.4, 1.6, 1.8, 1.9, 1.11, 2, 3, 4, 6, 8, 9, 11, 12, 13 OWASPMASVS: 1.6, 1.8, 2, 3, 4, 5, 6 OWASPSAMM: TA1-A, TA1-B, TA3-B, DR1-A PCISSLC: 3.2, 3.3 SCAGILE: tareas que requieren la ayuda de expertos en seguridad 3 SCFPSSD: simulación de amenazas SCTTM: guía completa SP80053: SA-8, SA-11(2), SA-11(6), SA-15(5) SP800160: 3.3.4, 3.4.5 SP800161: SA-8, SA-11(2), SA-11(6), SA-15(5) SP800181: T0038, T0062; K0005, K0009, K0038, K0039, K0070, K0080, K0119, K0147, K0149, K0151, K0152, K0160, K0161, K0162, K0165, K0297, K0310, K0344, K0362, K0487, K0624; S0006, S0009, S0022, S0078, S0171, S0229, S0248; A0092, A0093, A0107

PW.1.2: seguimiento y mantenimiento de los requisitos de seguridad, los riesgos y las decisiones de diseño del software.

Ejemplo 1: registrar la respuesta a cada riesgo, incluyendo cómo se van a lograr las mitigaciones y cuáles son las razones para cualquier excepción aprobada a los requisitos de seguridad. Añadir cualquier mitigación a los requisitos de seguridad del software. Ejemplo 2: mantener registros de las decisiones de diseño, las respuestas a los riesgos y las excepciones aprobadas que se puedan utilizar con fines de auditoría y mantenimiento durante el resto del ciclo de vida del software. Ejemplo 3: reevaluar periódicamente todas las excepciones aprobadas a los requisitos de seguridad y aplicar los cambios necesarios.

BSAFSS: SC.1-1, PD.1-1 BSIMM: SFD3.1, SFD3.3, AA2.2, AA3.2 EO14028: 4e(v), 4e(ix) IEC62443: SD-1 ISO27034: 7.3.3 MSSDL: 4 NISTLABEL: 2.2.2.2 OWASPASVS: 1.1.3, 1.1.4 OWASPMASVS: 1.3, 1.6 OWASPSAMM: DR1-B PCISSLC: 3.2, 3.3 SP80053: SA-8, SA-10, SA-17 SP800161: SA-8, SA-17 SP800181: T0256; K0005, K0038, K0039, K0147, K0149, K0160, K0161, K0162, K0165, K0344, K0362, K0487; S0006, S0009, S0078, S0171, S0229, S0248; A0092, A0107

PW.1.3: cuando proceda, incorporar soporte para el uso de funciones y servicios de seguridad estandarizados (por ejemplo, permitiendo que el software se integre con los sistemas existentes de gestión de registros, gestión de identidades, control de acceso y gestión de vulnerabilidades) en lugar de crear implementaciones propietarias de funciones y servicios de seguridad. [Anteriormente PW.4.3]

Ejemplo 1: mantener uno o más repositorios de módulos de software para dar soporte a funciones y servicios de seguridad normalizados. Ejemplo 2: determinar configuraciones seguras para módulos que soporten funciones y servicios de seguridad estandarizados, y hacer que estas configuraciones estén disponibles (por ejemplo, como configuración-como-código) para que los desarrolladores puedan utilizarlas fácilmente. Ejemplo 3: definir los criterios sobre las características y servicios de seguridad que debe soportar el software que se va a desarrollar.

BSAFSS: SI.2-1, SI.2-2, LO.1 BSIMM: SFD1.1, SFD2.1, SFD3.2, SR1.1, SR3.4 EO14028: 4e(ix) IEC62443: SD-1, SD-4 MSSDL: 5 OWASPASVS: 1.1.6 OWASPSAMM: SA2-A SCFPSSD: normalizar la gestión de identidades y accesos; establecer requisitos de registro y prácticas de auditoría

<!-- página 23 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias

Revisar el diseño del software para verificar el cumplimiento de los requisitos de seguridad y la información sobre riesgos (PW.2): ayudar a garantizar que el software cumplirá los requisitos de seguridad y abordará satisfactoriamente la información de riesgo identificada.

PW.2.1: hacer que 1) una persona cualificada (o personas) que no hayan participado en el diseño o 2) procesos automatizados instanciados en la cadena de herramientas revisen el diseño del software para confirmar y hacer cumplir que cumple todos los requisitos de seguridad y aborda satisfactoriamente la información de riesgo identificada.

Ejemplo 1: revisar el diseño del software para confirmar que cumple los requisitos de seguridad aplicables. Ejemplo 2: revisar los modelos de riesgo creados durante el diseño del software para determinar si parecen identificar adecuadamente los riesgos. Ejemplo 3: revisar el diseño del software para confirmar que aborda satisfactoriamente los riesgos identificados por los modelos de riesgo. Ejemplo 4: que el diseñador del software corrija los fallos para cumplir los requisitos. Ejemplo 5: cambiar el diseño o la estrategia de respuesta al riesgo si no se pueden cumplir los requisitos de seguridad. Ejemplo 6: registrar las conclusiones de las revisiones de diseño para que sirvan como artefactos (por ejemplo, en la especificación del software, en el sistema de seguimiento de incidencias, en el modelo de amenazas).

BSAFSS: TV.3 BSIMM: AA1.1, AA1.2, AA1.3, AA2.1, AA3.1 EO14028: 4 sexies iv), 4 sexies v), 4 sexies ix) IEC62443: SM-2, SR-2, SR-5, SD-3, SD-4, SI-2 ISO27034: 7.3.3 OWASPASVS: 1.1.5 OWASPSAMM: DR1-A, DR1-B PCISSLC: 3.2 SP800181: T0328; K0038, K0039, K0070, K0080, K0119, K0152, K0153, K0161, K0165, K0172, K0297; S0006, S0009, S0022, S0036, S0141, S0171

Verificar que el software de terceros cumple los requisitos de seguridad (PW.3): trasladado a PW.4

PW.3.1: trasladado a PO.1.3

PW.3.2: trasladado a PW.4.4

Reutilizar el software existente y bien protegido cuando sea factible en lugar de duplicar la funcionalidad (PW.4): reducir los costos de desarrollo de software, acelerar el desarrollo de software y disminuir la probabilidad de introducir vulnerabilidades de seguridad adicionales en el software mediante la reutilización de módulos y servicios de software cuya seguridad ya se ha comprobado. Esto es especialmente importante para el software que implementa funciones de seguridad, como módulos y protocolos criptográficos.

PW.4.1: adquirir y mantener componentes de software bien protegidos (por ejemplo, bibliotecas de software, módulos, middleware, marcos) de desarrolladores comerciales, de código abierto y otros terceros para su uso por el software de la organización.

Ejemplo 1: revisar y evaluar los componentes de software de terceros en el contexto de su uso previsto. Si se va a utilizar un componente de forma sustancialmente distinta en el futuro, vuelva a realizar la revisión y la evaluación teniendo en cuenta ese nuevo contexto. Ejemplo 2: determinar configuraciones seguras para los componentes de software y ponerlas a disposición (por ejemplo, como configuración como código) para que los desarrolladores puedan utilizarlas fácilmente. Ejemplo 3: obtener información de procedencia (por ejemplo, SBOM, análisis de composición de fuentes, análisis de composición de software binario) para cada componente de software, y analizar esa información para evaluar mejor el riesgo que puede introducir el componente. Ejemplo 4: establecer uno o varios repositorios de software para alojar componentes de código abierto autorizados y verificados. Ejemplo 5: mantener una lista de los componentes de software comerciales aprobados por la organización y las versiones de los componentes junto con sus datos de procedencia. Ejemplo 6: designar qué componentes se deben incluir en el software que se va a desarrollar. Ejemplo 7: implementar procesos para actualizar los componentes de software desplegados a versiones más recientes y conservar las versiones anteriores de los componentes de software hasta que todas las transiciones desde esas versiones se hayan completado con éxito. Ejemplo 8: si no se puede confirmar la integridad o procedencia de los binarios adquiridos, construir los binarios a partir del código fuente después de verificar la integridad y procedencia del código fuente.

BSAFSS: SM.2 BSIMM: SFD2.1, SFD3.2, SR2.4, SR3.1, SE3.6 CNCFSSCP: seguridad de los materiales-verificación EO14028: 4 sexies (iii), 4 sexies (vi), 4 sexies (ix), 4 sexies (x) IDASOAR: 19 IEC62443: SM-9, SM-10 MSSDL: 6 NISTCSF: ID.SC-2 OWASPASVS: 1.1.6 OWASPSAMM: SA1-A OWASPSCVS: 4 SCSIC: controles de integridad de los proveedores SCTPC: MAINTAIN SP80053: SA-4, SA-5, SA-8(3), SA-10(6), SR-3, SR-4 SP800161: SA-4, SA-5, SA-8(3), SA-10(6), SR-3, SR-4 SP800181: K0039

PW.4.2: crear y mantener internamente componentes de software bien protegidos siguiendo procesos de SDLC para satisfacer las necesidades comunes de desarrollo de software interno que no se pueden satisfacer mejor con componentes de software de terceros.

Ejemplo 1: seguir las prácticas de seguridad establecidas por la organización para el desarrollo de software seguro al crear y mantener los componentes. Ejemplo 2: determinar configuraciones seguras para los componentes de software y póngalas a disposición (por ejemplo, como configuración como código) para que los desarrolladores puedan utilizarlas fácilmente. Ejemplo 3: mantener uno o más repositorios de software para estos componentes. Ejemplo 4: designar qué componentes se deben incluir en el software que se va a desarrollar. Ejemplo 5: implementar procesos para actualizar los componentes de software desplegados a versiones más recientes y mantener las versiones anteriores de los componentes de software hasta que todas las transiciones desde esas versiones se hayan completado con éxito.

BSIMM: SFD1.1, SFD2.1, SFD3.2, SR1.1 EO14028: 4e(ix) IDASOAR: 19 OWASPASVS: 1.1.6 SCTPC: MAINTAIN SP80053: SA-8(3) SP800161: SA-8(3) SP800181: SP-DEV-001

<!-- página 24 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias

PW.4.3: trasladado a PW.1.3

PW.4.4: verificar que los componentes de software comerciales, de código abierto y de terceros cumplen los requisitos definidos por la organización a lo largo de su ciclo de vida.

Ejemplo 1: comprobar de forma periódica si existen vulnerabilidades conocidas públicamente en los módulos y servicios de software que los proveedores aún no hayan corregido. Ejemplo 2: integrar en la cadena de herramientas la detección automática de vulnerabilidades conocidas en componentes de software. Ejemplo 3: utilizar los resultados existentes de los servicios comerciales para examinar los módulos y servicios de software. Ejemplo 4: garantizar que cada componente de software se siga manteniendo activamente y no haya llegado al final de su vida útil; esto debe incluir las nuevas vulnerabilidades encontradas en el software que se está reparando. Ejemplo 5: determinar un plan de acción para cada componente de software que ya no se mantenga o que no vaya a estar disponible en un futuro próximo. Ejemplo 6: confirmar la integridad de los componentes de software mediante firmas digitales u otros mecanismos. Ejemplo 7: revisar, analizar o probar código. Consulte PW.7 y PW.8.

BSAFSS: SC.3-1, SM.2-1, SM.2-2, SM.2-3, TV.2, TV.3 BSIMM: CP3.2, SR2.4, SR3.1, SR3.2, SE2.4, SE3.6 CNCFSSCP: seguridad de los materiales: verificación y automatización EO14028: 4e(iii), 4e(iv), 4e(vi), 4e(ix), 4e(x) IDASOAR: 21 IEC62443: SI-1, SM-9, SM-10, DM-1 IR8397: 2.11 MSSDL: 7 NISTCSF: ID.SC-4, PR.DS-6 NISTLABEL: 2.2.2.2 OWASPASVS: 10, 14.2 OWASPMASVS: 7.5 OWASPSAMM: TA3-A, SR3-B OWASPSCVS: 4, 5, 6 PCISSLC: 3.2, 3.4, 4.1 SCAGILE: tareas que requieren la ayuda de expertos en seguridad 8 SCFPSSD: gestionar el riesgo de seguridad inherente al uso de componentes de terceros SCSIC: controles de integridad de la contratación de proveedores, revisiones inter pares y pruebas de seguridad SCTPC: MANTENER, EVALUAR SP80053: SA-9, SR-3, SR-4, SR-4(3), SR-4(4) SP800160: 3.1.2, 3.3.8 SP800161: SA-4, SA-8, SA-9, SA-9(3), SR-3, SR-4, SR-4(3), SR-4(4) SP800181: SP-DEV-002; K0153, K0266; S0298

PW.4.5: trasladado a PW.4.1 y PW.4.4

Crear código fuente siguiendo prácticas de codificación seguras (PW.5): disminuir el número de vulnerabilidades de seguridad en el software y reducir los costos minimizando las vulnerabilidades introducidas durante la creación del código fuente que cumplan o superen los criterios de gravedad de vulnerabilidades definidos por la organización.

PW.5.1: seguir todas las prácticas de codificación segura adecuadas a los lenguajes y entornos de desarrollo para cumplir los requisitos de la organización.

Ejemplo 1: validar todas las entradas y validar y codificar correctamente todas las salidas. Ejemplo 2: evitar el uso de funciones y llamadas inseguras. Ejemplo 3: detectar errores y gestionarlos con elegancia. Ejemplo 4: proporcionar capacidades de registro y rastreo. Ejemplo 5: utilizar entornos de desarrollo con funciones automatizadas que fomenten o exijan el uso de prácticas de codificación seguras con formación in situ "justo a tiempo". Ejemplo 6: Seguir los procedimientos para garantizar manualmente el cumplimiento de las prácticas de codificación segura cuando los métodos automatizados sean insuficientes o no estén disponibles. Ejemplo 7: Utilizar herramientas (por ejemplo, linters, formateadores) para normalizar el estilo y el formato del código fuente. Ejemplo 8: Comprobar si existen otras vulnerabilidades comunes a los lenguajes y entornos de desarrollo. Ejemplo 9: Que el desarrollador revise su propio código legible por humanos para complementar (no sustituir) la revisión del código realizada por otras personas o herramientas. Consulte PW.7.

BSAFSS: SC.2, SC.3, LO.1, EE.1 BSIMM: SR3.3, CR1.4, CR3.5 EO14028: 4e(iv), 4e(ix) IDASOAR: 2 IEC62443: SI-1, SI-2 ISO27034: 7.3.5 MSSDL: 9 OWASPASVS: 1.1.7, 1.5, 1.7, 5, 7 OWASPMASVS: 7.6 SCFPSSD: Establecer requisitos de registro y prácticas de auditoría, utilizar herramientas de análisis de código para detectar problemas de seguridad en una fase temprana, manejar los datos de forma segura, gestionar los errores, utilizar solo funciones seguras SP800181: SP-DEV-001; T0013, T0077, T0176; K0009, K0016, K0039, K0070, K0140, K0624; S0019, S0060, S0149, S0172, S0266; A0036, A0047

PW.5.2: trasladado a PW.5.1 como ejemplo

<!-- página 25 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias

PW.6.1: utilizar herramientas de compilación, interpretación y creación que ofrezcan funciones para mejorar la seguridad de los ejecutables.

Configurar los procesos de compilación, interpretación y compilación para mejorar la seguridad de los ejecutables (PW.6): disminuir el número de vulnerabilidades de seguridad en el software y reducir los costos eliminando las vulnerabilidades antes de realizar las pruebas.

Ejemplo 1: utilizar versiones actualizadas del compilador, el intérprete y las herramientas de compilación. Ejemplo 2: seguir los procesos de gestión de cambios al implantar o actualizar herramientas de compilación, interpretación y creación, y auditar todos los cambios inesperados en las herramientas. Ejemplo 3: validar de forma periódica la autenticidad e integridad del compilador, el intérprete y las herramientas de compilación. Consulte PO.3.

BSAFSS: DE.2-1 BSIMM: SE2.4 CNCFSSCP: seguridad de los procesos de creación: verificación y automatización EO14028: 4e(iv), 4e(ix) IEC62443: SI-2 MSSDL: 8 SCAGILE: tarea operativa de seguridad 3 SCFPSSD: utilizar las versiones actuales del compilador y de la cadena de herramientas y las opciones seguras del compilador SCSIC: controles de integridad del desarrollo de software del proveedor SP80053: SA-15 SP800161: SA-15

PW.6.2: determinar qué funciones del compilador, del intérprete y de la herramienta de compilación se deben utilizar y cómo se debe configurar cada una de ellas y, a continuación, implemente y utilice las configuraciones aprobadas.

Ejemplo 1: habilitar las funciones del compilador que producen advertencias de código mal protegido durante el proceso de compilación. Ejemplo 2: implantar el concepto de "compilación limpia", en el que todas las advertencias del compilador se tratan como errores y se eliminan, excepto las que se determinan como falsos positivos o irrelevantes. Ejemplo 3: realizar todas las construcciones en un entorno dedicado y altamente controlado. Ejemplo 4: habilitar funciones del compilador que aleatoricen u oculten características de ejecución, como el uso de ubicaciones de memoria, que de otro modo serían predecibles y, por tanto, potencialmente explotables. Ejemplo 5: realizar pruebas para asegurarse de que las funciones funcionan como se espera y no causan inadvertidamente problemas de funcionamiento o de otro tipo. Ejemplo 6: verificar continuamente que se utilizan las configuraciones aprobadas. Ejemplo 7: poner a disposición de los desarrolladores las configuraciones de herramientas aprobadas como configuración como código para que puedan utilizarlas fácilmente.

BSAFSS: DE.2-3, DE.2-4, DE.2-5 BSIMM: SE2.4, SE3.2 CNCFSSCP: seguridad de los procesos de creación: verificación y automatización EO14028: 4e(iv), 4e(ix) IEC62443: SI-2 IR8397: 2.5 MSSDL: 8 OWASPASVS: 14.1, 14.2.1 OWASPMASVS: 7.2 PCISSLC: 3.2 SCAGILE: tarea operativa de seguridad 8 SCFPSSD: utilizar las versiones actuales del compilador y de la cadena de herramientas y las opciones seguras del compilador SCSIC: controles de integridad del desarrollo de software del proveedor SP80053: SA-15, SR-9 SP800161: SA-15, SR-9 SP800181: K0039, K0070

Revisar o analizar código legible por humanos para identificar vulnerabilidades y verificar el cumplimiento de los requisitos de seguridad (PW.7): ayudar a identificar vulnerabilidades para que se puedan corregir antes de que el software salga al mercado y evitar así su explotación. El uso de métodos automatizados reduce el esfuerzo y los recursos necesarios para detectar vulnerabilidades. El código legible por humanos incluye el código fuente, los scripts y cualquier otra forma de código que una organización considere legible por humanos.

PW.7.1: determinar si se debe utilizar la revisión de código (una persona mira directamente el código para encontrar problemas) o el análisis de código (se utilizan herramientas para encontrar problemas en el código, ya sea de forma totalmente automatizada o junto con una persona), según defina la organización.

Ejemplo 1: seguir las políticas o directrices de la organización sobre cuándo se debe realizar la revisión del código y cómo se debe llevar a cabo. Esto puede incluir código de terceros y módulos de código reutilizables escritos internamente. Ejemplo 2: seguir las políticas o directrices de la organización sobre cuándo se debe realizar el análisis de código y cómo se debe llevar a cabo. Ejemplo 3: elegir los métodos de revisión o análisis del código en función de la fase en la que se encuentre el software.

BSIMM: CR1.5 EO14028: 4e(iv), 4e(ix) IEC62443: SM-5, SI-1, SVV-1 NISTLABEL: 2.2.2.2 SCSIC: revisiones inter pares y pruebas de seguridad SP80053: SA-11 SP800161: SA-11 SP800181: SP-DEV-002; K0013, K0039, K0070, K0153, K0165; S0174

PW.7.2: realice la revisión del código o el análisis del código basándose en las normas de codificación segura de la organización, y registre y clasifique todos los problemas descubiertos y las soluciones recomendadas en el flujo de trabajo del equipo de desarrollo o en el sistema de seguimiento de problemas.

Ejemplo 1: realizar una revisión por pares del código y revisar cualquier revisión de código existente, análisis o resultados de pruebas como parte de la revisión por pares. Ejemplo 2: utilizar revisores expertos para comprobar si el código contiene puertas traseras u otros contenidos maliciosos. Ejemplo 3: utilizar herramientas que faciliten el proceso de revisión por pares y documente todas las discusiones y otros comentarios. Ejemplo 4: utilizar una herramienta de análisis estático para comprobar automáticamente las vulnerabilidades del código y el cumplimiento de las normas de codificación segura de la organización, con una persona que revise los problemas notificados por la herramienta y los corrija en caso necesario. Ejemplo 5: utilizar listas de comprobación para verificar que el código cumple los requisitos.

BSAFSS: TV.2, PD.1-4 BSIMM: CR1.2, CR1.4, CR1.6, CR2.6, CR2.7, CR3.4, CR3.5 EO14028: 4e(iv), 4e(v), 4e(ix) IDASOAR: 3, 4, 5, 14, 15, 48 IEC62443: SI-1, SVV-1, SVV-2 IR8397: 2.3, 2.4 ISO27034: 7.3.6 MSSDL: 9, 10 NISTLABEL: 2.2.2.2 OWASPASVS: 1.1.7, 10 OWASPMASVS: 7.5 OWASPSAMM: IR1-B, IR2-A, IR2-B, IR3-A

<!-- página 26 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias Ejemplo 6: utilizar herramientas automatizadas para identificar y corregir las prácticas de software inseguras documentadas y verificadas de forma continua a medida que el código legible por humanos se introduce en el repositorio de código. Ejemplo 7: identificar y documentar las causas profundas de los problemas detectados. Ejemplo 8: documentar las lecciones aprendidas de la revisión y el análisis del código en una wiki a la que los desarrolladores puedan acceder y en la que puedan realizar búsquedas.

PCISSLC: 3.2, 4.1 SCAGILE: tareas de seguridad operativa 4, 7; Tareas que requieren la ayuda de expertos en seguridad 10 SCFPSSD: utilizar herramientas de análisis de código para detectar problemas de seguridad en una fase temprana, utilizar herramientas de pruebas de seguridad de análisis estático, realizar una verificación manual de las funciones/mitigación de seguridad SCSIC: revisiones inter pares y pruebas de seguridad SP80053: SA-11, SA-11(1), SA-11(4), SA-15(7) SP800161: SA-11, SA-11(1), SA-11(4), SA-15(7) SP800181: SP-DEV-001, SP-DEV-002; T0013, T0111, T0176, T0267, T0516; K0009, K0039, K0070, K0140, K0624; S0019, S0060, S0078, S0137, S0149, S0167, S0174, S0242, S0266; A0007, A0015, A0036, A0044, A0047

Probar el código ejecutable para identificar vulnerabilidades y verificar el cumplimiento de los requisitos de seguridad (PW.8): ayudar a identificar las vulnerabilidades para que se puedan corregir antes de que se publique el software con el fin de evitar su explotación. El uso de métodos automatizados reduce el esfuerzo y los recursos necesarios para detectar vulnerabilidades y mejora la trazabilidad y la repetibilidad. El código ejecutable incluye binarios, código de bytes de ejecución directa y código fuente, así como cualquier otra forma de código que una organización considere ejecutable.

PW.8.1: determinar si se deben realizar pruebas de código ejecutable para encontrar vulnerabilidades no identificadas por revisiones, análisis o pruebas anteriores y, en caso afirmativo, qué tipos de pruebas deben utilizarse.

Ejemplo 1: seguir las políticas o directrices de la organización sobre cuándo se deben realizar las pruebas de código y cómo se deben llevar a cabo (por ejemplo, en un entorno aislado). Esto puede incluir código ejecutable de terceros y módulos de código ejecutable reutilizables escritos internamente. Ejemplo 2: elegir los métodos de prueba en función de la fase en que se encuentre el software.

BSAFSS: TV.3 BSIMM: PT2.3 EO14028: 4e(ix) IEC62443: SVV-1, SVV-2, SVV-3, SVV-4, SVV-5 NISTLABEL: 2.2.2.2 SCSIC: revisiones inter pares y pruebas de seguridad SP80053: SA-11 SP800161: SA-11 SP800181: SP-DEV-001, SP-DEV-002; T0456; K0013, K0039, K0070, K0153, K0165, K0342, K0367, K0536, K0624; S0001, S0015, S0026, S0061, S0083, S0112, S0135

PW.8.2: determinar el alcance de las pruebas, diseñarlas, realizarlas y documentar los resultados, incluido el registro y la clasificación de todos los problemas detectados y las soluciones recomendadas en el flujo de trabajo del equipo de desarrollo o en el sistema de seguimiento de problemas.

Ejemplo 1: realizar pruebas funcionales sólidas de las funciones de seguridad. Ejemplo 2: integrar las pruebas dinámicas de vulnerabilidad en el conjunto de pruebas automatizadas del proyecto. Ejemplo 3: incorporar al conjunto de pruebas del proyecto pruebas de vulnerabilidades notificadas anteriormente para garantizar que no se vuelvan a introducir errores. Ejemplo 4: tener en cuenta las infraestructuras y las pilas tecnológicas con las que se utilizará el software en producción a la hora de desarrollar los planes de pruebas. Ejemplo 5: utilizar herramientas de pruebas fuzz para encontrar problemas con el manejo de entradas. Ejemplo 6: si se dispone de recursos, utilizar pruebas de penetración para simular cómo un atacante podría intentar comprometer el software en escenarios de alto riesgo. Ejemplo 7: identificar y registrar las causas profundas de los problemas detectados. Ejemplo 8: documentar las lecciones aprendidas de las pruebas de código en una wiki a la que los desarrolladores puedan acceder y buscar. Ejemplo 9: utilizar el código fuente, los registros de diseño y otros recursos al elaborar los planes de pruebas.

BSAFSS: TV.3, TV.5, PD.1-4 BSIMM: ST1.1, ST1.3, ST1.4, ST2.4, ST2.5, ST2.6, ST3.3, ST3.4, ST3.5, ST3.6, PT1.1, PT1.2, PT1.3, PT3.1 EO14028: 4e(iv), 4e(v), 4e(ix) IDASOAR: 7, 8, 10, 11, 38, 39, 43, 44, 48, 55, 56, 57 IEC62443: SM-5, SM-13, SI-1, SVV-1, SVV-2, SVV-3, SVV-4, SVV-5 IR8397: 2.6, 2.7, 2.8, 2.9, 2.10, 2.11 ISO27034: 7.3.6 MSSDL: 10, 11 NISTLABEL: 2.2.2.2 OWASPMASVS: 7.5 OWASPSAMM: ST1-A, ST1-B, ST2-A, ST2-B, ST3-A PCISSLC: 4.1 SCAGILE: tareas de seguridad operativa 10, 11; tareas que requieren la ayuda de expertos en seguridad 4, 5, 6, 7 SCFPSSD: realización de pruebas de seguridad de análisis dinámico, analizadores Fuzz, exploración de vulnerabilidades de red, realización de pruebas funcionales automatizadas de funciones/mitigación de seguridad, realización de pruebas de penetración SCSIC: revisiones inter pares y pruebas de seguridad SP80053: SA-11, SA-11(5), SA-11(8), SA-15(7) SP800161: SA-11, SA-11(5), SA-11(8), SA-15(7) SP800181: SP-DEV-001, SP-DEV-002; T0013, T0028, T0169, T0176, T0253, T0266, T0456, T0516; K0009, K0039, K0070, K0272, K0339, K0342, K0362, K0536, K0624; S0001, S0015, S0046, S0051, S0078, S0081, S0083, S0135, S0137, S0167, S0242; A0015

<!-- página 27 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias

Configurar el software para que tenga ajustes seguros por defecto (PW.9): ayudar a mejorar la seguridad del software en el momento de la instalación para reducir la probabilidad de que el software se instale con una configuración de seguridad deficiente, lo que lo expondría a un mayor riesgo de peligro.

PW.9.1: definir una línea de base segura determinando cómo configurar cada ajuste que tenga un efecto sobre la seguridad o un ajuste relacionado con la seguridad para que los ajustes predeterminados sean seguros y no debiliten las funciones de seguridad proporcionadas por la plataforma, la infraestructura de red o los servicios.

Ejemplo 1: realizar pruebas para asegurarse de que la configuración, incluida la configuración predeterminada, funciona como se espera y no está causando inadvertidamente ninguna debilidad de seguridad, problemas operativos u otros problemas.

BSAFSS: CF.1 BSIMM: SE2.2 EO14028: 4e(iv), 4e(ix) IDASOAR: 23 IEC62443: SD-4, SVV-1, SG-1 ISO27034: 7.3.5 SCAGILE: tareas que requieren la ayuda de expertos en seguridad 12 SCSIC: controles de integridad de la entrega de software del proveedor, Controles de integridad del desarrollo de software del proveedor SP800181: SP-DEV-002; K0009, K0039, K0073, K0153, K0165, K0275, K0531; S0167

PW.9.2: implementar los ajustes por defecto (o grupos de ajustes por defecto, si procede) y documentar cada ajuste para los administradores de software.

Ejemplo 1: comprobar que se ha establecido la configuración aprobada para el software. Ejemplo 2: documentar el propósito, las opciones, el valor predeterminado, la relevancia para la seguridad, el impacto operativo potencial y las relaciones con otras configuraciones de cada configuración. Ejemplo 3: utilizar mecanismos técnicos programáticos autorizados para registrar cómo se puede aplicar y evaluar cada ajuste por parte de los administradores de software. Ejemplo 4: almacenar la configuración por defecto en un formato utilizable y seguir prácticas de control de cambios para modificarla (por ejemplo, configuración como código).

BSAFSS: CF.1 BSIMM: SE2.2 EO14028: 4e(iv), 4e(ix) IDASOAR: 23 IEC62443: SG-3 OWASPSAMM: OE1-A PCISSLC: 8.1, 8.2 SCAGILE: tareas que requieren la ayuda de expertos en seguridad 12 SCFPSSD: verificar las configuraciones seguras y el uso de la mitigación de la plataforma SCSIC: controles de integridad de la entrega de software del proveedor, Controles de integridad del desarrollo de software del proveedor SP80053: SA-5, SA-8(23) SP800161: SA-5, SA-8(23) SP800181: SP-DEV-001; K0009, K0039, K0073, K0153, K0165, K0275, K0531

Responder a las vulnerabilidades (RV)

Identificar y confirmar las vulnerabilidades de forma continua (RV.1): ayudar a garantizar que las vulnerabilidades se identifiquen con mayor rapidez para que se puedan remediar más rápidamente de acuerdo con el riesgo, reduciendo la ventana de oportunidad para los atacantes.

RV.1.1: recopilar información de compradores de software, usuarios y fuentes públicas sobre posibles vulnerabilidades en el software y los componentes de terceros que utiliza el software, e investigar todos los informes creíbles.

, las listas de correo sobre seguridad y otras fuentes de informes sobre vulnerabilidades a través de medios manuales o automatizados. Ejemplo 2: utilizar fuentes de información sobre amenazas para comprender mejor cómo se explotan las vulnerabilidades en general. Ejemplo 3: revisar automáticamente los datos de procedencia y composición de software de todos los componentes de software para identificar cualquier vulnerabilidad nueva que tengan.

Ejemplo 1: supervisar las bases de datos sobre vulnerabilidades9

BSAFSS: VM.1-3, VM.3 BSIMM: AM1.5, CMVM1.2, CMVM2.1, CMVM3.4, CMVM3.7 CNCFSSCP: seguridad de los materiales-verificación EO14028: 4e(iv), 4e(vi), 4e(viii), 4e(ix) IEC62443: DM-1, DM-2, DM-3 ISO29147: 6.2.1, 6.2.2, 6.2.4, 6.3, 6.5 ISO30111: 7.1.3 OWASPSAMM: IM1-A, IM2-B, EH1-B OWASPSCVS: 4 PCISSLC: 3.4, 4.1, 9.1 SCAGILE: tarea operativa de seguridad 5 SCFPSSD: respuesta y divulgación de vulnerabilidades SCTPC: MONITOR1 SP80053: SA-10, SR-3, SR-4 SP800161: SA-10, SR-3, SR-4 SP800181: K0009, K0038, K0040, K0070, K0161, K0362; S0078

RV.1.2: revisar, analizar o probar el código del software para identificar o confirmar la presencia de vulnerabilidades no detectadas previamente.

Ejemplo 1: configurar la cadena de herramientas para realizar análisis y pruebas de código automatizados de forma regular o continua para todas las versiones compatibles. Ejemplo 2: consulte PW.7 y PW.8.

BSAFSS: VM.1-2, VM.2-1 BSIMM: CMVM3.1 EO14028: 4e(iv), 4e(vi), 4e(viii), 4e(ix) IEC62443: SI-1, SVV-2, SVV-3, SVV-4, DM-1, DM-2 ISO27034: 7.3.6

9 Un ejemplo es la Base Nacional de Datos sobre Vulnerabilidad (NVD) (https://nvd.nist.gov/).

<!-- página 28 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias ISO29147: 6.4 ISO30111: 7.1.4 PCISSLC: 3.4, 4.1 SCAGILE: tareas de seguridad operativa 10, 11 SP80053: SA-11 SP800161: SA-11 SP800181: SP-DEV-002; K0009, K0039, K0153

RV.1.3: disponer de una política que aborde la divulgación y corrección de vulnerabilidades, y aplicar las funciones, responsabilidades y procesos necesarios para respaldar dicha política.

Ejemplo 1: establecer un programa de divulgación de vulnerabilidades y facilitar a los investigadores de seguridad el conocimiento de su programa y la notificación de posibles vulnerabilidades. Ejemplo 2: disponer de un equipo de respuesta a incidentes de seguridad de productos (PSIRT) y de procesos para gestionar las respuestas a los informes e incidentes de vulnerabilidad, incluidos planes de comunicación para todas las partes interesadas. Ejemplo 3: disponer de un manual de respuesta de seguridad para gestionar una vulnerabilidad genérica notificada, un informe de días cero, una vulnerabilidad que se esté explotando in the wild y un incidente importante en curso que implique a varias partes y componentes de software de código abierto. Ejemplo 4: realizar periódicamente ejercicios de los procesos de respuesta a incidentes de seguridad de los productos.

BSAFSS: VM.1-1, VM.2 BSIMM: CMVM1.1, CMVM2.1, CMVM3.3, CMVM3.7 EO14028: 4e(viii), 4e(ix) IEC62443: DM-1, DM-2, DM-3, DM-4, DM-5 ISO29147: todos ISO30111: todos MSSDL: 12 NISTLABEL: 2.2.2.3 OWASPMASVS: 1.11 OWASPSAMM: IM1-A, IM1-B, IM2-A, IM2-B PCISSLC: 9.2, 9.3 SCFPSSD: respuesta y divulgación de vulnerabilidades SP80053: SA-15(10) SP800160: 3.3.8 SP800161: SA-15(10) SP800181: K0041, K0042, K0151, K0292, K0317; S0054; A0025 SP800216: todos

Evaluar, priorizar y corregir vulnerabilidades (RV.2): ayudar a garantizar que las vulnerabilidades se corrigen de acuerdo con el riesgo para reducir la ventana de oportunidad de los atacantes.

RV.2.1: analizar cada vulnerabilidad para recopilar información suficiente sobre el riesgo para planificar su reparación u otra respuesta al riesgo.

Ejemplo 1: utilizar el software de seguimiento de problemas existente para registrar cada vulnerabilidad. Ejemplo 2: realizar cálculos de riesgo para cada vulnerabilidad basándose en estimaciones de su explotabilidad, el impacto potencial si se explota y cualquier otra característica relevante.

BSAFSS: VM.2 BSIMM: CMVM1.2, CMVM2.2 EO14028: 4e(iv), 4e(viii), 4e(ix) IEC62443: DM-2, DM-3 ISO30111: 7.1.4 NISTLABEL: 2.2.2.2 PCISSLC: 3.4, 4.2 SCAGILE: tarea operativa de seguridad 1, tareas que requieren la ayuda de expertos en seguridad 10 SP80053: SA-10, SA-15(7) SP800160: 3.3.8 SP800161: SA-15(7) SP800181: K0009, K0039, K0070, K0161, K0165; S0078

<!-- página 29 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias

RV.2.2: planificar y aplicar respuestas a los riesgos de vulnerabilidad.

Ejemplo 1: tomar una decisión basada en el riesgo sobre si se corregirá cada vulnerabilidad o si el riesgo se abordará por otros medios (por ejemplo, aceptación del riesgo, transferencia del riesgo), y priorizar las medidas que deban tomarse. Ejemplo 2: si aún no se dispone de una solución permanente para mitigar una vulnerabilidad, determine cómo se puede mitigar temporalmente la vulnerabilidad hasta que se disponga de la solución permanente, y añada esa solución temporal al plan. Ejemplo 3: desarrollar y publicar avisos de seguridad que proporcionen la información necesaria a los compradores de software, incluyendo descripciones de las vulnerabilidades, cómo encontrar instancias del software vulnerable y cómo solucionarlas (por ejemplo, dónde obtener parches y qué cambian los parches en el software; qué ajustes de configuración puede ser necesario cambiar; cómo se pueden implementar soluciones temporales). Ejemplo 4: entregar las correcciones a los adquirentes a través de un mecanismo de entrega automatizado y de confianza. Una única corrección podría abordar múltiples vulnerabilidades. Ejemplo 5: actualizar los registros de las decisiones de diseño, las respuestas a los riesgos y las excepciones aprobadas, según sea necesario. Consulte PW.1.2.

BSAFSS: VM.1-1, VM-2 BSIMM: CMVM2.1 EO14028: 4e(iv), 4e(vi), 4e(viii), 4e(ix) IEC62443: DM-4 ISO30111: 7.1.4, 7.1.5 NISTLABEL: 2.2.2.2 PCISSLC: 4.1, 4.2, 10.1 SCAGILE: tarea operativa de seguridad 2 SCFPSSD: solucionar la vulnerabilidad, identificar factores atenuantes o soluciones alternativas SCTPC: MITIGAR SP80053: SA-5, SA-10, SA-11, SA-15(7) SP800160: 3.3.8 SP800161: SA-5, SA-8, SA-10, SA-11, SA-15(7) SP800181: T0163, T0229, T0264; K0009, K0070

Analizar las vulnerabilidades para identificar sus causas (RV.3): ayudar a reducir la frecuencia de las vulnerabilidades en el futuro.

RV.3.1: analizar las vulnerabilidades identificadas para determinar sus causas profundas.

Ejemplo 1: registrar la causa principal de los problemas descubiertos. Ejemplo 2: registrar las lecciones aprendidas a través del análisis de causas principal en una wiki a la que los desarrolladores puedan acceder y en la que puedan realizar búsquedas.

BSAFSS: VM.2-1 BSIMM: CMVM3.1, CMVM3.2 EO14028: 4e(ix) IEC62443: DM-3 ISO30111: 7.1.4 OWASPSAMM: IM3-A PCISSLC: 4.2 SCFPSSD: comentarios sobre el ciclo de vida del desarrollo seguro SP800181: T0047, K0009, K0039, K0070, K0343

RV.3.2: analizar las causas fundamentales a lo largo del tiempo para identificar patrones, como una determinada práctica de codificación segura que no se sigue sistemáticamente.

Ejemplo 1: registrar las lecciones aprendidas a través del análisis de causas principales en una wiki a la que los desarrolladores puedan acceder y en la que puedan realizar búsquedas. Ejemplo 2: añadir mecanismos a la cadena de herramientas para detectar automáticamente futuras instancias de la causa principal. Ejemplo 3: actualizar los procesos manuales para detectar futuros casos de la causa principal.

BSAFSS: VM.2-1, PD.1-3 BSIMM: CP3.3, CMVM3.2 EO14028: 4e(ix) IEC62443: DM-4 ISO30111: 7.1.7 OWASPSAMM: IM3-B PCISSLC: 2.6, 4.2 SCFPSSD: comentarios sobre el ciclo de vida del desarrollo seguro SP800160: 3.3.8 SP800181: T0111, K0009, K0039, K0070, K0343

RV.3.3: revisar el software en busca de vulnerabilidades similares para erradicar una clase de vulnerabilidades, y corregirlas proactivamente en lugar de esperar informes externos.

Ejemplo 1: consulte PW.7 y PW.8. BSAFSS: VM.2 BSIMM: CR3.3, CMVM3.1 EO14028: 4e(iv), 4e(viii), 4e(ix) IEC62443: SI-1, DM-3, DM-4 ISO30111: 7.1.4 PCISSLC: 4.2 SP80053: SA-11 SP800161: SA-11 SP800181: SP-DEV-001, SP-DEV-002; K0009, K0039, K0070

RV.3.4: revisar el proceso SDLC y actualizarlo si procede para evitar (o reducir la probabilidad de) que la causa principal se repita en las actualizaciones del software o en el nuevo software que se cree.

Ejemplo 1: registrar las lecciones aprendidas a través del análisis de causas raíz en una wiki a la que los desarrolladores puedan acceder y en la que puedan realizar búsquedas. Ejemplo 2: planificar y aplicar cambios en las prácticas adecuadas del SDLC.

BSAFSS: PD.1-3 BSIMM: CP3.3, CMVM3.2 EO14028: 4e(ix) IEC62443: DM-6

<!-- página 30 -->

Prácticas Tareas Ejemplos de aplicación teórica Referencias ISO30111: 7.1.7 MSSDL: 2 PCISSLC: 2.6, 4.2 SCFPSSD: comentarios sobre el ciclo de vida del desarrollo seguro SP80053: SA-15 SP800161: SA-15 SP800181: K0009, K0039, K0070

<!-- página 31 -->

Referencias

[BSAFSS] BSA (2020) Marco de la BSA para un software seguro: Un nuevo enfoque

para asegurar el ciclo de vida del software, versión 1.1. Disponible en https://www.bsa.org/files/reports/bsa_framework_secure_software_update _2020.pdf

[BSIMM] Migues S, Erlikhman E, Ewers J, Nassery K (2021) BSIMM12 2021

Foundations Report. Disponible en https://www.bsimm.com/content/dam/bsimm/reports/bsimm12-foundations.pdf

[CNCFSSCP] Cloud Native Computing Foundation (2021) (Fundación para la

Computación Nativa en la Nube) Software Supply Chain Best Practices (Buenas prácticas en la cadena de suministro de software). Disponible en https://github.com/cncf/tag-security/tree/main/supply-chain-security/supply-chain-security-paper

[EO14028] Executive Order 14028 (2021) Improving the Nation's Cybersecurity

(Orden ejecutiva 14028 (2021) Mejora de la ciberseguridad de la nación). (La Casa Blanca, Washington, DC), DCPD-202100401, 12 de mayo de 2021. https://www.govinfo.gov/app/details/DCPD-202100401

[IDASOAR] Hong Fong EK, Wheeler D, Henninger A (2016) State-of-the-Art

Resources (SOAR) for Software Vulnerability Detection, Test, and Evaluation 2016. (Institute for Defense Analyses [IDA], Alexandria, VA), Documento IDA P-8005. Disponible en https://www.ida.org/research-and-publications/publications/all/s/st/stateoftheart-resources-soar-for-software-vulnerability-detection-test-and-evaluation-2016

[IEC62443] Comisión Electrotécnica Internacional (CEI), Seguridad para los sistemas

de automatización y control industrial - Parte 4-1: Secure product development lifecycle requirements (Requisitos del ciclo de vida del desarrollo de productos seguros), IEC 62443-4-1, 2018. Disponible en https://webstore.iec.ch/publication/33615

[IR7692] Waltermire DA, Scarfone KA, Casipe M (2011) Specification for the Open

Checklist Interactive Language (OCIL) Versión 2.0. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD), Informe Interinstitucional o Interno (IR) 7692 del NIST. https://doi.org/10.6028/NIST.IR.7692

[IR7864] LeMay E, Scarfone KA, Mell PM (2012) The Common Misuse Scoring

System (CMSS): Metrics for Software Feature Misuse Vulnerabilities (Métricas para vulnerabilidades de uso indebido de características de software). (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD), Informe Interinstitucional o Interno (IR) 7864 del NIST. https://doi.org/10.6028/NIST.IR.7864

<!-- página 32 -->

[IR8397] Black P, Guttman B, Okun V (2021) Guidelines on Minimum Standards

for Developer Verification of Software. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD), Informe Interinstitucional o Interno (IR) 8397 del NIST. https://doi.org/10.6028/NIST.IR.8397

[ISO27034] Organización Internacional de Normalización (ISO)/Comisión

Electrotécnica Internacional (CEI), Tecnología de la información - Técnicas de seguridad - Seguridad de las aplicaciones - Parte 1: Visión general y conceptos, ISO/IEC 27034-1:2011, 2011. Disponible en https://www.iso.org/standard/44378.html

[ISO29147] Organización Internacional de Normalización (ISO)/Comisión

Electrotécnica Internacional (CEI), Tecnología de la información - Técnicas de seguridad - Revelación de vulnerabilidades, ISO/IEC 29147:2018, 2018. Disponible en https://www.iso.org/standard/72311.html

[ISO30111] Organización Internacional de Normalización (ISO)/Comisión

Electrotécnica Internacional (CEI), Information technology - Security techniques - Vulnerability handling processes, ISO/IEC 30111:2019, 2019. Disponible en https://www.iso.org/standard/69725.html

[MSSDL] Microsoft (2021) Ciclo de vida del desarrollo de la seguridad. Disponible

en https://www.microsoft.com/en-us/securityengineering/sdl/

[NISTCSF] Instituto Nacional de Normas y Tecnología (2018) Marco para mejorar la

ciberseguridad de las infraestructuras críticas, versión 1.1. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD). https://doi.org/10.6028/NIST.CSWP.04162018

[NISTLABEL] Ogata M, Haney J, Merkel W, Phelps A (2022) Recommended Criteria for

Cybersecurity Labeling of Consumer Software. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD). Disponible en https://www.nist.gov/itl/executive-order-improving-nations-cybersecurity

[NTIASBOM] Administración Nacional de Telecomunicaciones e Información (NTIA)

(2021) The Minimum Elements For a Software Bill of Materials (SBOM). Disponible en https://www.ntia.doc.gov/report/2021/minimum-elements-software-bill-materials-sbom

[OWASPASVS] Open Web Application Security Project (Proyecto Abierto de Seguridad de

las Aplicaciones Web) (2021) OWASP Application Security Verification Standard 4.0.3. Disponible en https://github.com/OWASP/ASVS

[OWASPMASVS] Proyecto Abierto de Seguridad de las Aplicaciones Web (2021) OWASP

Mobile Application Security Verification Standard, Version 1.4.2. Disponible en https://github.com/OWASP/owasp-masvs/releases

<!-- página 33 -->

[OWASPSAMM] Open Web Application Security Project (Proyecto Abierto de Seguridad de

Aplicaciones Web) (2017) Modelo de Madurez de Aseguramiento de Software Versión 1.5. Disponible en https://www.owasp.org/index.php/OWASP_SAMM_Project

[OWASPSCVS] Proyecto Abierto de Seguridad de Aplicaciones Web (2020) Estándar de

Verificación de Componentes de Software OWASP, Versión 1.0. Disponible en https://github.com/OWASP/Software-Component-Verification-Standard

[PCISSLC] Payment Card Industry (PCI) Security Standards Council (2021) Secure

Software Lifecycle (Secure SLC) Requirements and Assessment Procedures Versión 1.1. Disponible en https://www.pcisecuritystandards.org/document_library?category=sware_s ec#results

[SCAGILE] Software Assurance Forum for Excellence in Code (2012) Practical

Security Stories and Security Tasks for Agile Development Environments. Disponible en http://www.safecode.org/publication/SAFECode_Agile_Dev_Security0712 .pdf

[SCFPSSD] Software Assurance Forum for Excellence in Code (2018) Prácticas

fundamentales para el desarrollo seguro de software: Elementos esenciales de un programa de ciclo de vida de desarrollo seguro, tercera edición. Disponible en https://safecode.org/wp-content/uploads/2018/03/SAFECode_Fundamental_Practices_for_Secure_ Software_Development_March_2018.pdf

[SCSIC] Software Assurance Forum for Excellence in Code (2010) Software

Integrity Controls: Un enfoque basado en la garantía para minimizar los riesgos en la cadena de suministro de software. Disponible en http://www.safecode.org/publication/SAFECode_Software_Integrity_Cont rols0610.pdf

[SCTPC] Software Assurance Forum for Excellence in Code (2017) Gestión de los

riesgos de seguridad inherentes al uso de componentes de terceros. Disponible en https://www.safecode.org/wp-content/uploads/2017/05/SAFECode_TPC_Whitepaper.pdf

[SCTTM] Foro de Garantía de Software para la Excelencia en el Código (2017)

Tactical Threat Modeling. Disponible en https://www.safecode.org/wp-content/uploads/2017/05/SAFECode_TM_Whitepaper.pdf

[SP80053] Joint Task Force (2020) Controles de seguridad y privacidad para sistemas

de información y organizaciones. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD), NIST Special Publication (SP) 800-53, Rev. 5. Incluye actualizaciones a partir del 10 de diciembre de 2020. https://doi.org/10.6028/NIST.SP.800-53r5

<!-- página 34 -->

[SP800160] Ross R, McEvilley M, Oren J (2016) Ingeniería de seguridad de sistemas: Consideraciones para un enfoque multidisciplinar en la ingeniería de sistemas seguros fiables. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD), NIST Special Publication (SP) 800-160, Volumen 1. Incluye actualizaciones a 21 de marzo de 2018. https://doi.org/10.6028/NIST.SP.800-160v1

[SP800161] Boyens J, Smith A, Bartol N, Winkler K, Holbrook A, Fallon M (2021) Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD), Segundo borrador de la Publicación Especial (SP) 800-161 del NIST, Rev. 1. https://doi.org/10.6028/NIST.SP.800-161r1-draft2

[SP800181] Newhouse W, Keith S, Scribner B, Witte G (2017) National Initiative for Cybersecurity Education (NICE) Cybersecurity Workforce Framework. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD), NIST Special Publication (SP) 800-181. https://doi.org/10.6028/NIST.SP.800-181

[SP800216] Schaffer K, Mell P, Trinh H (2021) Recommendations for Federal Vulnerability Disclosure Guidelines. (Instituto Nacional de Normas y Tecnología, Gaithersburg, MD), Borrador de la Publicación Especial (SP) 800-216 del NIST. https://doi.org/10.6028/NIST.SP.800-216-draft

<!-- página 35 -->

La SSDF y el Decreto 14028

La Orden Ejecutiva (OE) del Presidente sobre "Mejora de la Ciberseguridad de la Nación (Improving the Nation's Cybersecurity) (14028)" emitida el 12 de mayo de 2021 [EO14028], encargaba a múltiples agencias -incluido el NIST-la mejora de la ciberseguridad a través de una serie de iniciativas relacionadas con la seguridad y la integridad de la cadena de suministro de software.

La sección 4 de la OE ordenaba al NIST que solicitara aportes del sector privado, el mundo académico, las agencias gubernamentales y otros, y que identificara las normas, herramientas, mejores prácticas y otras directrices existentes o desarrollara otras nuevas para mejorar la seguridad de la cadena de suministro de software. Table 2 asigna las subsecciones de la Sección 4e de la OE a las prácticas y tareas de la SSDF que pueden ayudar a abordar cada subsección como parte de un enfoque basado en el riesgo.

Cuadro 2: prácticas de la SSDF correspondientes a la OE 14028 Subsecciones

OE 14028 Subsección

Prácticas y tareas del SSDF

4e(i)(A) PO.5.1

4e(i)(B) PO.5.1

4e(i)(C) PO.5.1, PO.5.2

4e(i)(D) PO.5.1

4e(i)(E) PO.5.2

4e(i)(F) PO.3.2, PO.3.3, PO.5.1, PO.5.2

4e(ii) PO.3.2, PO.3.3, PO.5.1, PO.5.2

4e(iii) PO.3.1, PO.3.2, PO.5.1, PO.5.2, PS.1.1, PS.2.1, PS.3.1, PW.4.1, PW.4.4

4e(iv) PO.4.1, PO.4.2, PS.1.1, PW.2.1, PW.4.4, PW.5.1, PW.6.1, PW.6.2, PW.7.1, PW.7.2, PW.8.2, PW.9.1, PW.9.2, RV.1.1, RV.1.2, RV.2.1, RV.2.2, RV.3.3

4e(v) PO.3.2, PO.3.3, PO.4.1, PO.4.2, PO.5.1, PO.5.2, PW.1.2, PW.2.1, PW.7.2, PW.8.2, RV.2.2

4e(vi) PO.1.3, PO.3.2, PO.5.1, PO.5.2, PS.3.1, PS.3.2, PW.4.1, PW.4.4, RV.1.1, RV.1.2

4e(vii) PS.3.2

4e(viii) RV.1.1, RV.1.2, RV.1.3, RV.2.1, RV.2.2, RV.3.3

4e(ix) Todas las prácticas y tareas coherentes con un enfoque basado en el riesgo

4e(x) PS.2.1, PS.3.1, PS.3.2, PW.4.1, PW.4.4

Coincidiendo con la publicación de este documento, el NIST también ha publicado orientaciones sobre el modo en que los productores de software y los adquirentes se pueden comunicar entre sí en relación con la certificación de conformidad con la OE 14028, sección 4e.

<!-- página 36 -->

Acrónimos

A continuación, se definen algunos acrónimos y abreviaturas utilizados en este documento.

BSIMM Construir la seguridad en el modelo de madurez CISQ Consorcio para la Calidad de la Información y el Software CNCF Fundación para la Computación Nativa en la Nube COTS Comercial CPS Sistema ciberfísico DevOps Desarrollo y operaciones EO Orden ejecutiva GOTS Sitio web oficial GSA Administración de Servicios Generales ICS Sistema de control industrial IDA Instituto de Análisis de Defensa IEC Comisión Electrotécnica Internacional IoT Internet de los objetos IR Informe interinstitucional o interno ISO Organización Internacional de Normalización ISPAB Junta Consultiva de Seguridad de la Información y Protección de la Intimidad TI Tecnologías de la información ITL Laboratorio de Tecnologías de la Información KPI Indicador clave de rendimiento KRI Indicador clave de riesgo MITA Alianza tecnológica y de imagen médica NAVSEA Mando del Sistema Naval NICE Iniciativa Nacional para la Educación en Ciberseguridad NIST Instituto Nacional de Normas y Tecnología NTIA Administración Nacional de Telecomunicaciones e Información OLIR Programa nacional de referencias informativas en línea OWASP Proyecto abierto de seguridad de las aplicaciones web PCI Industria de tarjetas de pago PSIRT Equipo de respuesta a incidentes de seguridad de productos SAFECode Foro de Garantía de Software para la Excelencia en el Código SAMM Modelo de madurez de la garantía del software SBOM Lista de materiales de software SDL [Microsoft] Ciclo de vida del desarrollo de la seguridad SDLC Ciclo de vida del desarrollo de software SEI Instituto de Ingeniería del Software

<!-- página 37 -->

SLC Ciclo de vida del software SOAR Recursos de última generación SSDF Marco de desarrollo de software seguro

<!-- página 38 -->

Registro de cambios

Este apéndice resume los cambios más destacados introducidos en el SSDF desde el SSDF original publicado en abril de 2020.

Esta versión (publicada en febrero de 2022)

• Tareas

o Suprimido PW.4.5 (fusionado con PW.4.4) • Ejemplos de aplicación teórica

o Se han añadido numerosos ejemplos sugeridos a través de comentarios públicos o Se ha añadido "Ejemplo X" al principio de cada ejemplo informativo teórico • Referencias

o Añadidos EO14028, NISTLABEL, SP800161, SP800216 o BSIMM, OWASPASVS, OWASPMASVS actualizados o Actualizado NISTDVS a IR8397 • Editorial

o Cambios menores de redacción en todo el documento o Se añaden las definiciones de "procedencia", "artefacto" y "prueba"

Borrador publicado en septiembre de 2021

• Prácticas

o Añadido PO.5 o Suprimido PW.3 (fusionado con PW.4) • Tareas

o Añadidos PO.1.2, PO.5.1, PO.5.2, PS.3.2, PW.1.2 o Trasladado PW.3.1 a PO.1.3; trasladado PW.3.2 a PW.4.5; trasladado PW.4.3 a PW.1.3 o Degradado PW.5.2 a un ejemplo PW.5.1 • Referencias

o Añadidos CNCFSSCP, IEC62443, ISO29147, ISO30111, NISTDVS, OWASPMASVS, OWASPSCVS o Actualizados BSAFSS, BSIMM, OWASPASVS, PCISSLC o Suprimido OWASPTEST • Convenciones de la tabla SSDF

o Identificadores retirados para prácticas y tareas eliminadas/movidas (PW.3, PW.3.1, PW.3.2, PW.4.3, y PW.5.2) o Se han añadido bordes coloreados y filas sombreadas para cada grupo de prácticas; las prácticas y tareas retiradas se indican mediante la falta de sombreado

<!-- página 39 -->

• Conversión del contenido de un libro blanco en un documento de la serie Publicación Especial 800 • Apéndice A añadido
