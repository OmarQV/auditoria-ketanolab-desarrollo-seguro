# COBIT 2019 marco de referencia -introduccion y metodologia

> Fuente: `COBIT 2019 marco de referencia -introduccion y metodologia.pdf` · 97 páginas · texto extraído del PDF original sin alterar su contenido.

<!-- página 1 -->

MARCO DE REFERENCIA

Introducción y Metodología

Copia Personal de: Dr. David Lanter

<!-- página 2 -->

Acerca de ISACA

Próximo a cumplir los 50 años, ISACA® (isaca.org) es una asociación global de ayudar a individuos y empresas a alcanzar el potencial positivo de la tecnología. mundo potencias tecnológicas de hoy y de ISACA proporciona a los profesionales con los conocimientos, las credenciales, la educación y la comunidad para avanzar en sus carreras y transformar sus organizaciones. ISACA aprovecha la experiencia de sus profesionales de medio millón se dedican en seguridad de la información y la cibernética, la gobernabilidad, la garantía, el riesgo y la innovación, así como su filial rendimiento de la empresa, CMMI Instituto, para ayudar a la innovación antelación a través de la tecnología. ISACA tiene una presencia en más de 188 países, incluyendo más de 217 capítulos y oficinas en los Estados Unidos y China.

Renuncia

ISACA ha diseñado y creado COBIT® 2019 Marco: Introducción y Metodología (el "trabajo") principalmente como un recurso educativo para gobierno de la empresa y la tecnología de la información (EGIT), la garantía, el riesgo y profesionales de la seguridad. ISACA no garantiza que el uso de cualquier parte del trabajo será asegurar un resultado exitoso. El trabajo no debe considerarse como incluyente de todas las informaciones apropiadas, procedimientos y ensayos o exclusiva de otra información, procedimientos y pruebas que estén razonablemente dirigidas a la obtención de los mismos resultados. Para determinar la conveniencia de cualquier información, procedimiento o prueba específica, gobierno de la empresa y la tecnología de la información (EGIT), garantía,

Derechos de autor © 2018 ISACA. Todos los derechos reservados. Para obtener instrucciones de uso, consultewww.isaca.org/COBITuse.

ISACA 1700 E. Golf Road, Suite 400 Schaumburg, IL 60173, EE.UU. Teléfono: +1.847.660.5505 Fax: +1.847.253.1755 En contacto con nosotros: W https://support.isaca.orgeb: www.isaca.org

Participar en los foros de ISACA en línea: https://engage.isaca.org/onlineforums

Gorjeo: http://twitter.com/ISACANews LinkedIn: http://linkd.in/ISACAOfficial Facebook: www.facebook.com/ISACAHQ Instagram: www.instagram.com/isacanews/

COBIT® 2019 Marco: Introducción y Metodología ISBN 978-1-60420-763-7

<!-- página 3 -->

IN MEMORIAM: JOHN Lainhart (1946-2018)

In Memoriam: John Lainhart (1946-2018)

Dedicada a John Lainhart, presidente de la Junta de ISACA 1984-1985. John jugó un papel decisivo en la creación del marco COBIT y más recientemente se desempeñó como presidente del grupo de trabajo de COBIT ® 2019, que culminó con la creación de esta obra. Durante sus cuatro décadas con ISACA, John participó en numerosos aspectos de la asociación, así como la celebración de ISACA CISA, CRISC, CISM y CGEIT certificaciones. John deja tras de sí un notable legado personal y profesional, y sus esfuerzos significativamente afectada ISACA.

<!-- página 4 -->

Página en blanco

<!-- página 5 -->

EXPRESIONES DE GRATITUD

Expresiones de gratitud

ISACA desea reconocer:

COBIT WRABAJAR Grupo (2017-2018) John Lainhart, Silla, CISA, CRISC, CISM, CGEIT, CIPP / G, CIPP / Estados Unidos, Grant Thornton, EE.UU. Matt Conboy, Cigna, EE.UU. Ron Saull, CGEIT, CSP, Great-West Lifeco y IGM Financiera (retirado), Canadá

Equipo de desarrollo Steven De Haes, Ph.D., Escuela de Administración de Amberes, Universidad de Amberes, Bélgica Matthias Goorden, PwC, Bélgica Stefanie Grijp, PwC, Bélgica Bart Peeters, PwC, Bélgica Geert Poels, Ph.D., Universidad de Gante, Bélgica Dirk Steuperaert, CISA, CRISC, CGEIT, en equilibrio, Bélgica

Los revisores expertos Sarah Ahmad Abedin, CISA, CRISC, CGEIT, Grant Thornton, EE.UU. Floris Ampe, CISA, CRISC, CGEIT, la CIA, ISO27000, PRINCE2, TOGAF, PwC, Bélgica Elisabeth Antonssen, Nordea Bank, Suecia Krzysztof Baczkiewicz, CHAMP, citām, la MECA, Transpectit, Polonia Christopher M. Ballister, CRISC, CISM, CGEIT, Grant Thornton, EE.UU. Gary Bannister, CGEIT, CGMA, FCMA, Austria Graciela Braga, CGEIT, Auditor y Asesor, Argentina Ricardo Bria, CISA, CRISC, CGEIT, COTO CICSA, Argentina Sushil Chatterji, CGEIT, Edutech Empresas, Singapur Peter T. Davis, CISA, CISM, CGEIT, COBIT 5 Evaluador, CISSP, CMA, CPA, PMI-RMP, PMP,

Peter Davis + Associates, Canadá James Doss, CISM, CGEIT, CEMAC, PMP, SSGB, TOGAF 9, ITvalueQuickStart.com, EE.UU. Yalcin Gerek, CISA, CRISC, CGEIT, Experto ITIL, Prince 2, ISO 20000LI, ISO27001LA, TAC AS., Turquía James L. oro, de oro Associates Consulting, EE.UU.

J. Winston Hayden, CISA, CISM, CRISC, CGEIT, Sudáfrica Jimmy

Heschl, CISA, CISM, CGEIT, Red Bull, Austria Jorge Hidalgo, CISA, CISM, CGEIT, Chile John Jasinski, CISA, CRISC, CISM, CGEIT, COBIT 5 Evaluador, CSM, CSPO, IT4IT-F, Experto ITIL, Lean

IT-F, MOF, SSBB, TOGAF-F, EE.UU.

Joanna Karczewska, CISA, Polonia Glenn Keaveny, CEH, CISSP, Grant Thornton, EE.UU. Eddy Khoo SK, CGEIT, Kuala Lumpur, Malasia Joao Souza Neto, CRISC, CGEIT, Universidad Católica de Brasilia, Brasil Tracey O'Brien, CISA, CISM, CGEIT, IBM Corp (retirado), EE.UU. Zachy Olorunojowon, CISA, CGEIT, PMP, BC Ministerio de Salud, Victoria, BC Canadá Opeyemi Onifade, CISA, CISM, CGEIT, BRMP, CISSP, ISO 27001LA, M.IoD, Afenoid Enterprise Limited, Nigeria Andre Pitkowski, CRISC, CGEIT, CRMA-IIA, OCTAVE, SM, APIT Consultoria de Informática Ltd., Brasil Dirk Reimers, Entco Deutschland GmbH, una compañía Micro Focus Steve Reznik, CISA, CRISC, ADP, LLC., EE.UU. Bruno Soares Horta, CISA, CRISC, CGEIT, PMP, GOVaaS - Asesores de Gobierno, as-a-Service, Portugal Dr. Katalin Szenes, Ph.D., CISA, CISM, CGEIT, CISSP, John von Neumann Facultad de

<!-- página 6 -->

Informática,

Universidad Obuda, Hungría

<!-- página 7 -->

Expresiones de gratitud (Cont.)

Los revisores expertos Peter Tessin, CISA, CRISC, CISM, CGEIT, Discover, EE.UU. Mark Thomas, CRISC, CGEIT, Escoute, EE.UU. John Thorp, CMC, ISP, PICT, La Red Thorp, Canadá Greet Volders, CGEIT, COBIT Evaluador, Voquals NV, Bélgica Markus Walter, CISA, CISM, CISSP, ITIL, PMP, TOGAF, PwC Singapur / Suiza David M. Williams, CISA, CAMS, Westpac, Nueva Zelanda Greg Witte, CISM, G2 Inc., EE.UU.

Consejo de Administración de ISACA Rob Clyde, CISM, Clyde Consulting LLC, EE.UU., Presidente Brennan Baybeck, CISA, CRISC, CISM, CISSP, Oracle Corporation, EE.UU., Vicepresidente Tracey Dedrick, ex Director de Riesgos con Hudson City Bancorp, EE.UU. Leonard Ong, CISA, CRISC, CISM, CGEIT, COBIT 5 Organismo de ejecución y Evaluador, CFE, CIPM,

CIPT, CISSP, CITBCM, CPP, CSSLP, GCFA, GCIA, GCIH, GSNA, ISSMP-ISSAP, PMP, Merck & Co., Inc., Singapur RV Raghu, CISA, CRISC, Versatilist Consulting India Pvt. Ltd., India Gabriela Reynaga, CISA, CRISC, COBIT 5 Fundación, GRCP, Holistics GRC, México Gregory Touhill, CISM, CISSP, Cyxtera Grupo Federal, EE.UU. Ted Wolff, CISA, Vanguard, Inc., EE.UU. Tichaona Zororo, CISA, CRISC, CISM, CGEIT, COBIT 5 Evaluador, CIA, CRMA, EGIT | Empresa de gobierno

de TI, África del Sur Theresa Grafenstine, CISA, CRISC, CGEIT, CGAP, CGMA, la CIA, CISSP, CPA, Deloitte & Touche LLP, EE.UU.,

Presidente de la Junta de ISACA, 2017-2018 Chris K. Dimitriadis, Ph.D., CISA, CRISC, CISM, INTRALOT, Grecia, Presidente de la Junta de ISACA, 2015-2017 Matt Loeb, CGEIT, CAE, FASAE, CEO, ISACA, EE.UU. Robert E Stroud (1965-2018), CRISC, CGEIT, XebiaLabs, Inc., EE.UU., ISACA Presidente de la Junta, 2014-2015

ISACA está profundamente triste por el fallecimiento de Robert E Stroud en septiembre de 2018.

<!-- página 9 -->

MESA CONTENIDO

MESA CONTENIDO

Lista de Figuras  ·  9

Capítulo 1. Introducción ·  11

1.1 Empresa de gobierno de la Información y Tecnología  · 11 1.2 Beneficios de la Tecnología de Información y Gobernancia · 11 1.3 COBIT como un Gobierno I & T Marco de referencia  ·  12 1.3.1 ¿Qué es COBIT y para qué sirve ¿No?  · 13 1.4 Esta estructura de Publicación  ·  14

Capítulo 2. Destinado Audiencia  ·  15

2.1 Gobierno Las partes interesadas  ·  15

Capítulo 3. COBIT principios ·  17

3.1 Introducción  ·  17 3.2 Seis Principios para un Gobierno Sistema  ·  17 3.3 Tres Principios para un Gobierno Marco de referencia  ·  18 3.4 COBIT® 2019 ·  18

Capítulo 4. Conceptos básicos: Sistema de gobierno y componentes ... 19

4.1 COBIT Visión general  ·  19 4.2 Gobierno y gestión objetivos  ·  20 4.3 Componentes del Gobierno Sistema ·  21 4.4 Atención áreas  ·  22 4.5 Diseño factores  ·  23 4.6 Metas cascada ·  28 4.6.1 Empresa Metas  · 29 4.6.2 Alineación Metas  · 30

Capítulo 5. Gobierno y Gestión de COBIT objetivos  ·  33

5.1 Propósito  ·  33

Capítulo 6. Gestión del Rendimiento en COBIT  ·  37

6.1 Definición  ·  37 6.2 Gestión del rendimiento de COBIT principios  ·  37 6.3 Gestión del rendimiento de COBIT Visión general ·  37 6.4 Administración del rendimiento de procesos  ·  38 6.4.1 Capacidad de procesamiento niveles  · 38 6.4.2 Proceso de calificación Ocupaciones  · 39 6.4.3 Madurez Área de enfoque niveles  · 39 6.5 La gestión de rendimiento de otros Sistema de gobierno componentes  ·  40 6.5.1 Gestión del rendimiento de la Organización estructuras  · 40 6.5.2 Gestión del rendimiento de la Información Artículos  · 41 6.5.3 Gestión del rendimiento de la Cultura y Comportamiento  · 43

Capítulo 7. Proyectos un Gobierno Tailored Sistema  ·  45

7.1 Impacto del Diseño factores  ·  45 7.2 Etapas y Pasos en el Diseño Proceso  ·  47

Capítulo 8. Ejecución de gobierno de la empresa ESO  ·  49

8.1 Guía de implementación de COBIT Propósito  ·  49 8.2 Implementación de COBIT Enfoque  ·  49

<!-- página 10 -->

8.2.1 Fase 1-¿Cuáles son los Los conductores?  ·  50 8.2.2 Fase 2: ¿Dónde estamos ¿Ahora?  ·  50 8.2.3 Fase 3 ¿Dónde Estamos Querer ¿Ser?  ·  51 8.2.4 Fase 4-lo que hay que ¿Hecho?  ·  51 8.2.5 Fase 5 ¿Cómo podemos llegar ¿Ahí?  ·  51 8.2.6 Fase 6-Cómo llegamos hasta ¿Ahí?  ·  51 8.2.7 Fase 7 ¿Cómo podemos mantener el impulso ¿Yendo?  ·  51 8.3 Relación entre COBIT® 2019 Guía de diseño y COBIT® 2019 Implementación Guía  ·  52

Capítulo 9. Introducción a COBIT: Hacer el Caso  ·  53

9.1 Negocio Caso  ·  53 9.2 Ejecutivo Resumen  ·  53 9.3 Fondo  ·  54 9.4 Negocio desafíos  ·  55 9.4.1 Análisis y Gap Gol  ·  55 9.4.2 Alternativas Considerado  ·  56 9.5 Propuesto Solución  ·  56 9.5.1 Fase 1. Pre planeado  ·  56 9.5.2 Fase 2. Programa Implementación  ·  57 9.5.3 Programa Alcance  ·  57 9.5.4 Metodología y programa Alineación  ·  57 9.5.5 Programa entregables  ·  58 9.5.6 Programa Riesgo  ·  58 9.5.7 Las partes interesadas  ·  59 9.5.8 Coste-beneficio Análisis  ·  59 9.5.9 Los desafíos y el éxito factores  ·  60

Capítulo 10. COBIT y Otros normas  ·  63

10.1 Estrella de guía Principio ·  63 10.2 Lista de Referenciado normas  ·  63

<!-- página 11 -->

LISTA DE FIGURAS

LISTA DE FIGURAS

Capítulo 1 Introducción Figura 1.1-El Contexto de gobierno de la empresa de la Información y Tecnología  ·  11

Audiencia Capítulo 2. Destinado Figura 2.1-COBIT Las partes interesadas  ·  15

Capítulo 3. Principios de COBIT Figura Sistema 3,1-Gobierno principios  ·  17 Figura Marco 3,2-Gobierno principios  ·  18

Capítulo 4. Conceptos básicos: Sistema de gobierno y Componentes Figura 4.1-COBIT Visión general  ·  19 Figura 4.2-COBIT Core Modelo  ·  21 Figura Componentes 4,3-COBIT de un Gobierno Sistema  ·  22 Figura 4.4-COBIT Diseño factores  ·  23 Figura 4.5-Empresa Diseño Estrategia Factor  ·  23 Figura 4.6-Enterprise Objetivos de Diseño Factor  ·  24 Figura 4.7-Factores de Riesgo Perfil Diseño (Riesgo IT Categorías)  ·  24 Figura 4.8-I & T Problemas relacionados con Diseño Factor  ·  25 Figura 4.9-Amenaza Diseño del paisaje Factor  ·  25 Figura 4.10-Cumplimiento de Requisitos de Diseño Factor  ·  26 Figura 4.11-Papel de diseño de TI Factor  ·  26 Figura 4.12-Sourcing Modelo de él diseño Factor  ·  26 Figura 4.13-IT Métodos implementación de diseño Factor  ·  27 Figura 4.14-adopción de tecnología Diseño de Estrategia Factor  ·  27 Figura 4.15-Empresa Diseño Tamaño Factor  ·  27 Figura Objetivos de 4,16-COBIT cascada  ·  28 Figura 4.17-Objetivos de Cascade: objetivos de la empresa y Métrica  ·  29 Figura 4.18-Objetivos de Cascade: Objetivos de alineación y Métrica  ·  30

Capítulo 5. Gobierno COBIT y Gestión Objetivos Figura 5.1-COBIT Core Modelo: gobierno y dirección y Objetivos Propósito  ·  33

Capítulo 6. Gestión del Rendimiento en COBIT Figura 6.1-Capability niveles  ·  38 Figura Niveles 6,2-capacidad de procesos  ·  39 Figura Niveles 6,3-madurez por Focus áreas  ·  40 Figura 6.4-Información Modelo de referencia: Criterios de calidad para Información  ·  42

Capítulo 7. Diseño de un Sistema de Gobierno Tailored Figura 7.1-Impacto de Diseño factores en un Gobierno y Gestión Sistema ·  45 Figura Diseño de Sistemas 7,2-Gobierno Flujo de Trabajo  ·  47

Capítulo 8. Implementación de la empresa de gobierno de TI Figura 8.1-COBIT carretera Implementación Mapa  ·  50 Figura Puntos 8,2-conexión entre Guía de diseño COBIT e Implementación COBIT Guía  ·  52

Capítulo 9. Introducción a COBIT: Los Argumentos Figura 9.1-Retos y acciones planificadas para Acme Sociedad  ·  60

<!-- página 12 -->

Página en blanco

<!-- página 13 -->

CAPÍTULO

1 INTRODUCCIÓ

N

Capítulo 1

Introducción

1.1 Gobierno de la empresa de Tecnología de Información y

A la vista de la transformación digital, información y tecnología (I + T) he vuelto crucial en el apoyo, la sostenibilidad y el crecimiento de las empresas. Anteriormente, juntas de gobierno (consejos de administración) y la alta dirección podría delegar, ignorar o evitar decisiones relacionadas con el T I &. En la mayoría de los sectores e industrias, tales actitudes están mal aconsejado. la creación de valor para los accionistas (es decir, la obtención de beneficios a un coste óptimo de los recursos, mientras que la optimización de riesgo) a menudo es impulsado por un alto grado de digitalización en los nuevos modelos de negocio, procesos eficientes, innovación exitosa, etc. empresas digitalizados son cada vez más dependientes I & T para la supervivencia y el crecimiento.

Dada la centralidad de I & T para la gestión del riesgo empresarial y la generación de valor, un enfoque específico en gobierno de la empresa y la tecnología de la información (EGIT) ha surgido en los últimos tres decenios. EGIT es una parte integral de la gestión empresarial. Se ejerce por la junta que supervisa la definición e implementación de procesos, estructuras y mecanismos relacionales en la organización que permiten a las empresas y personas que se ejecute sus responsabilidades en apoyo de la alineación del negocio / TI y la creación de valor de negocio de I & T-habilitado inversiones de negocios (Figura 1.1).

Figura 1.1-El contexto de gobierno de la empresa de Tecnología de Información y

Empresa Negocios / TI Valor gobierno de las ESO Alineación Creación

Fuente: De Haes, Steven; W. Van Grembergen; Gobierno de la empresa de tecnología de la información: El logro de alineación y valor, Con COBIT 5, 2Dakota del Norte ed, Springer International Publishing, Suiza, 2015, https:. //www.springer.com/us/book/9783319145464

gobierno de la empresa de la información y la tecnología es compleja y multifacética. No hay una bala de plata (o forma ideal) para diseñar, implementar y mantener EGIT efectiva dentro de una organización. Como tal, los miembros de los órganos ejecutivos y altos directivos suelen tener que adaptar sus medidas EGIT y aplicación a su propio contexto y necesidades específicas. También deben estar dispuestos a aceptar una mayor responsabilidad para la I & T y conducir una mentalidad y una cultura diferentes para la entrega de valor a partir de I & T.

1.2 Beneficios de la Administración de la Información y Tecnología

Fundamentalmente, EGIT se ocupa de la entrega de valor de transformación digital y la mitigación de riesgo de negocio que resulta de la transformación digital. Más en concreto, tres resultados principales se pueden esperar después de la adopción exitosa de EGIT:

 la realización de beneficios-Este consiste en la creación de valor para la empresa a través de I & T, el

mantenimiento y el aumento de valor derivado de I & T existente1 inversiones, y la eliminación de las iniciativas de TI y los activos que no están creando valor suficiente. El principio básico del valor de I & T son la entrega de

<!-- página 14 -->

servicios y soluciones adecuadas a los fines, a tiempo

1 A lo largo de este texto, se utiliza para referirse al departamento de organización con la responsabilidad principal de la tecnología. I & T como se utiliza en este texto se refiere a toda la información de la empresa genera, procesa y utiliza para lograr sus objetivos, así como la tecnología para apoyar que toda la empresa.

<!-- página 15 -->

y dentro del presupuesto, que generan los beneficios financieros y no financieros previstos. El valor que entrega I & T debe estar alineado directamente con los valores sobre los que se centra el negocio. valor de TI también se debe medir de una manera que muestra el impacto y la contribución de las inversiones a través de TI en el proceso de creación de valor de la empresa.

 optimización de riesgo-Este supone abordar el riesgo de negocio asociado con el uso, propiedad, operación, la

participación, la influencia y la adopción de I & T dentro de una empresa. riesgo de negocio relacionado T-I y se compone de eventos relacionados con la I & T que potencialmente podrían afectar el negocio. Mientras que la entrega de valor se centra en la creación de valor, la gestión de riesgos se centra en la conservación de su valor. La gestión de los riesgos relacionados con el T I y debe integrarse dentro del enfoque de gestión de riesgos de la empresa para asegurar un enfoque de TI de la empresa. También se debe medir de una manera que muestra el impacto y las contribuciones de la optimización de riesgo de negocio relacionado T-I y en la preservación de valor.

 optimización de recursos-Este asegura que las capacidades adecuadas están en su lugar para ejecutar el plan

estratégico y se proporcionan recursos suficientes, adecuados y eficaces. La optimización de recursos asegura que se proporciona una infraestructura de TI integrada y económica, se introduce una nueva tecnología como es requerido por el negocio, y sistemas obsoletos están actualizadas o reemplazadas. Porque reconoce la importancia de las personas, además de hardware y software, que se centra en proporcionar la formación, la promoción de la retención y la garantía de la competencia del personal clave de TI. Un recurso importante es la explotación de los datos de los datos y la información, y la información y de obtener un valor óptimo es otro elemento clave de la optimización de recursos.

El alineamiento estratégico y la medición del rendimiento son de suma importancia y se aplican en general a todas las actividades para asegurar que los objetivos relacionados con el T I y están alineados con los objetivos de la empresa.

En un gran estudio de caso de una compañía aérea internacional, los beneficios de EGIT se demostró que incluyen: costos de continuidad relacionados con la TI inferior, aumentó posibilitadas por TI la capacidad de innovación, una mayor alineación entre las inversiones digitales y objetivos de negocio y la estrategia, el aumento de la confianza entre el negocio y TI, y un cambio hacia un "valor de mentalidad" en torno a assets.2 digitales

La investigación ha demostrado que las empresas con enfoques mal diseñados o adoptados a EGIT obtienen peores resultados en la alineación de I & T estrategias y procesos de negocio y. Como resultado, este tipo de empresas son mucho menos propensos a alcanzar sus estrategias de negocio previstos y darse cuenta del valor de negocios que esperan de transformation.3 digitales

A partir de esto, está claro que el gobierno tiene que ser entendido y aplicado mucho más allá de la interpretación a menudo encontrados (es decir, estrecho) sugerido por el gobierno, riesgo y cumplimiento acrónimo (GRC). El propio acrónimo GRC implícitamente sugiere que el cumplimiento y el riesgo relacionado representan el espectro de la gobernabilidad.

1.3 COBIT como un marco de gobernanza I & T

Con los años, los marcos de mejores prácticas se han desarrollado y promovido para ayudar en el proceso de comprender, diseñar e implementar EGIT. COBIT® 2019 se basa en e integra más de 25 años de desarrollo en este campo, no sólo la incorporación de nuevos puntos de vista de la ciencia, sino también hacer operativo estas ideas como prácticas.

Desde su fundación en la comunidad de auditoría de TI, COBIT ha desarrollado en un marco de gobierno y administración de E & T más amplio e integral y continua para establecerse como un marco generalmente aceptado para I & T gobierno.

2 De Haes, S .; W. Van Grembergen; Empresa de Gobierno de TI: El logro de alineación y valor, Con COBIT 5, Springer International Publishing,

<!-- página 16 -->

Suiza, 2ª ed. 2015,https://www.springer.com/us/book/9783319145464

3 De Haes, Steven; A. Joshi; W. Van Grembergen; "Estado y de impacto de la gobernabilidad de TI de las empresas en las Organizaciones: principales conclusiones de un estudio internacional," ISACA® diario, Vol. 4, 2015,https://www.isaca.org/Journal/archives/2015/Volume-4/Pages/state-and-impact-of-governance-of-enterprise-it-en-organizations.aspx. Ver también op cit De Haes y Van Grembergen.

12

<!-- página 17 -->

CAPÍTULO

1 INTRODUCCIÓ

N

1.3.1 ¿Qué es COBIT y lo que no es así?

Antes de describir el marco COBIT actualizada, es importante explicar lo que COBIT es y no es:

COBIT es un marco para el gobierno y la gestión de la información empresarial y la tecnología, 4 dirigido a toda la empresa. La empresa I & T significa toda la tecnología y el procesamiento de información de la empresa pone en marcha para lograr sus objetivos, independientemente del lugar en que esto sucede en la empresa. En otras palabras, la empresa I & T no se limita al departamento de TI de una organización, pero sin duda lo incluye.

El marco COBIT hace una clara distinción entre gobierno y gestión. Estas dos disciplinas abarcan diferentes actividades, requieren diferentes estructuras organizativas y sirven para diferentes propósitos.

 Gobernancia asegura que:

 Se evalúan los interesados necesidades, condiciones y opciones para determinar equilibrada y consensuada sobre los

objetivos de la empresa.

 La dirección se establece mediante el establecimiento de prioridades y la toma de decisiones.

 El rendimiento y el cumplimiento son monitoreados en contra dirección y objetivos acordados en.

En la mayoría de las empresas, la gobernabilidad global es la responsabilidad del consejo de administración, bajo el liderazgo del presidente. responsabilidades de gobierno específicos pueden delegarse a estructuras organizativas especiales en un nivel apropiado, sobre todo en las empresas más grandes y complejos.

 administración planes, construye, carreras y actividades de monitores, en alineación con la dirección

establecida por el órgano de gobierno, para lograr los objetivos de la empresa.

En la mayoría de las empresas, la gestión es responsabilidad de la dirección ejecutiva, bajo la dirección del director ejecutivo (CEO).

COBIT define los componentes para construir y mantener un sistema de gobierno: procesos, estructuras organizativas, políticas y procedimientos, flujos de información, la cultura y los comportamientos, habilidades y infrastructure.5

COBIT define los factores de diseño que deben ser considerados por la empresa para construir un sistema de gobierno que mejor se adapta.

COBIT abarca cuestiones de gestión de gobierno mediante la agrupación de los componentes relevantes en los objetivos de gobierno y de gestión que se pueden administrar a los niveles de capacidad requeridas.

Varios conceptos erróneos acerca de COBIT deben ser disipados:

 COBIT no es una descripción completa de todo el entorno de TI de una empresa.

 COBIT no es un marco para organizar los procesos de negocio.

 COBIT no es un (IT) marco técnico para gestionar toda la tecnología.

 COBIT no hace u ordenar las decisiones relacionados con TI. No va a decidir cuál es la mejor estrategia de TI es,

cuál es la mejor arquitectura es, o cuánto puede o debe costar. Más bien, COBIT define todos los componentes que describen lo que se deben tomar decisiones, y cómo y por quién se debe tomar.

<!-- página 18 -->

4 A lo largo de esta publicación, las referencias al "marco para la gobernabilidad de TI" implican la totalidad de esta descripción.

5 Estos componentes se denominan facilitadores en COBIT® 5.

<!-- página 19 -->

1.4 Estructura de esta publicación

El resto de esta publicación contiene los siguientes capítulos:

 Capítulo 2 analiza el público objetivo de COBIT.

 Capítulo 3 explica los principios de los sistemas de gobierno para I & T, y los principios para marcos de

buen gobierno.

 Capítulo 4 se explican los conceptos básicos y la terminología de COBIT® 2019, incluyendo el modelo COBIT

básico actualizado con sus 40 objetivos de gobierno y de gestión.

 Capítulo 5 profundiza en los objetivos 40 de gobierno y gestión.

 Capítulo 6 se explica cómo la supervisión del rendimiento de COBIT® 2019 es concebido y, en particular, cómo

Capability Maturity Model Integration (CMMI®) Se introducen niveles de capacidad, inspirada.

 Capítulo 7 contiene una breve introducción y visión general del flujo de trabajo del COBIT® 2019 Guía de diseño.

 El capítulo 8 contiene una breve introducción y visión general del COBIT® 2019 Guía de implementación.

 Capítulo 9 contiene un ejemplo detallado para ilustrar lo que en el caso de la adopción e implementación de

COBIT en una empresa.

 Capítulo 10 enumera las normas, marcos y reglamentos que se han utilizado durante el desarrollo de COBIT®

2019.

<!-- página 20 -->

PÚBLICO CAPÍTULO 2 PREVISTO

Capitulo 2 Público

objetivo

2.1Governance Las partes interesadas

El público objetivo de COBIT es las partes interesadas para EGIT y, por extensión, las partes interesadas para la gestión empresarial. Estos grupos de interés y los beneficios que pueden obtener de COBIT se muestran en la figura 2.1.

Figura 2.1-COBIT partes

interesadas Tenedor de

Beneficio de

COBIT Partes interesadas internas Juntas Proporciona información detallada sobre la forma de obtener el valor de la utilización de I & T y explica las responsabilidades relevantes la

apuestas

Dirección Ejecutiva Proporciona orientación sobre cómo organizar y supervisar el rendimiento de I & T en toda la empresa

Gerentes de negocios Ayuda a entender cómo obtener las soluciones empresas I & T requieren y la mejor manera de explotar las nuevas tecnologías para las nuevas oportunidades estratégicas Los administradores de TI Proporciona orientación sobre la mejor manera de construir y estructurar el departamento de TI, gestionar el rendimiento de TI, ejecute un e fi ciente y el funcionamiento efectivo de TI, controlar los costes de TI, alinear la estrategia de TI con las prioridades de negocio, etc. Los proveedores de aseguramiento Ayuda a administrar la dependencia de los proveedores de servicios externos, obtener la garantía sobre ella, y garantizar la existencia de un sistema de fi ciente y efectiva de los controles internos e

Gestión de riesgos Ayuda a asegurar la identificación y la gestión de todos los riesgos relacionados con la TI

Interesados externos reguladores Ayuda a asegurar la empresa cumple con las normas y reglamentos aplicables y cuenta con el sistema de gobierno adecuado para gestionar y mantener el cumplimiento

Compañeros de negocio Ayuda a asegurar que las operaciones de un socio de negocios son seguras y confiables y cumplir con las reglas y regulaciones aplicables

proveedores de TI Ayuda a asegurar que las operaciones de un proveedor de TI son seguros, fiables y cumplir con las reglas y regulaciones aplicables

Un cierto nivel de experiencia y un profundo conocimiento de la empresa están obligados a beneficiarse del marco COBIT. Tal experiencia y conocimiento permiten a los usuarios personalizar la guía -que central de COBIT es de carácter genérico, en la medida y enfocadas orientación para la empresa, teniendo en cuenta el contexto de la empresa.

El público objetivo incluye a los responsables durante todo el ciclo de vida de la solución de gobierno, desde el diseño hasta la ejecución de la garantía. De hecho, los proveedores de aseguramiento pueden aplicar la lógica y el flujo de trabajo desarrollado en esta publicación para crear un programa de garantía también acreditado por la empresa.

<!-- página 21 -->

Página en blanco

dieciséis

<!-- página 22 -->

PRINCIPIO S CAPÍTULO 3

COBIT

Capítulo 3

Principios de COBIT

3.1 Introducción

COBIT® 2019 fue desarrollado en base a dos conjuntos de principios:

 Principios que describen los requisitos básicos de un sistema de gobierno para la información de la empresa y la tecnología

 Principios para un marco de gobernabilidad que se pueden utilizar para construir un sistema de gobierno para la empresa

3.2 Seis Principios para un Sistema de Gobierno

Los seis principios de un sistema de gobierno son (figura 3.1):

1. Cada empresa necesita un sistema de gobierno para satisfacer las necesidades de los interesados y para generar valor a partir de la utilización de I & T. Valor refleja un equilibrio entre los beneficios, riesgos y recursos, y las empresas necesitan un sistema de estrategia y gobierno accionable para darse cuenta de este valor.

2. Un sistema de gobierno de la empresa I & T se construye a partir de una serie de componentes que pueden ser de diferentes tipos y que el trabajo en conjunto de una manera holística.

3. Un sistema de gobierno debe ser dinámico. Esto significa que cada vez que uno o más de los factores de diseño se cambian (por ejemplo, un cambio en la estrategia o la tecnología), el impacto de estos cambios en el sistema EGIT debe ser considerado. Una visión dinámica de EGIT conducirá hacia un sistema EGIT viable y con garantía de futuro.

4. Un sistema de gobierno debe distinguir claramente entre las actividades y estructuras de gobierno y de gestión.

5. Un sistema de gobierno debe adaptarse a las necesidades de la empresa, utilizando un conjunto de factores de diseño como parámetros para personalizar y dar prioridad a los componentes del sistema de gobierno.

6. Un sistema de gobierno debe cubrir el extremo a extremo de la empresa, centrándose no sólo en la función de TI, sino en toda la tecnología y el procesamiento de la información de la empresa pone en marcha para lograr sus objetivos, sin tener en cuenta cuando el tratamiento se encuentra en la empresa.6

Figura Principios del sistema 3,1-gobierno

1. Proporcionar a los

grupos de interés

3. Gobierno

dinámico

2. Enfoque Integral

Valor

Sistema

4. Gobierno diferente de la gestión

5. A medida

de Empresa

6. End-to-End

de Gobierno

Sistema

Necesariamente

<!-- página 23 -->

6 Huygh, T .; S. De Haes; "Uso del Modelo del Sistema Viable para estudiarlo Dinámica de Gobierno: Evidencia de un estudio de caso único", Actas de la 51S t Hawaii Conferencia Internacional sobre Ciencias de Sistemas, 2018, https://scholarspace.manoa.hawaii.edu/bitstream/10125/50501/1/paper0614.pdf

<!-- página 24 -->

3.3 Tres Principios para un Marco de Gobierno

Los tres principios para un marco de gobierno son (figura 3.2):

1. Un marco de gobierno debe basarse en un modelo conceptual, la identificación de los componentes y

las relaciones entre los componentes clave, para maximizar la coherencia y permitir la automatización.

2. Un marco de gobierno debe ser abierto y flexible. Debe permitir la adición de nuevos contenidos y la capacidad

para hacer frente a los nuevos problemas de la manera más flexible, manteniendo al mismo tiempo la integridad y consistencia.

3. Un marco de gobierno debe alinearse a las principales relacionados con las normas, marcos y regulaciones pertinentes.

Figura Principios Marco 3,2-gobierno

1. Basado

en Conceptua

2. abierta y

flexible

3. alineadas

con los

3.4 COBIT® 2019

COBIT® 2019 mejora en las versiones anteriores de COBIT en las siguientes áreas:

 Flexibilidad y apertura-La definición y uso de factores de diseño permiten COBIT a ser adaptado para una

mejor alineación con contexto particular de un usuario. La arquitectura abierta COBIT permite la adición de nuevas áreas de enfoque (ver sección 4.4) o la modificación de las existentes, sin consecuencias directas para la estructura y el contenido del modelo central de COBIT.

 Vigencia y pertinencia-El modelo de COBIT es compatible con la referencia y la alineación de los conceptos

procedentes de otras fuentes (por ejemplo, los últimos estándares de TI y las regulaciones de cumplimiento).

 aplicación prescriptiva-Modelos como COBIT pueden ser descriptivos y prescriptivos. El modelo conceptual

COBIT se construye y se presentó de manera que su instanciación (es decir, la aplicación de los componentes de gobierno COBIT adaptados) se percibe como una prescripción para un sistema de gobierno de TI a medida.

 La gestión del rendimiento de TI-La estructura del modelo de gestión del rendimiento de COBIT está integrado

en el modelo conceptual. Los conceptos de madurez y de capacidad se introducen para una mejor alineación con CMMI.

orientación de COBIT utiliza el gobierno términos de la información empresarial y la tecnología, gobierno de la empresa y la tecnología de la información, la gestión de las TI y gobierno de TI de manera intercambiable.

<!-- página 26 -->

CAPÍTULO 4 conceptos básicos: SISTEMA DE GOBIERNO Y COMPONENTES

Capítulo 4 Conceptos básicos: Sistema de gobierno y Componentes

4.1 COBIT general

La familia de productos COBIT® 2019 está diseñada para la personalización y de composición abierta. Las siguientes publicaciones están disponibles en la actualidad: 7

 COBIT® 2019 Marco: Introducción y Metodología introduce los conceptos clave de COBIT® 2019.

 COBIT® 2019: Marco de Administración y Gobierno Objetivos describe exhaustivamente los objetivos de

gobierno y gestión 40 centrales, los procesos contenidos en el mismo, y otros componentes relacionados. Esta guía también hace referencia a otras normas y marcos.

 COBIT® 2019 Guía de Diseño: Diseño de una solución de gestión de la información y la Tecnología explora

los factores de diseño que pueden influir en la gobernabilidad e incluye un flujo de trabajo para la planificación de un sistema de gobierno a medida para la empresa.

 COBIT® 2019 Guía de implementación: La implementación y optimización de una solución de gestión de la

información y la Tecnología representa una evolución del COBIT® 5 Aplicación orientar y desarrolla una hoja de ruta para la mejora continua de gobierno. Se puede utilizar en combinación con el COBIT® 2019 Guía de diseño.

Figura 4.1 muestra la descripción de alto nivel de COBIT ® 2019 e ilustra cómo diferentes publicaciones dentro del conjunto cubren diferentes aspectos.

Figura 4.1-COBIT general

• estrategia de la empresa

• objetivos de la empresa

• Tamaño de las empresas

• Papel de las TI

• modelo de aprovisionamiento de

TI

• Requisitos de conformidad

Las entradas a COBIT® 2019

COBIT® 2019

• Etcétera

COBIT Core

COBIT 5

Referencia Modelo de gobierno

los factores de diseño

Sistema de gobierno de la empresa, realizada

y gestión Objetivos

Normas, marcos, reglamentos ED M0 1-E nsur ed

ED M0 2 -E ns ur ed ED M0 3 -E ns ur ed ED M0 4 -E ns ur ed ED M0 5-E nsur ed

T enedor de

be nefi cios D eliver yR isk Mejor a m ient o OR es o ur c e n or t e

apuest as ptim iz at io C o m pr om i so

específicamente para Información y

Go b er n a nci a

Ajust e m ar co y m ant enimient o Comunidad Contribución Y O&

A P O 0 2 g e st i o na d a p or A P O 0 3 g e st io n a d a p or

A P O 0 4 g e st io n a d a p or A P O 0 5 g e st io n a d a p or A P O 0 6 g e st io n a d a p or A P O 0 7 G e st i o na d a p or E nt er pr i s e S t r at e gy I n n o v at io n C ar t er a pr e s u p u est o y l os c o st o s d e R e c ur so s H u m a n os

A r quit e ct ur a

Tecnología

nt m ar co AP O 01 gest ionada por

T Ma nag em e

A P O 0 9 g e st i o na d a p or

A P O 1 0 g e st io n a d a p or A P O 1 1 g e st io n a d a p or A P O 1 2 g e st io n a d a p or A P O 1 3 g e st io n a d a p or A P O 1 4 - S er vi ci o g est i o n a d o

Lo s v e nd e d or es a c uer d o s Q u alit yR is k S egur id ad D at o s

Area de enfoque

AP O 0 8 ge st iona da

por r ela cio nes

B A I 0 2 ge st io na d a por B A I 0 3 -G est io n ar B A I 0 4 -G est io n ar r e B A I 0 5 g est io n ad a p or

B AI 0 7 gest ion ad a

por

R eq uisit os I dS ol ut ion s n dis p oni bilid a d or g a niz at iv a B A I 0 6 Ge st io na d a p or A c ca m biar lo n d e nt ific at io D efi ni ció n y C a p a ciu d a d C am biar C a m bi a ac e p-u n a

➢ los objetivos de

y B uil dT r a nsit io ni ng

B AI 0 1 gest ion ad a

por pr o gr a m a s

gobierno y de gestión de prioridad ➢ orientación

• SME

• Seguridad

• Riesgo

B A I 0 9 g est i o n a d a p or B A I 1 0 g e st io n a d a p or

ME A 0 3-E l cum plim ie nt o de

B A I 1 1 G est i o n a d a p or A ct iv o s P r oy e ct os d e c o nfi g ur a ci ó n

los r equisit os

ext er no s Gest ion a do

B AI 0 8 gest ion ad a

por C o n oci m ie nt o

Gar ant í a

• DevOps

específica de las áreas de enfoque ➢ capacidad de

D S S 0 2 g est i o n a d a p or

D S S 0 5 g est i o n a d a p or D S S 0 6 g est i o n a d a p or

D S S 0 3 g e st io n a d a p or D S S 0 4 g e st io n a d a p or

S oli cit u d e s d e S er vi ci o pr o bl e m a s d e co nt i n ui d a d d e S e g ur id a d P r B usi n e ssr ol s y incid ent es S er vici os OC E S O C o nt

ME A 0 4 - G est i o n a d o

• Etcétera

DS S 0 1 Oper a cio ne

s gest io na da por

objetivo y orientación de gestión del rendimiento

COBIT® 2019 Marco: Introducción y Metodología

COBIT® 2019 Guía de implementación: Implementación y

COBIT publicacione s principales

COBIT® 2019 Guía de diseño: Diseño de una solución de gestión de la

COBIT® 2019 Marco:

Objetivos de Administración y

Optimización de una solución de

información y la Tecnología

gestión de la información y la

Gobierno

Tecnología

7 En el momento de publicación de este COBIT® 2019 Marco: Introducción y Metodología título, títulos adicionales están previstas para el COBIT® 2019

<!-- página 27 -->

familia de productos, pero aún no liberado.

<!-- página 28 -->

El contenido identificado como áreas de enfoque en la figura 4.1 contendrá una guía más detallada sobre themes.8 específica

COBIT® 2019 se basa en COBIT® 5 y otras fuentes autorizadas. COBIT está alineada a una serie de normas y marcos relacionados. La lista de estas normas se incluye en el Capítulo 10. El análisis de las normas relacionadas y la alineación de COBIT a ellos posición establecida de COBIT subyacen de ser el paraguas marco de gobierno I & T.

En el futuro, COBIT llamará a su comunidad de usuarios de proponer actualizaciones de contenido, para ser aplicado como contribuciones controlados sobre una base continua, para mantener COBIT al día con los últimos avances y evoluciones.

Las siguientes secciones explican los conceptos clave y términos utilizados en COBIT® 2019.

4.2 Objetivos de Administración y Gobierno

Para obtener información y tecnología para contribuir a los objetivos de la empresa, se debe lograr una serie de objetivos de gobierno y de gestión. conceptos básicos relacionados con los objetivos de gobierno y de gestión son:

 Un gobierno o de gestión objetivo siempre se refiere a un proceso (con un nombre idéntico o similar) y una

serie de componentes relacionados de otros tipos para ayudar a lograr el objetivo.

 Un objetivo de gobierno se refiere a un proceso de gobierno (representado en el fondo azul oscuro en la figura

4.2), mientras que un objetivo de gestión se refiere a un proceso de gestión (representado en el fondo azul más claro en la figura 4.2). Juntas y la dirección ejecutiva son generalmente responsables de los procesos de gobierno, mientras que los procesos de gestión son el dominio de dirección y mandos intermedios.

Los objetivos de gobierno y de gestión en COBIT se agrupan en cinco dominios. Los dominios tienen nombres con los verbos que expresan el propósito y las áreas de actividad del objetivo contenido en ellas clave:

 los objetivos de gobierno se agrupan en el dominio Evaluar, directa y Monitor (EDM). En este dominio, el

órgano de gobierno evalúa opciones estratégicas, dirige la alta dirección sobre las opciones estratégicas elegidas y el seguimiento del cumplimiento de la estrategia.

 objetivos de gestión se agrupan en cuatro dominios:

 Alinear, Planificar y Organizar (APO) se refiere a la organización general, la estrategia y las actividades de apoyo para la I &

T.

 Construir, adquirir e implementar (BAI) trata a la definición, adquisición e implementación de soluciones de I

& T y su integración en los procesos de negocio.

 Entregar, Servicio y soporte (DSS) se refiere a la entrega operativa y el apoyo de servicios de I & T, incluida

la seguridad.

 Monitor, Evaluar y valorar (MEA) de supervisión del rendimiento direcciones y la conformidad de I & T con

los objetivos de rendimiento internos, objetivos de control interno y los requisitos externos.

8 Varias de estas guías de contenido de área de enfoque ya están en preparación; se han previsto otros. El conjunto de guías de área de enfoque es de

<!-- página 29 -->

composición abierta y seguirá evolucionando. Para obtener la información más reciente sobre las publicaciones disponibles en la actualidad y en proyecto y otros contenidos, por favor visitewww.isaca.org/cobit.

20

<!-- página 30 -->

CAPÍTULO 4 conceptos básicos: SISTEMA DE GOBIERNO Y COMPONENTES

Figura 4.2-COBIT Modelo Core

EDM01-Ensured

EDM04Optimizac ión de recursos

EDM05-Ensured

Gobernancia

EDM02Beneficios

EDM03Optimizaci

Stakeholder Engagement

Ajuste marco

-Ensured

ón de Riesgos -

-Ensured

Entrega

Ensured

y mantenimiento

APO01gestionada por

APO05gestionada por

APO07Recursos

Gestión de I & T

APO02gestionada por APO03gestionada por Estrategia Empresa Arquitectura

APO04Innovación

APO06gestionada por la cartera Presupuesto y Costos

Humanos gestionada por

Marco de referencia MEA01gestionada por

gestionada por

rendimiento y

conformidad

Vigilancia APO08gestionada por

APO09gestionada por

relaciones

APO11Calidad gestionada por

APO14Los datos

APO10gestionada por Servicio

APO12gestionada por

gestionada por

acuerdos Vendedores

APO13gestionada por RiskSecurity

MEA02gestionada por Sistema de Interior BAI01gestionada por Controlar

BAI07Gestionada

BAI02gestionada por BAI03gestionada por requisitos IdSolutions n

programas

BAI04Disponibilid

por cambio de TI Aceptación y

ad y capacidad gestionada por

BAI05gestionada por BAI06gestionada por Organizativo Cambia Cambio

Definición entificatio y Construir

Transición

MEA03-El cumplimiento Gestionado Con

BAI08El

conocimiento gestionada por

BAI09gestionada por BAI10gestionada

BAI11gestionada

Externo requisitos

por Bienes Configuración

por proyectos

DSS01Operaciones

DSS02gestionada por DSS03gestionada por Servicio Peticiones Problemas e incidentes

gestionada por MEA04-

Aseguramie nto Gestionado

DSS04gestionada

DSS05gestionada por DSS06gestionada por Seguridad Negocio ServicesProcess controles

por Continuidad

4.3 Componentes del Sistema de gobierno

Para satisfacer los objetivos de gobierno y de gestión, cada empresa tiene que establecer, sastre y mantener un sistema de gobierno construido a partir de una serie de componentes.

 Los componentes son factores que, individual y colectivamente, contribuyen a las buenas operaciones del

sistema de gobierno de la empresa más de I & T.

 Componentes interactúan entre sí, resultando en un sistema de gobierno holístico para I & T.

 Los componentes pueden ser de diferentes tipos. Los más conocidos son los procesos. Sin embargo, los

componentes de un sistema de gobierno también incluyen estructuras de organización; Policias y procedimientos; elementos de información; la cultura y el comportamiento; destrezas y competencias; y los servicios, la infraestructura y las aplicaciones (Figura 4.3).

 procesos describir un conjunto organizado de prácticas y actividades para lograr ciertos objetivos y producir un

conjunto de productos que apoyan el logro de los objetivos generales relacionados con TI.

 Estructuras organizacionales son las entidades clave en la toma de decisiones en una empresa.

 Principios, políticas y marcos convertir las reacciones deseado en una guía práctica para la gestión

del día a día.

 Información es un fenómeno generalizado en toda una organización e incluye toda la información producida y

utilizada por la empresa. COBIT se centra en la información requerida para el funcionamiento eficaz del sistema de gobierno de la empresa.

<!-- página 31 -->

 Cultura, la ética y el comportamiento de los individuos y de las empresas a menudo se subestiman como

factores en el éxito de las actividades de gobierno y gestión.

 Personas, habilidades y competencias son necesarios para la buena ejecución de las decisiones, acciones

correctivas y finalización con éxito de todas las actividades.

 Servicios, infraestructura y aplicaciones incluir la infraestructura, la tecnología y las aplicaciones que

proporcionan la empresa con el sistema de gobierno para el procesamiento de E & T.

Figura Componentes 4,3-COBIT de un sistema de gobierno

procesos

Servicios, Infraestruct

Estructuras

ura y Aplicacione

organizacion

l

Sistema de

gobierno Los talentos

Principios,

y com

políticas, procedimie

t peten

Información Cultura, Ética

y Comportami

Componentes de todo tipo pueden ser genéricos o pueden ser variantes de componentes genéricos:

 Genérico componentes se describen en el modelo de núcleo COBIT (véase la figura 4.2) y aplicar en

principio a cualquier situación. Sin embargo, son de carácter genérico y por lo general necesitan personalización antes de ser prácticamente implementado.

 variantes se basan en componentes genéricos, pero están diseñados para un propósito o contexto específico

dentro de un área de interés (por ejemplo, para la seguridad de la información, DevOps, un reglamento en particular).

4.4 Atención áreas

Un área de enfoque describe un tema determinado gobierno, dominio o tema que puede ser dirigida por un conjunto de objetivos de gobierno y de gestión y sus componentes. Ejemplos de áreas de enfoque incluyen: pequeñas y medianas empresas, seguridad cibernética, transformación digital, computación en la nube, privacidad y áreas DevOps.9 foco puede contener una combinación de componentes de gobierno genéricos y variantes.

9 DevOps ejemplifica tanto una variante componente y un área de enfoque. ¿Por qué? DevOps es un tema actual en el mercado y sin duda requiere una orientación específica, por lo que es un área de enfoque. DevOps incluye una serie de objetivos de gobierno y gestión genéricas del modelo COBIT núcleo, junto con un número de variantes de los procesos de desarrollo-, operational-y derivadas del seguimiento y estructuras de organización.

<!-- página 33 -->

CAPÍTULO 4 conceptos básicos: SISTEMA DE GOBIERNO Y COMPONENTES

El número de áreas de enfoque es prácticamente ilimitada. Eso es lo que hace COBIT composición abierta. áreas nuevas de enfoque se pueden añadir como necesarios o expertos en la materia como tema y practicantes contribuyen al modelo COBIT de composición abierta.

4.5 los factores de diseño

Los factores de diseño son factores que pueden influir en el diseño del sistema de gobierno de una empresa y posicionarlo para el éxito en el uso de I & T.

Los impactos potenciales factores de diseño pueden tener sobre el sistema de gobierno se indican en el apartado 7.1. Más información y una guía detallada sobre cómo utilizar los factores de diseño para el diseño de un sistema de gobierno se pueden encontrar en la Guía de diseño COBIT® 2019.

Los factores de diseño incluyen cualquier combinación de los siguientes (figura 4.4):

Figura 4.4-COBIT los factores de

di ñ

la empresa Estrategia

Objetivos de

I & T

panorama de amenazas

Perfil de

empresarial

Problemas relacionado s

riesgo

ESO Métodos de

Modelo

Estrategia de

Requisitos de conformidad

Tamaño de las

Papel de

de abasteci

adopción de

empresas

ejecución

tecnología

las TI

miento

de TI

Factores futuros

1. estrategia de la empresa-Enterprises pueden tener diferentes estrategias, que pueden ser expresadas como uno o

más de los arquetipos mostrados en la figura 4.5. Generalmente, las organizaciones tienen una estrategia primaria y, a lo sumo, una estrategia secundaria.

Figura 4.5-Estrategia de empresa Factor de Diseño estrategia Arquetipo Explicación Crecimiento / Adquisición La empresa tiene un enfoque en el crecimiento (ingresos).10 Innovación / Diferenciación La empresa tiene un enfoque en la oferta de productos diferentes y / o innovadores y servicios a sus clientes.11

El liderazgo en costos La empresa tiene un enfoque en la minimización de costes a corto plazo.12 Servicio cliente / Estabilidad La empresa tiene un enfoque en la prestación de servicios estable y orientada al cliente.13

10 Se corresponde con el buscador de oro en la tipología Miles de nieve. Consulte "Miles y tipología de Defensa, Prospector, analizador, y el reactor, de la nieve" biblioteca electrónica,

https://ebrary.net/3737/management/miles_snows_typology_defender_prospector_analyzer_reactor.

11 Ver Reeves, Martin; Claire Amor, Philipp Tillmanns, "su estrategia necesita una estrategia", Harvard Business Review, septiembre de 2012, https://hbr.org/2012/09/your-strategy-needs-a-strategy, En relación específicamente visionario y dar forma.

<!-- página 34 -->

12 Se corresponde con el liderazgo en costes; ver Universidad de Cambridge, "Estrategias competitivas genéricas de Porter (formas de competir)," Institute for Manufacturing (IFM) Política de Gestión de la Tecnología,https://www.ifm.eng.cam.ac.uk/research/dstools/porters-generic-competitive-strategies/. También corresponde a la excelencia operativa; ver Treacy, Michael; Fred Wiersema, "La intimidad de los clientes y otras disciplinas de valor", Harvard Business Review, Enero / febrero de 1993, https://hbr.org/1993/01/customer-intimacy-and-other-value-disciplines

13 Se corresponde con los defensores de la tipología Miles de nieve. Ver op cit "Miles y Snow Tipología de Defensa, Prospector, analizador, y el reactor."

<!-- página 35 -->

2. objetivos de la empresa el apoyo a la estrategia de la estrategia-Empresa de la empresa se realiza mediante el

logro de (un conjunto de) objetivos de la empresa. Estos objetivos se definen en el marco COBIT, estructurado a lo largo de las dimensiones cuadro de mando integral (BSC), e incluyen los elementos mostrados en la figura 4.6.

Figura 4.6-Enterprise Objetivos de factor de diseño Referencia Balanced Scorecard (BSC) Dimensión Objetivo de la empresa EG01 Financiero Cartera de productos y servicios competitivos EG02 Financiero riesgo de negocio gestionado EG03 Financiero El cumplimiento de las leyes y regulaciones externas EG04 Financiero Calidad de la información financiera EG05 Cliente cultura de servicio orientado al cliente EG06 Cliente continuidad de negocios de servicio y la disponibilidad EG07 Cliente Calidad de la información de gestión EG08 Interno La optimización de la funcionalidad de procesos de negocios internos EG09 Interno Optimización de los costes de procesos de negocio EG10 Interno las habilidades del personal, la motivación y la productividad EG11 Interno El cumplimiento de las políticas internas eg12 Crecimiento programas de transformación digital administrada EG13 Crecimiento La innovación de productos y el negocio

Sección 4.6 incluye más información sobre la cascada de los objetivos de COBIT, que es la elaboración detallada de este factor de diseño.

3. Perfil de riesgo de la empresa y temas de actualidad en relación con I & T-El perfil de riesgo identifica el tipo

de I & T-riesgo relacionado con la cual la empresa se expone actualmente e indica qué áreas de riesgo están excediendo el nivel de riesgo. Las categorías de riesgo14 que aparece en la figura 4.7 merecen consideración.

Figura 4.7-Factores de Riesgo Perfil Diseño (Categorías de riesgo de TI)

Referencia Categoría de

riesgo 1 TI toma de decisiones de inversión, la cartera de definición y mantenimiento 2 gestión de ciclo de vida del programa y los proyectos 3 costos de TI y supervisión 4 experiencia en TI, habilidades y comportamientos 5 / Arquitectura de TI de la empresa 6 TI incidentes de la infraestructura de operación 7 acciones no autorizadas 8 problemas de adopción / uso de software 9 incidentes de hardware 10 Los fallos de software 11 ataques lógicos (piratería, malware, etc.) 12 incidentes de terceros / distribuidor 13 Incumplimiento 14 Los temas geopolíticos 15 Acción industrial dieciséis Actos de la naturaleza 17 la innovación basada en la tecnología 18 Ambiental 19 La gestión de datos e información

<!-- página 36 -->

14 Modificado de ISACA, La Guía de Riesgos de TI Practitioner, EE.UU., 2009 24

<!-- página 37 -->

CAPÍTULO 4 conceptos básicos: SISTEMA DE GOBIERNO Y COMPONENTES

4. I & T relacionada cuestiones-Un método relacionado para una evaluación de riesgos I & T para la empresa es

tener en cuenta que he temas relacionados y T se enfrenta actualmente, o, en otras palabras, lo que los riesgos relacionados con T I y se ha materializado. La más común de estas cuestiones15 incluir los de la figura 4.8.

Figura 4.8-I & T-Relacionada Problemas Factor de Diseño Referencia Descripción

UNA La frustración entre las distintas entidades a través de la organización debido a una percepción de baja contribución al valor de negocio

segundo La frustración entre los departamentos de la empresa (es decir, el cliente de TI) y el departamento de TI debido iniciativas fallidas o una percepción de baja contribución al valor de negocio

do Significantes incidentes relacionados con las TI, tales como la pérdida de datos, las brechas de seguridad, el fracaso del proyecto y la aplicación errores, vinculadas a ella

re problemas de prestación de servicios por el proveedor externo de TI (s) mi Fracasos para cumplir con los requisitos reglamentarios o contractuales relacionados con TI F hallazgos de auditoría fi regulares u otros informes de evaluación sobre los malos resultados de TI o reportado la calidad de TI o problemas de servicio

sol gasto en TI oculta y pícaro sustancial, es decir, que el gasto de los departamentos usuarios fuera del control de los mecanismos normales de decisiones de inversión de TI y presupuestos aprobados

H Duplicaciones o superposiciones entre las diversas iniciativas, u otras formas de desperdicio de recursos yo Insu fi ciente los recursos de TI, el personal con habilidades inadecuadas o el agotamiento del personal / insatisfacción J IT-habilitado cambios o proyectos con frecuencia no cumplir con las necesidades del negocio y entregado tarde o más presupuesto

K Renuencia de los miembros de la junta, ejecutivos o altos directivos a mantener relaciones con él, o una falta de patrocinio empresarial comprometida para TI

L Complejo modelo operativo de TI y / o decisión clara los mecanismos de decisiones relacionadas con las TI METRO Excesivamente alto costo de la misma norte obstruido aplicación o no de nuevas iniciativas o innovaciones causada por la TI actual arquitectura y sistemas

O Brecha entre negocio y conocimiento técnico, lo que lleva a los usuarios de negocios e información y / o especialistas en tecnología que hablan diferentes idiomas

PAG números regulares con la calidad de datos e integración de datos a través de diversas fuentes Q Alto nivel de computación de usuario final, la creación de (entre otros problemas) la falta de supervisión y calidad control sobre las aplicaciones que se están desarrollando y ponen en funcionamiento R departamentos de la empresa de aplicar sus propias soluciones de información con poca o ninguna participación de el departamento de TI de la empresadieciséis

S El desconocimiento y / o incumplimiento de las regulaciones de privacidad T Incapacidad para explotar las nuevas tecnologías o la innovación con I & T

5. panorama de las amenazas-El panorama de amenazas bajo las cuales opera la empresa se pueden clasificar como se muestra

en Figura 4.9.

Figura 4.9-panorama de amenazas Diseño Factor panorama de amenazas Explicación Normal La empresa está operando bajo las que se consideran normales amenaza los niveles.

Alto Debido a su situación geopolítica, sector industrial o particular, per fi l, el la empresa está operando en un entorno de alta amenaza.

<!-- página 38 -->

15 Véase también la sección 3.3.1 dolor típico de puntos, en ISACA, COBIT® 2019 Guía de implementación: La implementación y optimización de una solución de gestión de la información y la Tecnología, EE.UU., 2018.

dieciséis Este problema está relacionado con la computación de usuario final, que a menudo se debe a la insatisfacción con las soluciones y servicios de TI.

<!-- página 39 -->

6. Requisitos de conformidad-Los requisitos de cumplimiento a los que la empresa está sujeto pueden ser

clasificados de acuerdo a las categorías enumeradas en la figura 4.10.

Figura 4.10-Cumplimiento de requisitos de diseño Factor Entorno regulatorio Explicación Los bajos requisitos de cumplimiento La empresa está sujeta a un conjunto mínimo de requisitos de cumplimiento regulares que son más bajos que el promedio.

los requisitos de cumplimiento normales La empresa está sujeta a una serie de requisitos de cumplimiento que regulares son comunes en diferentes industrias.

requisitos de cumplimiento elevados La empresa está sujeta a los requisitos de cumplimiento más altos de lo normal, lo más a menudo relacionados con el sector de la industria o de las condiciones geopolíticas.

7. Papel de las TI-El papel de las TI para la empresa puede clasificarse como se indica en la figura 4.11.

Figura 4.11-Papel de TI Factor de Diseño

Papel de

11 Explicación

yoT17

Apoyo No es crucial para el funcionamiento y la continuidad de los procesos de negocio y los servicios, ni por su innovación.

Fábrica Cuando falla, hay un impacto inmediato sobre el funcionamiento y la continuidad de los procesos y servicios de oficina. Sin embargo, no es visto como un controlador para innovar procesos y servicios de oficina.

Giro de vuelta Se ve como motor de la innovación en los procesos y servicios de oficina. En este momento, sin embargo, no hay una dependencia crítica de TI para la ejecución actual y la continuidad de los procesos y servicios de oficina. Estratégico Es crítico para ambos corriendo e innovador negocio de la organización procesos y servicios.

8. modelo de aprovisionamiento de TI-El modelo de abastecimiento de la empresa adopta puede ser clasificado como se muestra

en la figura 4.12.

Figura 4.12-Sourcing Modelo de TI Factor de Diseño Modelo de abastecimiento

Explicación

La externalización Las llamadas de la empresa a los servicios de un tercero para proporcionar servicios de TI.

Nube La empresa maximiza el uso de la nube de TI proporcionar servicios a sus usuarios.

Insourced La empresa ofrece a su propio personal y los servicios de TI. Híbrido Se aplica un modelo mixto, que combina los otros tres modelos en diferentes grados.

17 Las funciones incluidas en esta tabla se toman de McFarlan, F. Warren; James L. McKenney; Philip Pyburn; "La información Archipiélago-trazar una ruta", Harvard Business Review, enero de 1993, https://hbr.org/1983/01/the-information-archipelago-plotting-a-course.

<!-- página 41 -->

CAPÍTULO 4 conceptos básicos: SISTEMA DE GOBIERNO Y COMPONENTES

9. Métodos de implementación de TI-Los métodos de la empresa adopta pueden clasificarse como se indica en la figura 4.13.

Figura 4.13-IT Implementación Métodos Factor Diseño Método de implementación de TI Explicación Ágil La empresa utiliza métodos ágiles de desarrollo de trabajo para su desarrollo de software.

DevOps La empresa utiliza DevOps métodos para la construcción de software que trabajan, despliegue y las operaciones.

Tradicional La empresa utiliza un enfoque más clásico al desarrollo de software (Cascada) y separa el desarrollo de software de operaciones.

Híbrido La empresa utiliza una mezcla de implementación de TI tradicional y moderna, a menudo referido como "bimodal de TI."

10. estrategia de adopción de la tecnología-La estrategia de adopción de la tecnología se puede clasificar como se indica en la

figura 4.14.

Figura 4.14-Tecnología Adopción Estrategia Factor de Diseño Estrategia de adopción de tecnología Explicación Primer motor La empresa adopta generalmente las nuevas tecnologías tan pronto como sea posible y trata de ganar fi ventaja de primer motor.

Seguidor La empresa normalmente espera a que las nuevas tecnologías se conviertan en la corriente principal y probado antes de adoptarlas.

adoptante lento La empresa es muy tarde con la adopción de nuevas tecnologías.

11. Tamaño de las empresas-dos categorías, como se muestra en la figura 4.15, se identifican para el

diseño del sistema de gobierno de una empresa.18

Figura 4.15-Empresa Tamaño Factor de diseño Tamaño de las

Explicación

empresas

de las grandes empresas (por defecto) Empresa con más de 250 empleados a tiempo completo (ETC) Pequeña y mediana empresa Empresa con 50 a 250 ETC

<!-- página 42 -->

18 Microempresas, es decir, las empresas con menos de 50 miembros del personal, no se consideran en esta publicación.

<!-- página 43 -->

4.6 objetivos de la cascada

necesidades de los interesados tienen que transformarse en la estrategia de acciones concretas de una empresa. La cascada de metas (figura 4.16) es compatible con los objetivos de la empresa, que es uno de los factores clave en el diseño de un sistema de gobierno. Es compatible con la priorización de los objetivos de gestión basado en la priorización de los objetivos de la empresa.

Figura 4.16-COBIT Objetivos de Cascade

Los conductores

y partes interesadas Necesaria

mente

Empresa

Metas

cascada de

Alineación

Metas

cascada de

Objetivos de Administraci

ón y Gobierno

cascada de

Los objetivos apoya en cascada más traducción de los objetivos de la empresa en prioridades para los objetivos de alineación. La cascada de objetivos se ha actualizado a fondo en COBIT® 2019:

 objetivos de la empresa se han consolidado, reducido, actualizado y aclarado.

 objetivos de alineación hacen hincapié en la alineación de todos los esfuerzos de TI con los objetivos de negocio.19

Este término actualizada también busca evitar el malentendido frecuente que estos objetivos indican los objetivos puramente internos del departamento de TI dentro de una empresa. Como objetivos de la empresa, los objetivos de alineación se han consolidado, reducido, actualizado y aclarado cuando sea necesario.

19 objetivos de alineación fueron llamados relacionados con TI goles en COBIT 5.

<!-- página 45 -->

CAPÍTULO 4 conceptos básicos: SISTEMA DE GOBIERNO Y COMPONENTES

4.6.1 Objetivos de la empresa

Las partes interesadas necesita en cascada a los objetivos de la empresa. Figura 4.17 muestra el conjunto de 13 objetivos de la empresa junto con un número de acompañar ejemplo métricas.

Figura 4.17-Objetivos de Cascade: objetivos de la empresa y métricas Referenci a

BSC Dimensión Objetivo de la

Ejemplo Métrica

empresa

EG01 Financiero Cartera de competitividad productos y servicios

 Por ciento de los productos y servicios que cumplan

o superen las metas de ingresos y / o participación en el mercado  Por ciento de los productos y servicios que cumplan

o superen los objetivos de satisfacción del cliente  Por ciento de los productos y servicios que proporcionan

competitiva ventaja

 Tiempo de salida al mercado de nuevos productos y

servicios EG02 Financiero riesgo de negocio

 Por ciento de los objetivos de negocio críticos y

servicios objeto de la evaluación de riesgos  Relación de incidentes significativos que no fueron

gestionado

identificados en evaluaciones de riesgo en comparación con el total de incidentes

 frecuencia apropiada de actualización de riesgo per fi l de

EG03 Financiero El cumplimiento de externa leyes y regulaciones

 Costo de incumplimiento de las normas, incluidos los

asentamientos y fi nes  Número de problemas de incumplimiento normativo

causando comentario público o publicidad negativa  Número de asuntos de incumplimiento observadas por los

reguladores o las autoridades de supervisión  Número de problemas de incumplimiento reglamentarias

relativas a acuerdos contractuales con los socios de negocios

EG04 Financiero Calidad de financiera información

 encuesta de satisfacción de los actores clave en

cuanto a la transparencia, la comprensión y la exactitud de la información financiera de la empresa  Costo de la falta de cumplimiento de reglamentación con

financiar relacionada reglamentos

EG05 Cliente servicio orientado al cliente cultura

 Número de interrupciones en el servicio al cliente  Por ciento de los accionistas de la empresa satis fi có que

el cliente la prestación de servicios cumple con los niveles acordados  Número de quejas de los clientes

 Tendencia de los resultados de la encuesta de

satisfacción del cliente EG06 Cliente la continuidad del servicio de negocio y la disponibilidad

 Número de servicio al cliente o de procesos de

negocio interrupciones que causan incidentes signi fi cativas  coste empresarial de incidentes  Número de horas de procesamiento de negocio

perdido debido a la interrupciones no planificadas del servicio  Porcentaje de quejas en función de los objetivos de

disponibilidad Service-cometidos EG07 Cliente Calidad de la gestión información

 Grado de satisfacción bordo y la dirección ejecutiva con

información para la toma de decisiones  Número de incidentes causados por incorrecto de la

empresa decisiones basadas en información inexacta  Es hora de proporcionar información de apoyo para permitir

efectiva decisiones de negocio

 Oportunidad de la información de gestión

<!-- página 46 -->

Figura 4.17-Objetivos de Cascade: objetivos de la empresa y métricas (Cont.) Referenci a

BSC Dimensión Objetivo de la empresa

Ejemplo Métrica

EG08 Interno Optimización de los internos funcionalidad de procesos de negocio

 Los niveles de satisfacción de directorio y la gerencia

ejecutiva con capacidades de proceso de negocio  Los niveles de satisfacción de los clientes con

capacidades de prestación de servicios  Los niveles de satisfacción de los proveedores

con capacidades de la cadena de suministro

EG09 Interno La optimización de los negocios los costes del proceso

 Relación entre los niveles de servicio en comparación con

los costos logrado  Los niveles de satisfacción de directorio y la gerencia

ejecutiva con los costos de procesamiento de negocios EG10 Interno las habilidades del personal, la motivación y la productividad

 La productividad del personal en comparación con los

puntos de referencia  Nivel de satisfacción de los interesados con la experiencia

personal y la habilidades  Porcentaje de personal cuyas competencias son insu

fi ciente en relación con las competencias necesarias para sus funciones

 Porcentaje de personal satis fi cada EG11 Interno El cumplimiento de interior políticas

 Número de incidentes relacionados con el incumplimiento de

la política

 Por ciento de los grupos de interés que entienden las

políticas  Por ciento de apoyo de las políticas estándares efectivos y

prácticas laborales eg12 Crecimiento programas de transformación digital administrada

 Número de programas a tiempo y dentro del presupuesto

 Porcentaje de partes interesadas satis fi ed con la

ejecución del programa

 Por ciento de los programas de transformación de negocio

detuvo  Por ciento de los programas de transformación de negocios

con regularidad actualizaciones de estado reportados EG13 Crecimiento Producto y negocio innovación

 Nivel de conocimiento y comprensión de los

negocios oportunidades de innovación  satisfacción de los interesados con los niveles de

producto y experiencia innovación y las ideas  Número de iniciativas de productos y servicios

aprobados como resultado de las ideas innovadoras

4.6.2 Objetivos de alineación

objetivos de la empresa en cascada a los objetivos de alineación. Figura 4.18 contiene el conjunto de objetivos de alineación y ejemplos de métricas.

Figura 4.18-Objetivos de Cascade: Objetivos de alineación y métricas Referenci a

BSC de TI Dimensión

la alineación de objetivos

Métrica

AG01 Financiero I & T cumplimiento y apoyo para el cumplimiento de negocios con las leyes y regulaciones externas

 Costo de la falta de cumplimiento de TI, incluyendo los

asentamientos y las multas, y el impacto de la pérdida de reputación  Número de problemas de incumplimiento relacionados con

TI reportados a la junta o causar el comentario público o vergüenza  Número de problemas de incumplimiento contractual

relativa a acuerdos con los proveedores de servicios de TI

<!-- página 47 -->

AG02 Financiero Gestión de los riesgos relacionados con el T I &

 frecuencia apropiada de actualización de riesgo per fi l de  Por ciento de las evaluaciones de riesgo de la

empresa, incluyendo I & T-riesgos relacionados  Número de signi fi cativo I & incidentes relacionados-T que

no eran identificados en una evaluación del riesgo

30

<!-- página 48 -->

CAPÍTULO 4 conceptos básicos: SISTEMA DE GOBIERNO Y COMPONENTES

Figura 4.18-Objetivos de Cascade: Objetivos de alineación y métricas (Cont.) Referenci a

BSC de TI Dimensión

la alineación de objetivos

Métrica

AG03 Financiero Realizadas bene fi cios de I & T-permitido cartera de inversiones y servicios

 Por ciento de las inversiones posibilitadas por T I y para

que se cobró bene fi cios en el caso de negocio que cumpla o sobrepase  Porcentaje de servicios de I & T para el que espera

beneficios (como se indica en los acuerdos de nivel de servicio) se realizan AG04 Financiero Calidad de la tecnología relacionada información financiera

 La satisfacción de las partes interesadas clave en

relación con el nivel de transparencia, la comprensión y la exactitud de la información financiera de TI fi  Porcentaje de servicios de I & T con de fi nido y

aprobado los costes operativos y los beneficios esperados AG05 Cliente Prestación de servicios de I & T en línea con los requerimientos del negocio

 Por ciento de los accionistas de la empresa satis fi có

que la entrega de servicios cumple con los niveles de servicio de acuerdo  Número de interrupciones del negocio debido a un

servicio de TI incidentes  El porcentaje de usuarios satisfechos ed con la

calidad de la prestación de servicios de TI AG06 Cliente Agilidad a su vez los requisitos de negocio en soluciones operativas

 Nivel de satisfacción de los ejecutivos de negocios

con él es la capacidad de respuesta a las nuevas exigencias  el tiempo de salida al mercado promedio para nuevos

servicios relacionados-T y I & aplicaciones  Tiempo medio para encender los objetivos

estratégicos de I & T en una iniciativa acordada y aprobada  El número de procesos críticos de negocio soportados por

arriba-a-infraestructura de fecha y aplicaciones AG07 Interno Seguridad de la información, infraestructura de procesamiento y aplicaciones, y la privacidad

 Número de Con incidentes confidencialidad que causan la

pérdida fi nanciera, interrupción del negocio o la vergüenza pública  Número de incidentes que causan la pérdida

disponibilidad fi nanciera, interrupción del negocio o la vergüenza pública  Número de incidentes de integridad que causan la

pérdida financiera fi, interrupción del negocio o la vergüenza pública AG08 Interno Facilitar y apoyar los procesos de negocio mediante la integración de aplicaciones y tecnología

 Tiempo para ejecutar los servicios o procesos de negocio  Número de programas de negocios habilitados para T I

y retrasados o incurrir en gastos adicionales debido a la integración de la tecnología cuestiones  Número de cambios en los procesos de negocio que

necesitan ser retrasado o reelaborado debido a problemas de integración tecnológica  Número de aplicaciones o infraestructuras críticas

operando en silos y no integrada

AG09 Interno La entrega de programas en el tiempo, sobre los requisitos presupuestarios y de reuniones y estándares de calidad

 Número de programas / proyectos a tiempo y dentro del

presupuesto  Número de programas que requieren retrabajo signi fi

cativo debido a defectos de calidad  Por ciento de los interesados satisfechos con los

programas / proyectos calidad AG10 Interno Calidad de la gestión de I & T información

 Nivel de satisfacción de los usuarios con la calidad y la

puntualidad y la disponibilidad de información de gestión relacionados con ciencia y que, teniendo en cuenta los recursos disponibles  Relación y el alcance de las decisiones empresariales

erróneas en el que errónea o no está disponible la información relacionada I &-T fue un factor clave

 Porcentaje de criterios de calidad de reunión de

información

<!-- página 49 -->

Figura 4.18-Objetivos de Cascade: Objetivos de alineación y métricas (Cont.) Referenci a

BSC de TI Dimensión

la alineación de objetivos

Métrica

AG11 Interno I & T cumplimiento interno políticas

 Número de incidentes relacionados con el

incumplimiento de IT políticas relacionadas  Número de excepciones a las políticas internas

 Frecuencia de actualización y revisión de la política

AG12 El aprendizaje y la Crecimiento

personal competente y motivado con la comprensión mutua de la tecnología y los negocios

 Por ciento de la gente de negocios I & T-inteligentes (es

decir, los que tienen los conocimientos necesarios y la comprensión de I & T para guiar, dirigir, innovar y ver las oportunidades de I & T por su dominio de la experiencia)  Por ciento de la gente de TI-negocio inteligente (es decir, los

que tienen la conocimiento y comprensión de los dominios de negocio relevantes para guiar, dirigir, innovar y ver las oportunidades de I & T para el dominio de negocio) requerido  Número o porcentaje de personas de negocios con la

tecnología experiencia administrativa

GE13 El aprendizaje y la Crecimiento

El conocimiento, la experiencia y iniciativas de innovación empresarial

 Nivel de conocimiento y comprensión ejecutivo de negocios

de posibilidades de innovación I & T  Número de iniciativas aprobadas resultantes de

innovadora Ideas I & T

 Número de campeones de la innovación reconocido /

otorgó

<!-- página 50 -->

Capítulo 5 GOBIERNO COBIT Y GESTIÓN DE OBJETIVOS

Capítulo 5

COBIT Objetivos de Administración y Gobierno

5.1Purpose

En la sección 4.2, figura 4.2, se presentó el modelo de núcleo COBIT, incluyendo los objetivos 40 de gobierno y gestión. Figura 5.1 se enumeran todos los objetivos de gobierno y de gestión, cada uno con su declaración de propósito. La declaración de propósito es una elaboración, un siguiente nivel adicional de detalle de cada gobierno y gestión objetiva.

Figura 5.1-COBIT Core Modelo: Administración y Gobierno Objetivos y Propósito Referencia Nomb

Propósit

o EDM01 marco de gobierno asegurada configuración y mantenimiento

re

Proporcionar un enfoque coherente, integrada y alineada con el enfoque de gobierno de la empresa. decisiones relacionadas con la ciencia y que deben hacerse de acuerdo con las estrategias y objetivos de la empresa y se realiza valor deseado. Con ese fin, asegurar que los procesos relacionados con T I y son supervisados con eficacia y transparencia; cumplimiento de los requisitos legales, contractuales y regulatorios se confirma; y se cumplan los requisitos de gobierno de los miembros del consejo.

EDM02 bene asegurada entrega fi ts Secure valor óptimo de las iniciativas compatibles con T I y, servicios y bienes; suministro rentable de soluciones y servicios; y una imagen fiable y precisa de los costes y los bene fi probable para que las necesidades de negocio están soportados de manera efectiva y e fi ciente. EDM03 optimización del riesgo asegurado Asegúrese de que la empresa de riesgo relacionados con el T I y no supera el apetito de riesgo y la tolerancia al riesgo de la empresa, el impacto de la I & T riesgo para el valor de la empresa es identificados y administrados, y la posibilidad de fallos de cumplimiento se reduce al mínimo. EDM04 optimización de recursos garantizada

Asegúrese de que las necesidades de recursos de la empresa se cumplan de forma óptima, los costos de I & T se han optimizado, y existe una mayor probabilidad de beneficio realización y disposición para el cambio futuro. EDM05 compromiso asegurada partes interesadas

Asegúrese de que los interesados son de apoyo de la estrategia de I & T y hoja de ruta, la comunicación a las partes interesadas es eficaz y oportuna, y se establece la base para la información para aumentar el rendimiento. Identificar áreas de mejora, y confirman que los objetivos y las estrategias relacionadas con la ciencia y que están en línea con la estrategia de la empresa. APO01 gestión Gestionado I & T marco de referencia

Implementar un enfoque de gestión coherente para los requisitos de gobierno de la empresa que deben cumplir, cubriendo componentes de gobierno, tales como los procesos de gestión; Estructuras organizacionales; funciones y responsabilidades; actividades fiables y repetibles; elementos de información; Policias y procedimientos; destrezas y competencias; la cultura y el comportamiento; y los servicios, la infraestructura y las aplicaciones. APO02 Gestionado estrategia Apoyar la estrategia de transformación digital de la organización y entregar el valor deseado a través de una hoja de ruta de los cambios incrementales. Utilizar un enfoque holístico I & T, asegurando que cada iniciativa está claramente conectado a una estrategia general. Permitir el cambio en todos los aspectos diferentes de la organización, de los canales y procesos a los datos, la cultura, las habilidades, el modelo operativo y de incentivos. APO03 arquitectura de la empresa gestionada

Representar los diferentes bloques de construcción que componen la empresa y sus interrelaciones, así como los principios que guían su diseño y evolución en el tiempo, para permitir una entrega fi ciente estándar, responsable y correo de los objetivos operativos y estratégicos.

<!-- página 51 -->

APO04 Gestionado innovación Lograr una ventaja competitiva, la innovación empresarial, mejorar la experiencia del cliente y la mejora de la eficacia y la e ciencia fi operativa mediante la explotación de desarrollos de I & T y las tecnologías emergentes.

<!-- página 52 -->

Figura 5.1-COBIT Core Modelo: Administración y Gobierno Objetivos y Propósito (Cont.) Referencia Nomb

Propósit

o APO05 cartera gestionada Optimizar el rendimiento de la cartera general de los programas en respuesta a programas individuales, producto y rendimiento de los servicios y el cambio de prioridades y la demanda de la empresa.

re

APO06 presupuesto y los costos logrado Fomentar una asociación entre la TI y partícipes de la empresa para permitir el uso fi ciente efectivo y correo de recursos relacionados T-I & y proporcionar transparencia y la rendición de cuentas del valor de costo y de negocios de soluciones y servicios. Permitir a la empresa a tomar decisiones informadas con respecto a la utilización de soluciones y servicios de I & T.

APO07 recursos humanos administrados Optimizar las capacidades de recursos humanos para cumplir con la empresa objetivos.

APO08 relaciones gestionadas Activar los conocimientos, capacidades y comportamientos para crear mejores resultados, el aumento de la confianza, la confianza mutua y el uso eficaz de los recursos que estimulan una relación productiva con accionistas de la empresa.

APO09 acuerdos de servicios gestionados Asegúrese de que I & T productos, servicios y niveles de servicio satisfacer las necesidades actuales y el futuro de la empresa necesita. APO10 proveedores administrados Optimizar las capacidades disponibles I & T para apoyar la estrategia de I & T y hoja de ruta, a minimizar el riesgo asociado con los vendedores en mora o no cumplen las normas y garantizar precios competitivos. APO11 de calidad gestionados Asegúrese de entrega constante de soluciones y servicios de tecnología a cumplir con los requisitos de calidad de la empresa y satisfacer necesidades de los interesados.

APO12 manejo del riesgo Integrar la gestión de riesgos de la empresa relacionadas con el T I y con la gestión global del riesgo empresarial (ERM) y equilibrar los costos y los beneficios de la gestión de riesgos de la empresa relacionadas con el T I &. APO13 seguridad gestionada Mantenga el impacto y la ocurrencia de incidentes de seguridad de la información dentro de los niveles de propensión al riesgo de la empresa. APO14 datos gestionados Asegurar una utilización eficaz de los activos de datos críticos para lograr las metas y objetivos de la empresa.

BAI01 programas gestionados Obtener valor de negocio deseado y reducir el riesgo de retrasos inesperados, los costos y la erosión del valor. Para ello, mejorar las comunicaciones y la asociación de usuarios de negocios y de fin, garantizar el valor y la calidad de los productos del programa y el seguimiento de proyectos dentro de los programas, y maximizar la contribución del programa a la cartera de inversión.

BAI02 requisitos administrados definición Crear soluciones óptimas que satisfagan las necesidades de la empresa mientras minimizando los riesgos.

BAI03 soluciones Managed identi fi cación y construir

Asegurar la entrega ágil y escalable de productos y servicios digitales. Establecer soluciones oportunas y rentables (tecnología, procesos de negocio y flujos de trabajo) capaces de apoyar los objetivos estratégicos y operativos de la empresa.

Mantener la disponibilidad del servicio, e fi ciente gestión de los recursos y la optimización del rendimiento del sistema a través de la predicción rendimiento y capacidad futuros requisitos.

BAI04 disponibilidad y capacidad de Managed

BAI05 cambio organizativo Gestionado Preparar y cometer los interesados para el cambio del negocio y reducir el riesgo de fracaso.

BAI06 Logró lo cambia Permitir la entrega rápida y fiable de cambio en el negocio. Mitigar el riesgo de un impacto negativo en la estabilidad o integridad de los cambios del entorno.

BAI07 Lo consiguió cambiar la aceptación y la transición

Implementar soluciones de forma segura y en línea con lo acordado expectativas y los resultados.

<!-- página 54 -->

Capítulo 5 GOBIERNO COBIT Y GESTIÓN DE OBJETIVOS

Figura 5.1-COBIT Core Modelo: Administración y Gobierno Objetivos y Propósito (Cont.) Referencia Nomb

Propósit

o BAI08 el conocimiento logrado Proporcionar la información y gestión del conocimiento requerido para soportar todo el personal en el gobierno y la gestión de la empresa I & T y permitir la toma de decisiones informadas.

re

BAI09 Los activos bajo gestión Cuenta para todos los activos de E & T y optimizar el valor proporcionado por su uso.

BAI10 Gestionado con fi guración Proporcionar su fi ciente información acerca de los activos de servicios que permitan la servicio a ser controlado efectivamente. Evaluar el impacto de los cambios y hacer frente a las incidencias del servicio. BAI11 proyectos gestionados Darse cuenta de los resultados del proyecto de fi nidas y reducir el riesgo de retrasos inesperados, los costos y la erosión del valor mediante la mejora de las comunicaciones y la asociación de usuarios de negocios y de fin. Asegúrese de que el valor y la calidad de las prestaciones del proyecto y maximizar su contribución a los programas de fi nidas y cartera de inversiones.

DSS01 operaciones gestionadas Entregar I & T operacional de productos y resultados de los servicios según lo previsto. DSS02 solicitudes de servicios administrados y incidentes

Lograr una mayor productividad y minimizar las interrupciones a través rápida resolución de consultas de los usuarios e incidentes. Evaluar el impacto de los cambios y hacer frente a las incidencias del servicio. Resolver las solicitudes de usuario y restablecer el servicio en respuesta a incidentes. DSS03 problemas administrados Aumentar la disponibilidad, mejorar los niveles de servicio, reducir los costes, mejorar la comodidad y satisfacción del cliente mediante la reducción del número de problemas de funcionamiento e identificar las causas principales como parte del problema resolución.

DSS04 Gestionado continuidad Adaptarse rápidamente, continuar con las operaciones de negocio, y mantener la disponibilidad de recursos e información a un nivel aceptable para la empresa en el caso de una interrupción no puede signi fi (por ejemplo, amenazas, oportunidades, demandas). DSS05 servicios de seguridad gestionada Minimizar el impacto en el negocio de la seguridad de la información operativa vulnerabilidades e incidentes.

DSS06 proceso de negocio gestionado controles

Mantener la integridad de la información y la seguridad de los activos de información tratada en los procesos de negocio en la empresa o subcontratado su funcionamiento.

MEA01 Administrado y el rendimiento seguimiento de la conformidad

Proporcionar transparencia de la eficiencia y la conformidad y la unidad logro de los objetivos.

MEA02 sistema gestionado de control interno Obtener la transparencia de las principales partes interesadas,

sobre la adecuación del sistema de controles internos y proporcionar así la confianza en las operaciones, la confianza en el logro de los objetivos de la empresa y una comprensión adecuada del riesgo residual. MEA03 Gestionado cumplimiento externa requisitos

Asegúrese de que la empresa cumple con todos externa aplicable requisitos.

MEA04 aseguramiento gestionado Permitir a la organización para diseñar y desarrollar e fi ciente y las iniciativas de aseguramiento eficaces, proporcionando orientación sobre la planificación, la determinación del alcance, la ejecución y el seguimiento de revisiones de aseguramiento, utilizando una hoja de ruta basada en enfoques de aseguramiento bien aceptados.

<!-- página 55 -->

Página en blanco

<!-- página 56 -->

CAPÍTULO 6 gestión del rendimiento en COBIT

Capítulo 6 Gestión del Rendimiento en COBIT

6.1 Definición

La gestión del rendimiento es una parte esencial de un sistema de gobierno y de gestión. "La gestión del rendimiento" representa un término general para todas las actividades y métodos. Expresa lo bien que el sistema de gobierno y de gestión y todos los componentes de un trabajo de la empresa, y cómo se pueden mejorar para alcanzar el nivel requerido. Incluye conceptos y métodos tales como los niveles de capacidad y niveles de madurez. COBIT se utiliza el término gestión del rendimiento COBIT (CPM) para describir estas actividades, y el concepto es una parte integral del marco COBIT.

6.2 Principios de gestión del rendimiento de COBIT

COBIT® 2019 se basa en los siguientes principios:

1. El CPM debe ser fácil de entender y utilizar.

2. El CPM debe ser coherente con, y el apoyo, el modelo conceptual de COBIT. Se debe permitir la gestión del

rendimiento de todos los tipos de componentes del sistema de gobierno; debe ser posible para gestionar el rendimiento de los procesos, así como el rendimiento de otros tipos de componentes (por ejemplo, estructura organizativa o información), si los usuarios desean hacerlo.

3. El CPM debe proporcionar resultados fiables, repetibles y relevantes.

4. El CPM debe ser flexible, por lo que puede soportar los requerimientos de las diferentes organizaciones con

diferentes prioridades y necesidades.

5. El CPM debe soportar diferentes tipos de evaluación, a partir de las autoevaluaciones de las evaluaciones formales o

auditorías.

6.3 COBIT Visión general del rendimiento de Gestión

El modelo CPM (figura 6.1) se alinea en gran parte a y se extiende conceptos V2.020 Desarrollo CMMI®:

 actividades de proceso están asociados a niveles de capacidad. Esto está incluido en el COBIT® 2019: Marco de

Administración y Gobierno Objetivos guía.

 Otros tipos de gobierno y gestión de componentes (por ejemplo, estructuras organizativas, de información)

también pueden tener niveles de capacidad definidos para ellos en la orientación futura.

 Los niveles de madurez se asocian con áreas de enfoque (es decir, una colección de los objetivos de gobierno y

de gestión y los componentes subyacentes) se logrará y si se alcanzan todos los niveles de capacidad requeridas.

<!-- página 57 -->

20 CMMI® Desarrollo V2.0, Instituto CMMI, EE.UU., 2018, https://cmmiinstitute.com/model-viewer/dashboard

<!-- página 58 -->

Figura Niveles 6,1-

CAPACIDAD

COBIT 5 PAM

(ISO / IEC 15504➔

CMMI 2.0

COBIT actualización

ISO / IEC 33000)

Madurez

Madurez

procesos Capacidad

Capacidad

capacidad

Otros tipos de gobierno y los componentes de administración

capacidad

Si las empresas desean seguir utilizando el 5 proceso de COBIT modelo de capacidad sobre la base de Organización Internacional de Normalización (ISO) / Comisión Electrotécnica Internacional (IEC) 15504 (ahora la norma ISO / IEC 33000, en la que los niveles de capacidad tienen significados muy diferentes), todos ellos han requerido información a este fin en el marco COBIT ® 2019: Objetivos de gobierno y dirección. No hay modelo de evaluación del proceso separado (PAM) publicaciones son necesarias, ni serán provistos con COBIT® 2019.

En COBIT® 2019, los resultados del proceso explícitas o las metas del proceso se sustituyen por el proceso de prácticas mismas. Esto se traduce en la siguiente situación para una evaluación ISO / IEC33000:

1. los resultados del proceso están vinculados a las prácticas de proceso sobre una base de uno-a-uno (es decir, los

resultados del proceso son la finalización con éxito de las prácticas de proceso). Nota: las prácticas de proceso se formulan como prácticas, y los resultados se pueden derivar de allí. Ejemplo: APO01.01 Diseño del sistema de gestión de la empresa I & T tiene como resultado del proceso APO01.01: Un sistema de gestión de la empresa I & T está diseñado.

2. prácticas de base son iguales al COBIT® 2019 prácticas del proceso para cada gobierno y gestión objetiva.

3. Trabajo los productos son iguales a los flujos de información y artículos bajo el

componente C en cada objetivo de gobierno / gestión.

Por lo tanto, el mapeo de los resultados a las prácticas de base y productos de trabajo se hace todo por definición en COBIT® 2019.

6.4 La gestión de rendimiento de los procesos

6.4.1 Niveles de Capacidad del Proceso

COBIT® 2019 es compatible con un esquema de capacidad de proceso basado en CMMI. El proceso dentro de cada gobierno y gestión objetiva puede funcionar a diversos niveles de capacidad, que van de 0 a 5. El nivel de capacidad es una medida de lo bien que se lleva a cabo un proceso y la realización. Figura 6.2 muestra el modelo, el aumento de los niveles de capacidad y las características generales de cada uno.

<!-- página 60 -->

CAPÍTULO 6 gestión del rendimiento en COBIT

Figura Niveles 6,2-capacidad de Procesos

El proceso logra su propósito, está bien definido, su rendimiento se mide para mejorar el rendimiento y se persigue la mejora continua. 5

El proceso logra su propósito, está bien definida, y su rendimiento es (cuantitativamente) medida.

4

El proceso logra su propósito de una manera mucho más organizada utilizando activos de la organización. Procesos típicamente están bien definidos.

3

El proceso logra su propósito mediante la aplicación de un básico, pero completo, un conjunto de actividades que se pueden caracterizar como se realizó.

2

El proceso más o menos logra su propósito mediante la aplicación de un conjunto incompleto de actividades que se pueden caracterizar como inicial o intuitiva, no muy bien organizado.

1

• Pueden o no ser cumplir con el propósito de cualquier

• incompleto enfoque para abordar finalidad de gobierno y gestión

• Falta de capacidad básica

0

El modelo de núcleo COBIT asigna niveles de capacidad para todas las actividades del proceso, lo que permite una definición clara de los procesos y actividades necesarias para alcanzar los diferentes niveles de capacidad. ver COBIT® 2019: Marco de Administración y Gobierno Objetivos para más detalles.

6.4.2 Valoración de Actividades del Proceso

A nivel de capacidad se puede lograr en diversos grados, que pueden ser expresadas por un conjunto de clasificaciones. La gama de clasificaciones disponibles depende del contexto en el que se realiza la evaluación del rendimiento:

 Algunos métodos formales para la certificación independiente usan un pase binaria / Falla conjunto de clasificaciones.

 métodos menos formales (a menudo utilizados en contextos mejora del desempeño) funcionan mejor con una

mayor gama de clasificaciones, como el siguiente conjunto:

 Completamente-El nivel de capacidad se logra de más del 85 por ciento. (Esto sigue siendo una cuestión de

criterio, pero puede probarse mediante el examen o evaluación de los componentes del facilitador, como las actividades de proceso, las metas del proceso o estructura buenas prácticas de la organización.)

 En gran parte-El nivel de capacidad se logra entre 50 por ciento y 85 por ciento.

 Parcialmente-El nivel de capacidad se logra entre 15 por ciento y 50 por ciento.

 No-El nivel de capacidad se logra menos de 15 por ciento.

6.4.3 Atención Niveles de madurez área

A veces se requiere un mayor nivel de rendimiento sin expresar la granularidad aplicable a las calificaciones individuales de capacidad del proceso. Los niveles de madurez se pueden utilizar para este propósito. COBIT® 2019 define los niveles de madurez como medida de actuación en el ámbito de la zona de enfoque, como se muestra en la figura 6.3.

<!-- página 61 -->

Figura Niveles 6,3-madurez por Áreas de Enfoque

Optimización-La empresa se centra en la mejora continua.

5

Cuantitativa-La empresa utiliza la información, la mejora del rendimiento cuantitativo.

4

3

normas definidas para toda la empresa proporcionan orientación en toda la

empresa.

Gestionado-Planificación y medición de los resultados se llevan a cabo, aunque todavía no de una manera estandarizada.

2

1

Inicial con el trabajo se ha completado, pero aún no se logró el objetivo y la intención completa de la

zona de enfoque.

Incompleto-trabajo puede o no puede ser completado hacia el logro de los fines de los objetivos de gobierno y de gestión en el área de enfoque.

0

Los niveles de madurez se asocian con áreas de enfoque (es decir, una colección de los objetivos de gobierno y de gestión y los componentes subyacentes) se consigue y un cierto nivel de madurez si todos los procesos contenidos en el área de enfoque lograr que el nivel de capacidad particular.

6.5 Administración del rendimiento de otros componentes del sistema de Gobierno

6.5.1 Gestión del rendimiento de las estructuras organizativas

Aunque no generalmente aceptado o existe método formal para la evaluación de las estructuras de organización, pueden ser menos evaluado formalmente de acuerdo con los siguientes criterios. Para cada criterio, una serie de subcriterios se puede definir, vinculado a los diversos niveles de capacidad. Los criterios son:

 La ejecución exitosa de estas prácticas de procesos para los que la estructura organizativa (o papel) tiene la

responsabilidad o responsabilidad (una A o una R, respectivamente, en un responsable-cuentas-informado consultados [RACI] gráfico)

 La aplicación exitosa de una serie de buenas prácticas para las estructuras de organización, tales como:

 Principios de operacion

- La estructura organizativa se estableció formalmente.

- La estructura de la organización tiene un mandato claro, documentado y bien entendida.

- Principios de funcionamiento están documentados.

- Las reuniones regulares se llevan a cabo como se define en los principios de funcionamiento.

- informes / minuto reuniones están disponibles y significativa.

 Composición

- La estructura organizativa se estableció formalmente.

<!-- página 62 -->

40

<!-- página 63 -->

CAPÍTULO 6 gestión del rendimiento en COBIT

 Ámbito de control

- La estructura de la organización tiene un mandato claro, documentado y bien entendida.

- Principios de funcionamiento están documentados.

- Las reuniones regulares se llevan a cabo como se define en los principios de funcionamiento.

- informes de reuniones / minuto están disponibles y son significativos.

 Nivel de autoridad y derechos de decisión

- los derechos de decisión de la estructura de la organización están definidos y documentados.

- se respeten los derechos de decisión de la estructura organizativa y se cumplan (también un problema de cultura /

comportamiento).

 Delegación de autoridad

- La delegación de autoridad se lleva a cabo de una manera significativa.

 procedimientos de escalamiento

- procedimientos de escalado se definen y aplican.

 La aplicación exitosa de una serie de prácticas de gestión de estructura de organización (prácticas no

funcionales derivados de un punto de la estructura organizativa de vista):

 Se identifican objetivos para el desempeño de las estructuras organizativas.

 El rendimiento de la estructura organizativa se planifica y supervisa.

 El rendimiento de la estructura de la organización se ajusta para satisfacer los planes.

 Recursos e información necesarios para la estructura de la organización se identifican, disponibles,

asignados y utilizados.

 Las interfaces entre la estructura organizativa y otras partes interesadas se gestionan para asegurar tanto la

comunicación eficaz y una clara asignación de responsabilidades.

 Las evaluaciones regulares resultan en la mejora continua requerida de la estructura organizativa-en su

composición, mandato o cualquier otro parámetro.

En cuanto a los procesos, los bajos niveles de capacidad requieren un subconjunto de estos criterios para ser satisfecha, y niveles de capacidad más altas requieren que todos los criterios a ser satisfechos. Pero, como ya se ha indicado, existe esquema generalmente aceptado para la evaluación de las estructuras organizativas. Sin embargo, esto no impide que una empresa de definir su propio esquema de capacidad de las estructuras organizativas.

6.5.2 Gestión del rendimiento de Puntos de Información

El componente de elemento de información de un sistema de gobierno de la I & T está más o menos equivalente a los productos de trabajo de proceso como se describe en COBIT® 2019: Marco de Administración y Gobierno Objetivos.

Aunque no existe un método generalmente aceptado o formal para la evaluación de elementos de información, que pueden ser evaluados menos formalmente de acuerdo con el modelo de referencia de información primero presentada en COBIT® 5: Habilitación Information.21

Este modelo define tres criterios de calidad principales de información y 15 subcriterios, como se ilustra en la figura 6.4.

<!-- página 64 -->

21 Ver ISACA, COBIT® 5: información que permita, Sección 3.1.2 Objetivos, EE.UU., 2013, http://www.isaca.org/COBIT/Pages/COBIT-5-Enabling-Information-producto-Page.aspx

<!-- página 65 -->

Figura 6.4-Información Modelo de referencia: Criterios de calidad para la información

La medida en que la información es correcta y fiable

Exactitud

La medida en que la información es imparcial, imparcial e imparcial

Objetivida

Intrínseco

La medida en que se considera la información como verdadero y creíble

credibilidad

La medida en que los valores de datos están en conformidad con l l l

La medida en que la información está muy bien considerado en términos de su origen o contenido

Reputación

La medida en que la información es aplicable y útiles para la tarea en

Pertinenci

tió

La medida en que la información no se pierde y es de suficiente profundidad y la amplitud de la

Lo completo

i

La medida en que la información es suficientemente hasta la fecha para l t tió

Moneda

La medida en que es apropiada para el volumen de información tarea en cuestión

Cantidad

apropiada

Información Conciso

La medida en que la información es representan de forma compacta

Criterios de calidad Contextual Representación

La medida en la que

Representa ción

información es aplicable a la tarea del usuario de la información y se presenta de una manera inteligible y claro, reconociendo que la calidad de la información depende del contexto d

La medida en que la información es se presenta en el mismo formato

h t

La medida en que la información está en los idiomas apropiados, símbolos y unidades, y las definiciones son

interpretabilida d

La medida en que la información es fácil de comprender

Facilidad de

La medida en que la información es fácil de manipular y aplicar a diferentes tareas

i l i

Disponibili La medida en que está disponible la información

Seguridad /

Privacidad

/ Accesibilid

Acceso

El grado en el que el acceso a la información es

ad

restringi d

La medida en que

Un elemento de información puede ser evaluada teniendo en cuenta el grado en que los criterios de calidad pertinentes, como se define en Figura 6.4, Se consiguen.

<!-- página 67 -->

CAPÍTULO 6 gestión del rendimiento en COBIT

6.5.3 Gestión del rendimiento de la Cultura y Comportamiento

Para el componente de la cultura y el comportamiento de gobierno, debería ser posible definir un conjunto de comportamientos deseables (y / o indeseables) para el buen gobierno y gestión de IT, y para asignar diferentes niveles de capacidad para cada uno.

COBIT® 2019: Marco de Administración y Gobierno Objetivos define aspectos del componente cultura y el comportamiento para la mayoría de objetivos. A partir de ahí, es posible evaluar el grado en que se cumplen estas condiciones o comportamientos.

contenido de la zona de enfoque, que contendrá un conjunto más detallado de los comportamientos deseados, se desarrollará en el futuro. Se aconseja al usuario que consulte isaca.org/cobit para el estado más reciente y disponible orientación área de enfoque.

<!-- página 68 -->

Página en blanco

<!-- página 69 -->

SISTEMA DE GOBIERNO CAPÍTULO 7 DISEÑO un traje

Capítulo 7

El diseño de un Sistema de Gobierno Tailored

7.1 Impacto de los factores de diseño

Esta sección proporciona una descripción de alto nivel de los posibles efectos de los factores de diseño de un sistema de gobierno de la empresa I & T. También describe, en un nivel alto, un flujo de trabajo para el diseño de un sistema de gobierno a medida para la empresa. Más información sobre estos temas se puede encontrar en el COBIT® 2019 Guía de diseño.

Los factores de diseño influyen de manera diferente la adaptación del sistema de gobierno de una empresa. Esta publicación distingue tres tipos diferentes de impacto, que se ilustra en la figura 7.1.

Figura 7.1 Impacto de los factores de diseño de un Sistema de Gestión de Gobierno y

1. Objetivo y

gestión de prioridades

Los niveles

de

id

Impact o de diseño F t

2. variaciones

de los

3. Las

áreas

f

1. Gestión de prioridades / selección objetiva-El modelo de núcleo COBIT contiene 40 objetivos de gobierno y de gestión, cada una consistente en el proceso y una serie de componentes relacionados. Ellos son intrínsecamente equivalente; no hay un orden natural de prioridad entre ellos. Sin embargo, los factores de diseño pueden influir en esta equivalencia y hacer algunos objetivos de gobierno y de gestión más importantes que otros, a veces hasta el punto de que algunos objetivos de gobierno y de gestión pueden llegar a ser insignificante. En la práctica, esto se traduce en mayor importancia el establecimiento de niveles de capacidad objetivo más altos

<!-- página 70 -->

para importantes objetivos de gobierno y de gestión.

<!-- página 71 -->

Ejemplo: Cuando una empresa identifica el objetivo de la empresa más relevante (s) de la lista de objetivos de la empresa y se aplica la cascada de metas, esto dará lugar a una selección de los objetivos de gestión de prioridades. Por ejemplo, cuando EG01 cartera de productos y servicios competitivos está clasificada como muy alto por una empresa, esto hará que el objetivo de gestión APO05 cartera administrada que una parte importante del sistema de gobierno de esta empresa Ejemplo: Una empresa que es muy reacia al riesgo dará más prioridad a los objetivos de gestión que aspiran a gobernar y gestionar el riesgo y la seguridad. los objetivos de gobierno y de gestión de optimización EDM03 asegurada riesgo, APO12 manejo del riesgo, APO13 seguridad gestionada y servicios de seguridad DSS05 Gestionado llegarán a ser una parte importante del sistema de gobierno de esta empresa y tendrán niveles de capacidad más alta destinatarios definidos para ellos Ejemplo: Una empresa que opera dentro de un paisaje de alta amenaza requerirá procesos relacionados con la seguridad de alta capacidad: APO13 Managed seguridad y DSS05 Managed servicios de seguridad.

Ejemplo: Una empresa en la que el papel de las TI es estratégico y crucial para el éxito del negocio requerirá una gran participación de los papeles relacionados con las TI en las estructuras organizativas, un profundo conocimiento del negocio por los profesionales de TI (y viceversa), y un enfoque en los procesos estratégicos como APO02 estrategia Administrado y relaciones APO08 administrados.

2. variación de los componentesSe requieren -Componentes para lograr los objetivos de gobierno y de gestión. Algunos factores de diseño pueden influir en la importancia de uno o más componentes o pueden requerir variaciones específicas.

Ejemplo: Las pequeñas y medianas empresas podrían no necesitar el conjunto completo de funciones y estructuras organizativas como se establecen en el modelo central de COBIT, pero pueden usar un conjunto reducido en su

1 22 objetivos y los componentes incluidos se define en el área de enfoque pequeña y mediana empresa.

Ejemplo: Una empresa que opera en un entorno altamente regulado va a atribuir más importancia a documentado productos de trabajo y las políticas y procedimientos y para algunas funciones, por ejemplo, la función de oficial de cumplimiento

Ejemplo: Una empresa que utiliza DevOps en el desarrollo y las operaciones de solución requerirá actividades específicas, estructuras organizativas, la cultura, etc., se centró en la identificación BAI03 Gestionado soluciones y construir y operaciones DSS01 Gestionado.

3. Necesidad de áreas de interés específicas-Algunos factores de diseño, como el panorama de las amenazas, riesgos específicos, métodos de desarrollo de destino y la infraestructura puesta a punto, impulsarán la necesidad de variación del contenido del modelo COBIT núcleo de un contexto específico.

2 3 2 procesos de COBIT genéricos, que se describen en los DevOps centran orientación Ejemplo: Las empresas que adoptan un enfoque DevOps requerirá un sistema de gobierno que tiene una

Ejemplo: Las pequeñas y medianas empresas tienen menos personal, menos recursos de TI, y las líneas directas de notificación más corto y más, y difieren en muchos aspectos más de las grandes empresas. Por esa razón, su sistema de

3 24 menos oneroso, en comparación con las grandes empresas. Esto se describe en la guía del área de

22 En el momento de la publicación de COBIT® 2019 Marco: Introducción y Metodología, al pequeño y mediano contenido de área de enfoque de la empresa estaba en desarrollo y aún no depurados.

23 En el momento de la publicación de COBIT® 2019 Marco: Introducción y Metodología, el contenido de la zona de enfoque DevOps estaba en desarrollo y aún no depurados.

24 En el momento de la publicación de COBIT® 2019 Marco: Introducción y Metodología, al pequeño y mediano contenido de área de enfoque de la empresa estaba en desarrollo y aún no depurados.

<!-- página 73 -->

SISTEMA DE GOBIERNO CAPÍTULO 7 DISEÑO un traje

7.2 Etapas y pasos en el proceso de diseño

Figura 7.2 ilustra el flujo propuesto para el diseño de un sistema de gobierno a medida.

Figura 7.2-Gobierno sistema de diseño de flujo de trabajo

2. 1. Comprender el contexto de la empresa

3. Filtrar el

alcance de la gobernabilid

la inicial s

4. Concluir la

gobernabilida d d d

frente de sistema de

gobierno.

d

• 2.1 Considere la

• 1.1 Entender la empresa

estrategia.

• 1.2 comprender los

objetivos de la empresa.

• 1.3 Comprender el

perfil de riesgo.

• 1.4 Entender los

t l

• 4.1 Resolver sí prioridad

• 3.1 Considere la

estrategia.

• 2.2 Considere la

paisaje.

• 3.2 Considere el

metas y aplicar el COBIT objetivos en cascada. • 3.3 Considerar el papel de las TI.

conflictos.

• 4.2 Concluir el

diseño del sistema de

requisitos.

bi

de la empresa.

• 2.4 Considere

actuales

modelo.

• 3.5 Considere TI

métodos de implementación.

• 3.6 Considere la estrategia

de adopción de TI.

ti

Las diferentes etapas y pasos en el proceso de diseño, como se ilustra en la figura 7.2, se traducirá en recomendaciones para la priorización de los objetivos de gobierno y de gestión o los componentes del sistema de gobierno relacionados, por niveles de capacidad objetivo, o para la adopción de variantes específicas de un componente del sistema de gobierno.

Algunos de estos pasos o pasos secundarios pueden resultar en orientación conflictiva, que es inevitable cuando se considera un mayor número de factores de diseño, la naturaleza genérica general de la orientación factor de diseño y las tablas de asignación utilizado.

Se recomienda poner toda la orientación obtenida durante las diferentes etapas de un lienzo en el diseño y en la última etapa del proceso de diseño-determinación (en lo posible) los conflictos entre los elementos en el lienzo de diseño y concluir. No existe una fórmula mágica. El diseño final seráuna decisión caso por caso, sobre la base de todos los elementos en el lienzo de diseño. Siguiendo estos pasos, las empresas darán cuenta de un sistema de gobierno que se adapte a sus necesidades.

<!-- página 74 -->

Página en blanco

<!-- página 75 -->

CAPÍTULO 8 EJECUCIÓN DE LA EMPRESA gobierno de TI

Capítulo 8

La implementación de gobierno de la empresa de TI

8.1 Guía de implementación de COBIT Propósito

La guía de implementación COBIT® 2019 hace hincapié en una vista de toda la empresa de la gestión de la I + T. Esta guía reconoce que I & T son omnipresentes en las empresas y que no es ni posible ni buena práctica empresarial separada y actividades relacionados con la TI. El gobierno y la gestión de la empresa I & T deben, por lo tanto, ser implementados como una parte integral de gobierno de la empresa, que cubre el negocio completa de extremo a extremo y de TI áreas funcionales de la responsabilidad.

Una de las razones más comunes por qué algunas implementaciones del sistema de gobierno fallan es que no se inician y luego se gestionan correctamente como programas para asegurar que los beneficios se dieron cuenta. programas de gobierno necesitan ser patrocinado por la dirección ejecutiva, estar adecuadamente con ámbito y definir objetivos que sean alcanzables. Esto permite a la empresa para absorber el ritmo de cambio según lo previsto. La gestión del programa es, por lo tanto, se dirigió como una parte integral del ciclo de vida de la aplicación.

Se supone también que, si bien se recomienda un enfoque de programas y proyectos para conducir eficazmente las iniciativas de mejora, el objetivo es también establecer una práctica comercial normal y enfoque sostenible para la gestión de gobierno y la empresa I & T como cualquier otro aspecto de gobierno de la empresa. Por esta razón, el enfoque de implementación se basa en potenciar el negocio y TI partes interesadas y los jugadores de la banca a tomar posesión de las decisiones y actividades relacionados con las TI de gobierno y gestión, facilitando y permitiendo el cambio. El programa de aplicación se cierra cuando el proceso para centrarse en las prioridades relacionadas con TI y mejora la gobernabilidad está generando un beneficio medible, y el programa se ha incrustado en la actividad comercial en curso.

Más información sobre estos temas también se puede encontrar en el COBIT® 2019 Guía de implementación.

8.2 Método de implementación de COBIT

Hay siete fases que componen el enfoque de implementación de COBIT:

 ¿Cuáles son los controladores?

 ¿Donde nos encontramos ahora?

 ¿Donde queremos estar?

 ¿Lo que hay que hacer?

 ¿Cómo llegamos allí?

 Hemos llegado hasta aquí?

 ¿Cómo podemos mantener el impulso?

El enfoque de implementación de COBIT se resume en la figura 8.1.

<!-- página 76 -->

Figura 8.1-COBIT Implementación Hoja de Ruta

(anillo

• Gestión de programas

(Anillo

• cambio de

habilitación

6

Re

m

i

c o

w?

io

t

(anillo

• ciclo de vida mejora continua

e s

F

y

r

ds

8.2.1 Fase 1-¿Cuáles son los controladores?

La fase 1 del enfoque de aplicación identifica los factores del cambio actual y crea en los niveles de dirección ejecutiva un deseo de cambio que se expresa a continuación, en un esbozo de un modelo de negocio. Un controlador de cambio es un evento interno o externo, condición o cuestión clave que sirve como un estímulo para el cambio. Eventos, tendencias (industria, mercado o técnicas), los déficits de rendimiento, implementaciones de software e incluso los objetivos de la empresa pueden actuar como promotores del cambio.

El riesgo asociado con la implementación del programa en sí se describe en el caso de negocio y gestionan a lo largo del ciclo de vida. La preparación, mantenimiento y seguimiento de un caso de negocio son disciplinas fundamentales e importantes para justificar, apoyar y luego asegurar resultados exitosos para cualquier iniciativa, incluyendo la mejora del sistema de gobierno. Aseguran un enfoque continuo en los beneficios del programa y su realización.

8.2.2 Fase 2: ¿Dónde estamos ahora?

Fase 2 se alinea objetivos relacionados T-I y con las estrategias de la empresa y el riesgo, y da prioridad a la metas de la empresa, los objetivos y procesos de alineación más importante. El COBIT® 2019 Guía de diseño proporciona varios factores de diseño para ayudar con la selección.

Sobre la base de la empresa seleccionada y objetivos relacionados con las TI y otros factores de diseño, la empresa debe identificar objetivos críticos de gobierno y gestión y los procesos subyacentes que son de la capacidad suficiente para asegurar resultados exitosos. La administración necesita para conocer su capacidad de corriente y donde puede existir deficiencias. Esto se puede lograr por una evaluación de la capacidad de proceso del estado actual de los procesos seleccionados.

<!-- página 78 -->

CAPÍTULO 8 EJECUCIÓN DE LA EMPRESA gobierno de TI

8.2.3 Fase 3-dónde queremos ser?

Fase 3 fija un objetivo de mejora seguido de un análisis de las deficiencias para identificar posibles soluciones.

Algunas soluciones serán éxitos rápidos y otros más difíciles, tareas a largo plazo. Se debe dar prioridad a los proyectos que son más fáciles de conseguir y probabilidades de dar el mayor beneficio. tareas a largo plazo deben ser divididos en partes manejables.

8.2.4 Fase 4-Lo que hay que hacer?

Fase 4 se describe cómo planear soluciones viables y prácticas mediante la definición de los proyectos apoyados por casos de negocios justificables y un plan de cambio para su implementación. Un caso de negocio bien desarrollado puede ayudar a asegurar que se identifican los beneficios del proyecto con una vigilancia continua.

8.2.5 Fase 5-Cómo podemos llegar allí?

Fase 5 se prevé la aplicación de las soluciones propuestas a través de las prácticas del día a día y el establecimiento de medidas y sistemas de monitoreo para asegurar que se consigue que la alineación del negocio, y el rendimiento se puede medir.

El éxito requiere compromiso, la conciencia y la comunicación, la comprensión y el compromiso de la alta dirección, y la apropiación por los propietarios de los procesos de negocio y de TI afectados.

8.2.6 Fase 6-hemos llegado hasta aquí?

Fase 6 se centra en la transición sostenible de los gobierno y de gestión de prácticas mejoradas en las operaciones comerciales normales. Se centra más en monitorear el logro de las mejoras utilizando los parámetros de rendimiento y beneficios esperados.

8.2.7 Fase 7 ¿Cómo podemos mantener el impulso?

Fase 7 revisa el éxito general de la iniciativa, identifica nuevos requisitos de gobierno o de gestión y refuerza la necesidad de una mejora continua. También prioriza más oportunidades para mejorar el sistema de gobierno.

Programa y gestión de proyectos se basa en las buenas prácticas y prevé puestos de control en cada una de las siete fases para asegurar que el rendimiento del programa está en marcha, el modelo de negocio y el riesgo se actualizan, y la planificación de la siguiente fase se ajusta según el caso. Se supone que sería seguido enfoque estándar de la empresa.

Más orientación sobre programas y gestión de proyecto también se puede encontrar en los objetivos de gestión de COBIT BAI01 programas gestionados y proyectos BAI11 Gestionado. Aunque los informes no se menciona explícitamente en cualquiera de las fases, es un hilo continuo a través de todas las fases y iteraciones.

<!-- página 79 -->

8.3 Relación entre COBIT® 2019 Guía de diseño y COBIT® 2019

Guía de implementación

El flujo de trabajo se explica en el COBIT® 2019 Guía de diseño tiene las siguientes puntos de conexión con el COBIT® 2019 Guía de implementación. el COBIT® 2019 Guía de diseño elabora un conjunto de tareas definidas en el COBIT® 2019 Guía de implementación. Figura 8.2 da una visión general de alto nivel de estos puntos de conexión. Una información más detallada se puede encontrar en el COBIT® 2019 Guía de diseño.

Figura 8.2-Puntos de conexión entre Guía de Diseño COBIT y Guía de implementación de COBIT

Guía de implementación de COBIT Guía de Diseño COBIT Fase 1-¿Cuáles son los controladores? (Mejora continua[IC] tareas) € Paso 1-Entender el contexto de la empresa y la estrategia.

Fase 2-¿Donde nos encontramos ahora? (tareas IC) € Paso 2-Determinar el alcance inicial de la

gobernabilidad sistema. Paso 3-RE fi ne el alcance del sistema de gobierno. Etapa 4-Conclude el diseño del sistema de gobierno.

Fase 3-¿Donde queremos estar? (tareas IC) € Etapa 4-Conclude el diseño del sistema de gobierno.

<!-- página 80 -->

CAPÍTULO 9 EMPEZAR CON COBIT: HACER EL CASO

Capítulo 9 Primeros pasos con COBIT: Los Argumentos

9.1 Business Case

práctica comercial común dicta la preparación de un caso de negocio para analizar y justificar el inicio de un gran proyecto y / o la inversión financiera. Este ejemplo se proporciona como una guía no prescriptiva, genérica para fomentar la preparación de un caso de negocio para justificar la inversión en un programa de aplicación EGIT. Cada empresa tiene sus propias razones para mejorar EGIT y su propio enfoque para la preparación de casos de negocio. Esto puede ir desde un enfoque detallado con un énfasis en beneficios cuantificados a un alto nivel más y perspectiva cualitativa. Las empresas deben seguir casos de negocio y justificación de inversiones enfoques internos existentes, si es que existen. Este ejemplo y la guía en esta publicación en proporcionado para ayudar a enfocar en los temas que deben ser abordados en un caso de negocio.

El escenario de ejemplo es Acme Corporation, una gran empresa multinacional con una mezcla de unidades de negocio tradicionales y bien establecidos, así como los nuevos negocios basados en Internet que adoptan las últimas tecnologías. Muchas de las unidades de negocio han sido adquiridas y existen en diferentes países con diferentes entornos políticos, culturales y económicos locales. equipo de gestión ejecutiva del grupo central ha sido influenciada por las últimas orientaciones gobierno de la empresa, incluyendo COBIT, que han utilizado el centro desde hace algún tiempo. Ellos quieren asegurarse de que la rápida expansión y la adopción de tecnologías avanzadas de TI entregará el valor esperado; ellos también tienen la intención de gestionar nuevo riesgo significativo. Tienen, por lo tanto, el mandato de toda la empresa adopción de un enfoque EGIT uniforme. Este enfoque incluye la participación de las funciones de auditoría y riesgo y los informes anuales de gestión interna por unidad de negocio de la adecuación de los controles en todas las entidades.

Aunque el ejemplo se deriva de situaciones reales, que no refleja una empresa específica existente.

9.2 Ejecutivo Resumen

Este modelo de negocio se detalla el alcance del programa propuesto para EGIT Acme Corporation, con sede en COBIT.

Se necesita un modelo de negocio adecuado para asegurar que la junta Acme Corporation y las unidades de negocio en comprar a la iniciativa e identificar los beneficios potenciales. Acme Corporación hará un seguimiento del caso de negocio para asegurar que los beneficios que se espera se realicen.

El ámbito de aplicación, en términos de entidades empresariales que conforman Acme Corporation, es de todo incluido. Se reconoce que alguna forma de priorización se aplicará en todas las entidades de cobertura inicial por el programa EGIT debido a los recursos limitados del programa.

Varios grupos de interés tienen un interés en los resultados del programa EGIT, desde la junta Acme Corporación de administración para la gestión local en cada entidad, así como las partes interesadas externas, como los accionistas y agencias gubernamentales.

Hay que tener dado a algunos retos importantes, así como el riesgo, en la implementación del programa EGIT en la escala global que se requiere. Uno de los aspectos más desafiantes es la naturaleza empresarial de muchos de los negocios de Internet, así como la descentralizada, o federados, modelo de negocio que existe dentro de Acme Corporation.

El programa EGIT se logrará centrándose en la capacidad de los procesos Acme y otros componentes del sistema de gobierno en relación con aquellos que se definen en COBIT, relevantes para cada unidad de negocio. Los objetivos

<!-- página 81 -->

de gobierno y administración de interés y prioridad que recibirán atención en cada entidad serán identificados a través de una

<!-- página 82 -->

enfoque taller facilitado por los miembros del programa EGIT. Los objetivos comenzarán con la estrategia y objetivos de la empresa de cada unidad, así como los escenarios de riesgo de negocio relacionados con TI que se aplican a la unidad de negocio específica.

El objetivo del programa es EGIT para asegurar que un sistema de gobierno adecuada, incluyendo las estructuras de gobierno, está en su lugar y para aumentar el nivel de capacidad e idoneidad de los procesos de TI pertinentes. La expectativa es que a medida que la capacidad de un proceso que aumenta, también lo harán sus eficiencias y calidad. Al mismo tiempo, el riesgo asociado proporcionalmente disminuir. De esta manera, los beneficios reales de negocio se pueden realizar por cada unidad de negocio.

Una vez que se ha establecido el proceso de evaluar el nivel de capacidad dentro de cada unidad de negocio, se prevé que las autoevaluaciones continuarán dentro de cada unidad de negocio como una práctica comercial normal.

El programa EGIT será entregado en dos fases distintas. La primera fase es una fase de desarrollo, en el que el equipo va a desarrollar y probar el enfoque y la herramienta conjunto que será utilizado en todo el Acme Corporation. Al final de la fase 1, los resultados serán presentados a la gestión de grupos para su aprobación final. Una vez que se haya obtenido la aprobación final, en forma de un caso de negocio aprobado, el programa EGIT se pondrá en marcha a través de la entidad en la forma convenida (implementación, fase 2).

Debe tenerse en cuenta que no es la responsabilidad del programa EGIT para implementar las acciones correctivas identificadas en cada unidad de negocio. El programa EGIT se limitará a consolidar y reportar el progreso suministrada por cada unidad.

El reto final que tendrá que ser conocido por el programa EGIT es el de informar sobre los resultados de manera sostenible en el futuro. Este aspecto tomará tiempo y una cantidad significativa de la discusión y el desarrollo. Esta discusión y el desarrollo deberían dar lugar a una mejora de los mecanismos de información corporativos existentes y cuadros de mando.

Un presupuesto inicial para la fase de desarrollo del programa EGIT se ha preparado. El presupuesto se detalla en un cuadro separado. Un presupuesto detallado también se ha completado la fase 2 del proyecto y se sometió a la aprobación de la gestión de grupos.

9.3 Fondo

EGIT es una parte integral de la gestión global de la empresa y se centra en el rendimiento de TI y la gestión del riesgo atribuible a las dependencias de la empresa sobre el mismo.

Está integrado en las operaciones de las empresas Acme Corporation. Para muchos, la Internet está en el centro de sus operaciones. EGIT, por lo tanto, sigue la estructura de gestión del grupo: un formato descentralizado. Gestión de cada unidad subsidiaria / negocio es responsable de asegurar que los procesos adecuados se implementan relevante para EGIT.

Anualmente, se requiere la gestión de cada empresa subsidiaria significativa a presentar un informe escrito formal al comité de riesgos apropiada, que es un subconjunto de la junta de directores. En este informe se detallará la medida en que se ha aplicado la política EGIT durante el ejercicio. excepciones significativas deben ser reportados en cada reunión programada del comité de riesgos apropiada.

El consejo de administración, con la asistencia de los comités de riesgos y de auditoría, se asegurará de que el rendimiento EGIT del grupo es evaluado, monitoreado, y divulgada informó en un comunicado EGIT como parte del informe anual de la empresa integrada. La declaración se basa en informes obtenidos del riesgo, cumplimiento y equipos de auditoría interna y la gestión de cada empresa subsidiaria significativa. Además, proporcionará las partes interesadas internas y externas con información relevante y fiable sobre la calidad del desempeño EGIT del grupo.

servicios de auditoría interna proporcionarán garantías a la administración y al comité de auditoría sobre la

<!-- página 83 -->

idoneidad y eficacia de EGIT.

<!-- página 84 -->

CAPÍTULO 9 EMPEZAR CON COBIT: HACER EL CASO

riesgo de negocio relacionados con TI se informó sobre y discutido como parte del proceso de gestión del riesgo en los registros de riesgos presentados al comité de riesgo relevante.

9.4 Retos de negocio

Debido a la naturaleza omnipresente de las TI y el ritmo de cambio de la tecnología, se requiere un marco fiable para controlar adecuadamente el entorno de TI completa y evitar vacíos de control que puedan exponer a la empresa a un riesgo inaceptable.

La intención es no obstaculizar las operaciones de TI de las distintas entidades operativas. En cambio, es mejorar el perfil de riesgo de las entidades de una manera que tenga sentido de negocios y ofrece una mayor calidad de servicio y eficiencia, mientras que el logro de forma explícita cumplimiento no sólo de la carta EGIT grupo del Acme Corporation, pero también con cualquier otra legislativo, reglamentario y / o requisitos contractuales.

Algunos ejemplos de los puntos de dolor probables incluyen: 25

 los esfuerzos de aseguramiento de TI complicadas debido a la naturaleza empresarial de muchas de las unidades de negocio

 Complejos modelos operativos de TI debido a los modelos de negocio basados en servicios de Internet en uso

 Geográficamente dispersos entidades componen de diversas culturas y lenguas

 El modelo de control de negocios descentralizada / federados y en gran medida autónoma empleado dentro del grupo

 Implementación de niveles razonables de gestión de TI, dado un gran técnico y, a veces, la fuerza de

trabajo de TI volátiles

 Sus el equilibrio de la unidad de la empresa de la capacidad de innovación y la agilidad del negocio con la

necesidad de gestionar el riesgo y tener un control adecuado

 El ajuste de los niveles de riesgo y de tolerancia para cada unidad de negocio

 Una creciente necesidad de centrarse en el cumplimiento regulatorio (privacidad) y (Payment Card Industry

[PCI]) requisitos de cumplimiento contractual

 resultados de la auditoría regulares unos pobres controles de TI y los problemas reportados relacionados con la calidad del

servicio de TI

 entrega exitosa y en tiempo de los servicios nuevos e innovadores en un mercado altamente competitivo

9.4.1 Análisis Gap y Meta

En la actualidad existe ningún enfoque de todo el grupo o un marco para EGIT o el uso de TI buenas prácticas y estándares. Entre las unidades de negocios locales, hay diferentes niveles de adopción de buenas prácticas en materia de EGIT. Como resultado, tradicionalmente se ha prestado muy poca atención al nivel de capacidad de procesos de TI. Con base en la experiencia, los niveles son generalmente bajos.

El objetivo del programa EGIT es, por lo tanto, para aumentar el nivel de capacidad y la adecuación de IT-relacionados con procesos y controles apropiados para cada unidad de negocio, de manera priorizada.

El resultado debe ser un riesgo significativo de que se ha identificado y articulado, y la gestión puede hacer frente al riesgo e informar sobre su estado. A medida que el nivel de capacidad de cada unidad de negocio aumenta, la calidad y la eficiencia debe aumentar proporcionalmente así y el perfil de riesgo de negocio relacionado con la TI de cada entidad debe disminuir.

En última instancia, el valor del negocio debe aumentar como resultado de EGIT.26 efectiva

<!-- página 85 -->

25 Esta enumeración es un subconjunto de la una en la sección 4.5 (factores de diseño) y también se discute en el COBIT® 2019 Guía de implementación.

26 La investigación empírica existe para apoyar la declaración. Por ejemplo, véase op cit De Haes, Joshi y Van Grembergen.

<!-- página 86 -->

9.4.2 Considerado alternativas

Existen muchos marcos de TI, cada uno destinado a controlar los aspectos específicos de la misma. El marco COBIT es considerado por muchos como marco EGIT y control más importantes del mundo. Ya se ha implementado por algunas subsidiarias de Acme Corporation.

COBIT fue elegido por Acme como el marco preferido para la aplicación EGIT y debe, por lo tanto, ser adoptado por todas las filiales.

COBIT no tiene que ser implementado en su totalidad; sólo aquellas áreas pertinentes a la filial específica o unidad de negocio necesitan ser implementadas, teniendo en cuenta lo siguiente:

1. La etapa de desarrollo de cada entidad en el ciclo de vida de los negocios

2. Los objetivos de negocio de cada entidad

3. La importancia de la información para la unidad de negocio

4. El riesgo de negocio relacionado con la TI se enfrentan cada entidad

5. Los requisitos legales y contractuales

6. Cualesquiera otras razones pertinentes

Si un dependiente o la empresa específica ya se ha puesto en marcha otro marco, o una implementación está prevista en el futuro, la aplicación debe correlacionarse con COBIT por razones de presentación de informes, la auditoría y la claridad de control interno.

9.5 Solución propuesta

El programa EGIT se está planificando en dos fases distintas.

9.5.1 Fase 1. La planificación previa

Fase 1 del programa de EGIT es la etapa de desarrollo. Durante esta etapa del programa, se llevan a cabo los siguientes pasos:

1. La estructura de equipo central se finaliza entre los interesados y participantes en el proyecto.

2. El equipo central supere el entrenamiento de Fundamentos de COBIT.

3. Talleres con el equipo central se llevan a cabo para definir un enfoque para el grupo.

4. Una comunidad en línea se crea dentro de Acme Corporation para actuar como un repositorio para el intercambio de

conocimientos.

5. Se identifican todos los interesados y sus necesidades.

6. Las estructuras actuales del comité, roles y responsabilidades, reglas de decisión, y presentación de informes se

aclaran y reajustado, si es necesario.

7. Un caso de negocio para el programa EGIT es desarrollado y mantenido, como base para la

implementación exitosa del programa.

8. Un plan de comunicación es creado por los principios, las políticas y los beneficios esperados de guía durante todo el programa.

9. Las herramientas de evaluación y presentación de informes para su uso durante la vida del programa y más allá se desarrollan.

10. El enfoque se prueba en una entidad local. Esta actividad es para facilitar la logística y facilitar el

perfeccionamiento del método y las herramientas.

11. El enfoque refinado se puso a prueba en una de las entidades extranjeras. Esto es para entender y cuantificar las

dificultades de la ejecución de la fase de evaluación del programa EGIT en condiciones de negocio más desafiantes.

<!-- página 88 -->

CAPÍTULO 9 EMPEZAR CON COBIT: HACER EL CASO

12. El caso de negocio final y enfoque se presentan, incluyendo un plan de puesta en marcha a Acme

Corporación de gestión ejecutiva para su aprobación.

9.5.2

2. Fase de ejecución del programa

El programa está diseñado para EGIT iniciar un programa permanente de mejora continua, basado en un ciclo de vida facilitado, iterativa siguiendo estos pasos:

1. Determinar los controladores para mejorar EGIT, tanto desde una perspectiva grupo Acme Corporation y en el nivel de unidad de negocio.

2. Determinar el estado actual de EGIT.

3. Determinar el estado deseado de EGIT (tanto a corto como a largo plazo).

4. Determinar lo que debe ser implementado a nivel de unidad de negocio a los objetivos empresariales locales, y por lo tanto se alinean con las expectativas del grupo.

5. Implementar los proyectos de mejora identificadas y aprobadas a nivel de unidad de negocio local.

6. Realizar y supervisar los beneficios.

7. Sostener la nueva forma de trabajar por mantener el impulso.

9.5.3 programa de Alcance

El programa cubrirá EGIT:

1. Todas las entidades del grupo. Sin embargo, las entidades tendrán prioridad para la interacción debido

a los recursos limitados del programa.

2. El método de priorización. Se tendrá que ser acordado con la gestión de Acme Corporation, pero podría ser

hecho en base a lo siguiente:

a. Tamaño de la inversión

b. Las ganancias / contribución al grupo

c. Perfil de riesgo desde una perspectiva grupo

d. Una combinación de estos criterios

3. La lista de entidades a ser cubierto durante el ejercicio en curso. Esto debe ser finalizado y estuvo de

acuerdo con la gestión de Acme Corporation.

9.5.4 Metodología Programa y alineación

El programa EGIT logrará su mandato mediante el uso de un enfoque taller interactivo equipadas con todas las entidades.

El enfoque comienza con los objetivos de negocio y los propietarios de objetivos, normalmente el CEO y director financiero (CFO). Este enfoque debería garantizar que los resultados del programa están estrechamente alineados con los resultados de negocio esperados y prioridades.

Una vez que los objetivos de negocio han sido cubiertos, el foco se desplaza a las operaciones de TI, por lo general bajo el control del director de tecnología (CTO) o director de información (CIO). A nivel de las operaciones de TI, se consideran más detalles sobre el riesgo de negocio relacionado con la TI y objetivos.

<!-- página 89 -->

Los objetivos de negocio y de TI, así como el riesgo de negocio relacionados con TI, se combinan entonces en una herramienta (basado en las orientaciones de COBIT) que proporcionará un conjunto de áreas de interés dentro de los procesos de COBIT para su examen por la unidad de negocio. De esta manera, la unidad de negocio puede priorizar sus esfuerzos de remediación para abordar las áreas de riesgos de TI.

9.5.5 entregables

Como se mencionó anteriormente, un objetivo general del programa es la de insertar EGIT las buenas prácticas de EGIT en las operaciones continuas de las distintas entidades del grupo.

Los resultados específicos serán producidos por el programa EGIT para permitir Acme Corporation para medir la entrega de los resultados esperados. Estos incluyen los siguientes:

1. El programa EGIT facilitará el intercambio de conocimiento interno a través de la plataforma de intranet y

aprovechar las relaciones existentes con los vendedores a la ventaja de las unidades de negocios individuales.

2. informes detallados sobre cada una facilitación con las unidades de negocio serán creado derivan de la

herramienta de evaluación del programa EGIT. Los informes incluirán:

a. Los objetivos actuales de negocios, priorizadas y los objetivos de TI consiguientes, basados en COBIT

b. El riesgo relacionado con la TI identificada por la unidad de negocio en un formato estandarizado, y las

áreas de interés acordados para la atención por parte de la unidad de negocio basado en procesos y prácticas de COBIT y otros componentes recomendadas

3. Se crearán informes generales sobre la marcha de la cobertura prevista de las unidades de negocio Acme

Corporación por el programa EGIT.

4. informes grupo consolidado cubrirá:

a. El progreso de las unidades de negocio que participan con sus proyectos de implementación acordados en el

monitoreo de acuerdo métricas de rendimiento

b. Consolidada vista de los riesgos de TI a través de las entidades Acme Corporación

c. Requisitos específicos del comité de riesgos (s)

5. se generará la información financiera en el presupuesto por programas frente a cantidad real gastado.

6. Beneficiar a supervisar e informar respecto a los objetivos y métricas de valor de negocio de unidades definidas por el que se

creará.

9.5.6 Riesgo programa

Se consideran posibles tipos de riesgo para el inicio exitoso y el éxito continuo del programa EGIT Acme Corporation. Riesgo se mitigará, centrándose en cambio habilitación y estará controlado y dirigido continuamente a través de las revisiones del programa y un registro de riesgos. Estos tipos de riesgo son:

1. Compromiso de la dirección y el apoyo para el programa, tanto a nivel de grupo, así como el nivel de unidad de

negocio local

2. Demostrando la entrega de valor y beneficios reales a cada entidad local a través de la adopción del programa.

Las entidades locales deben querer adoptar el proceso por el valor que va a entregar, en lugar de hacerlo a causa de la política en el lugar.

3. la participación activa de la administración local en la implementación del programa

4. La identificación de los actores clave en cada entidad para la participación en el programa

5. conocimiento del negocio dentro de las filas de gestión de TI

6. La integración exitosa de las iniciativas de gobierno o de cumplimiento que existen dentro del grupo

7. Las estructuras de los comités apropiados para supervisar el programa. Por ejemplo, el progreso del programa

en general EGIT podría convertirse en un punto de la agenda del comité ejecutivo de TI. También habrá que

<!-- página 90 -->

estar constituido equivalentes locales. Esto podría ser replicado geográficamente, así como a nivel de holding local, en su caso.

58

<!-- página 91 -->

CAPÍTULO 9 EMPEZAR CON COBIT: HACER EL CASO

9.5.7 Las partes interesadas

han sido identificados como partes interesadas en el resultado del programa EGIT lo siguiente:

1. comité de riesgos

2. TI comité ejecutivo

3. equipo de gobierno

4. el personal de cumplimiento

5. La gestión regional

6. la dirección ejecutiva de entidades de nivel local (incluyendo la administración de TI)

7. servicios de auditoría interna

Una estructura final que contiene los nombres individuales de las partes interesadas se compila y se publicó después de consulta con la dirección de grupo.

El programa necesita EGIT los grupos de interés identificados para proporcionar lo siguiente:

1. Orientación en cuanto a la dirección general del programa EGIT. Esto incluye decisiones sobre temas

relacionados con la gobernabilidad-significativas definidas en una matriz RACI grupo de acuerdo a la orientación de COBIT. Se incluye, además, el establecimiento de prioridades, ponerse de acuerdo sobre la financiación y la aprobación de los objetivos de valor.

2. Aceptación de los resultados y el seguimiento de los beneficios esperados del programa EGIT

9.5.8 Análisis coste-beneficio

El programa debe identificar los beneficios esperados y vigilar para asegurarse de que el valor real de negocio se genera a partir de la inversión. La gestión local debe motivar y sostener el programa. Suena EGIT debería dar lugar a beneficios que serán fijados como objetivos específicos para cada unidad de negocio y monitoreados y medidos durante la implementación para asegurar que se realizan. Los beneficios incluyen:

1. Maximización de la realización de las oportunidades de negocio a través de él, al tiempo que mitiga el riesgo relacionados con la TI empresarial a niveles aceptables, asegurando de este modo que el riesgo se pesa de manera responsable frente a oportunidades en todas las iniciativas de negocio

2. Apoyo de los objetivos de negocio de las principales inversiones y rendimientos óptimos de esas inversiones, alineando así las iniciativas de TI y los objetivos directamente con la estrategia de negocio

3. legales, reglamentarios y contractuales, así como el cumplimiento interno y cumplimiento de los procedimientos

4. Un enfoque consistente para medir y monitorear el progreso, la eficiencia y la eficacia

5. Mejora de la calidad de la prestación de servicios

6. menor coste de las operaciones de TI y / o aumento de la productividad de TI mediante la realización de más trabajo consistente en menos tiempo y con menos recursos

costos centrales incluirán el tiempo requerido para la gestión de programas de grupo, los recursos externos de asesoramiento y cursos de formación inicial. Estos costos centrales se han estimado para la fase 1. El costo de talleres de evaluación para los propietarios individuales de gestión de unidad de negocio y de proceso (la asistencia, el lugar, los facilitadores y otros costos relacionados) serán financiados a nivel local y una estimación proporcionada. iniciativas de mejora de proyectos específicos para cada unidad de negocio se estimarán en la fase 2 y se consideran sobre una base caso por caso y en general. Esto permitirá al grupo para maximizar la eficiencia y la normalización.

<!-- página 92 -->

9.5.9 Desafíos y factores de éxito

Figura 9.1 resume los desafíos que podrían afectar el programa EGIT durante el período de ejecución del programa y los factores críticos de éxito que deben ser abordados para asegurar un resultado exitoso.

Figura 9.1-Retos y acciones planificadas para Acme Corporación

Reto Crítico para el éxito del factor de acciones planificadas La incapacidad para obtener y mantener el apoyo a objetivos de mejora

 Mitigar a través de estructuras de comités dentro del grupo (a convenir y

constituida).

brecha de comunicación entre éste y el negocio

 Involucrar a todas las partes interesadas.

Costo de las mejoras que prevalezca percibe bene fi cios

 Centrarse en beneficio identificación.

La falta de confianza y las buenas relaciones entre la TI y la empresa

 Fomentar una comunicación abierta y transparente sobre el rendimiento,

la enlaces a la gestión del rendimiento corporativo.  Centrarse en las interfaces de negocio y mentalidad de servicio.  Publican los resultados positivos y las lecciones aprendidas para

ayudar a establecer y mantener la credibilidad.  Asegúrese de que el CIO mantiene la credibilidad y el liderazgo en la

construcción de confianza y las relaciones.  Formalizar las funciones y responsabilidades de gobierno en el

negocio por lo responsabilidad de las decisiones es clara.  Identificar y comunicar la evidencia de problemas reales, riesgo que

debe ser evitado y beneficios a ser ganado (en términos comerciales) en relación con las mejoras propuestas.  Centrarse en la planificación del cambio habilitación.

La falta de comprensión del entorno Acme por los responsables del programa de EGIT

 Aplicar una metodología de evaluación consistente.

Diversos niveles de complejidad (técnica, organizacional, modelo de funcionamiento)

 El tratamiento de las entidades en una base de caso por caso.

Se benefician de las lecciones aprendidas y el intercambio de conocimientos. Comprensión de los marcos EGIT, procedimientos y prácticas

 Entrenar y mentor.

Resistencia al cambio  Garantizar que la ejecución del ciclo de vida también incluye el

cambio actividades de habilitación.

La adopción de mejoras  Habilitar el empoderamiento local a nivel de entidad. Di cultades fi en la integración de EGIT con los modelos de gobierno de los socios de externalización

 Involucrar a los proveedores / o de terceros en actividades EGIT.

 Incorporar las condiciones y derecho de auditar en los contratos.

No darse cuenta de la aplicación EGIT compromisos

 Manejar las expectativas.  Debe ser sencillo, realista y práctica.  Descomponer el proyecto en general en pequeños proyectos realizables,

edificio la experiencia y los bene fi cios.

Tratar de hacer demasiadas cosas a la vez; TI frente a los problemas de culto excesivamente complejos y / o di fi cientes

 Aplicar los principios de programación y gestión de proyectos.  Utilice hitos.  Priorizar 80/20 tareas (80 por ciento del beneficio con 20 por ciento

del esfuerzo) y tener cuidado de secuenciación en el orden correcto. Capitalizar las ganancias rápidas.  Generar confianza / confianza. Tienen habilidades y experiencia que

sea sencilloy práctico.  Reutilizar lo que está allí como base.

En el modo de fi luchando re fi y / o no priorizar y así no puede enfocar el EGIT

 Aplicar buenas habilidades de liderazgo.  Lograr el compromiso y la unidad de la alta dirección que la gente

se puesto a disposición de centrarse en EGIT.  abordar las causas profundas en el entorno operacional

(externa intervención, priorizando la gestión de TI).  Aplicar la disciplina más estricto sobre / gestión de las solicitudes de

negocios.

 Obtener asistencia externa.

<!-- página 94 -->

CAPÍTULO 9 EMPEZAR CON COBIT: HACER EL CASO

Figura 9.1-Retos y acciones planificadas para Acme Corporación (Cont.)

Reto Crítico para el éxito del factor de acciones planificadas Ausencia de habilidades y competencias de TI necesarios, tales como la comprensión del negocio, procesos, habilidades blandas

 Centrarse en la planificación del cambio de habilitación:

 Desarrollo

 Formación

 Entrenamiento

 tutoría

 Retroalimentación en el proceso de contratación

 El entrenamiento cruzado Las mejoras no adopten o apliquen  Utilizar un enfoque caso por caso con los principios acordados para la

entidad local. Debe ser práctico de implementar.

Bene fi cios di fi culto para mostrar o demostrar  Identificar las métricas de rendimiento. Pérdida de interés y el impulso  Crear un compromiso a nivel de grupo, incluyendo la comunicación.

<!-- página 95 -->

Página en blanco

<!-- página 96 -->

CAPÍTULO 10 COBIT y otras normas

Capítulo 10 COBIT y otras normas

10.1 Dirección principal, guía principal

Uno de los principios rectores aplicados a lo largo del desarrollo de COBIT® 2019 era mantener el posicionamiento de COBIT como un marco general. Esto significa que COBIT continúa para alinearse con una serie de normas, marcos y / o regulaciones pertinentes.

En este contexto, la alineación significa que COBIT no contradice ninguna orientación en las normas relacionadas. Al mismo tiempo, es importante recordar que COBIT no copia el contenido de estas normas relacionadas. En lugar de ello, por lo general ofrece declaraciones o referencias a guías correspondientes equivalentes.

10.2 Lista de Normas de Referencia

Normas y directrices utilizados durante el desarrollo de la actualización COBIT® 2019 incluyen:

 CIS® Center for Internet Security®, Los controles de seguridad para la CEI crítico eficaz de Defensa

Cibernética, Versión 6.1, Agosto el año 2016

 normas y buenas prácticas en la nube:

 Amazon Web Services (AWS®)

 Consideraciones de seguridad para la computación en nube, ISACA

 Controles y seguridad en la nube: El uso de COBIT® 5, ISACA

 CMMI® Plataforma Cybermaturity, 2018

 CMMI® Madurez de Gestión de Datos (DMM)SM modelo, 2014

 CMMI® V2.0 Desarrollo, Instituto CMMI, EE.UU., 2018

 Comité del Marco de Organizaciones Patrocinadoras (COSO) Empresa de Gestión de Riesgos (ERM), junio de 2017

 Comité Europeo de Normalización (CEN), e-Competence Marco (e-CF) - Un marco europeo común para

los profesionales de las TIC en todos los sectores de la industria - Parte 1: Marco, EN 16234-1: 2016

 HITRUST® Marco de Seguridad Común, la versión 9, septiembre de 2017

 Information Security Forum (ISF), el estándar de Buenas Prácticas de Seguridad de la Información 2016

 Organización Internacional de Normalización / Comisión Electrotécnica Internacional (IEC / ISO)

 ISO / IEC 20000-1: 2011 (E)

 ISO / IEC 27001: 2013 / Cor.2: 2015 (E)

 ISO / IEC 27002: 2013 / Cor.2: 2015 (E)

 ISO / IEC 27004: 2016 (E)

 ISO / IEC 27005: 2011 (E)

 ISO / IEC 38500: 2015 (E)

 ISO / IEC 38502: 2017 (E)

 Information Technology Infrastructure Library (ITIL®) V3, 2011

 Instituto de Auditores Internos® (IIA®), "Principios Básicos para la Práctica Profesional de la Auditoría Interna"

 Informe IV Rey de Gobierno Corporativo™, 2016

<!-- página 97 -->

 Instituto Nacional de Estándares y Tecnología (NIST estándares):

 Marco para mejorar la seguridad cibernética en infraestructuras críticas V1.1, abril de 2018

 Special Publication 800-37, Revisión 2 (Proyecto), mayo de 2018

 Special Publication 800-53, Revisión 5 (Proyecto), agosto de 2017

 "Las opciones para transformar la función de TI Utilizando Bimodal de TI", MIS Quarterly Ejecutivo (Libro Blanco)

 Una guía para la Dirección de Proyectos del Conocimiento: PMBOK® Guía, Sexta Edición, 2017

 Prosci® 3-Fase Proceso de Gestión del Cambio

 Marco ágil a escala para empresas Lean (SAFE®)

 Marco de habilidades para la era de la información (SFIA®) V6, 2015

 The Open Group IT4IT ™ Arquitectura de referencia, versión 2.0

 El estándar Open Group TOGAF® versión 9.2, 2018

 La tuneladora Taxonomía, el Consejo de TBM
