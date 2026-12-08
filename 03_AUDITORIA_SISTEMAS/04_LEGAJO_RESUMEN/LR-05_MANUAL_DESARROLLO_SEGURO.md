# LR-05 — Manual de Desarrollo Seguro

## 1. Identificación y control de revisión

| Campo | Registro |
|---|---|
| Código del papel y documento | LR-05 · Manual de Desarrollo Seguro KL-MDS-01 (edición revisada al cierre) |
| Responsable de consolidación | José Luis Quispe Vargas y equipo de auditoría de sistemas (seis integrantes) |
| Revisor asignado | Omar Quispe Vargas (coordinador) |
| Propuesto a | Roger Dante Prado Lafuente, propietario de Ketanolab S.R.L. |
| Fecha de corte y revisión | Edición consolidada al 07/12/2026 sobre borrador del 12/11/2026; revisión confirmada el 08/12/2026 |
| Base normativa | ISO/IEC 27001:2022 (Anexo A 8.25 a 8.33), ISO/IEC 27002:2022, ISO/IEC 27003:2017, ISO/IEC 27005:2022, ISO/IEC 27034, ISO 31000:2018, ISO 19011, OWASP Top 10:2025, OWASP ASVS 5.0.0, OWASP MASVS, NIST SP 800-218 (SSDF v1.1), COBIT 2019, COSO 2013 y normativa boliviana aplicable |
| Periodicidad de revisión prevista | Anual o posterior a un incidente de seguridad relevante |
| Estado de revisión | Revisado por el equipo auditor; aprobación e implantación sujetas a decisión de Ketanolab S.R.L. |

### Cambios incorporados a partir de la ejecución de la auditoría

Respecto del borrador de referencia del 12/11/2026, esta edición revisada incorpora la evidencia comprobada en los treinta procedimientos del legajo corriente (LC-ACC, LC-COD, LC-SUM, LC-DAT, LC-INF y LC-GOB):

- **Cuatro reglas obligatorias nuevas en codificación y transacciones (sección 7.3):** protección CSRF y prohibición de mutaciones por métodos seguros GET/HEAD (R-50), cálculo exclusivo de precios y tarifas en el servidor (R-51), neutralización de fórmulas y caracteres de control en exportaciones CSV (R-52) y unicidad e idempotencia transaccional de eventos (R-53).
- **Ampliación y precisión técnica de reglas existentes:** verificación incondicional de contraseñas y alcance formal de pruebas (R-05), autorización por función y rol en reportes y operaciones (R-10), control de pertenencia por objeto con excepciones explícitas (R-11), exclusión de campos de privilegio en perfiles y validación previa de unicidad (R-13), uso estricto de sentencias preparadas (R-14), inserción segura en el DOM mediante `textContent` frente a `innerHTML` (R-15), mensajes de error genéricos sin trazas SQLite/servidor (R-18), fijación de versiones de motores de ejecución (R-20 y R-21), separación entre autor, revisor y verificador de cierre (R-29), supresión de rutas `/api/debug` y cabeceras `X-Powered-By` (R-38), emisión uniforme de cabeceras HTTP de defensa (R-39), pruebas de restauración conciliada (R-44) y custodia con huellas SHA-256 y acuerdos trazables (R-47).
- **Trazabilidad directa con los resultados del encargo:** incorporación de la matriz de correspondencia entre las reglas del manual, los quince hallazgos (H-001 a H-015), las observaciones técnicas y los controles satisfactorios verificados en laboratorio (sección 15).

## 2. Propósito y formas de uso

Este manual establece, en lenguaje operativo y verificable, qué controles debe cumplir un software para desarrollarse, desplegarse y mantenerse de forma segura. Cumple tres funciones dentro de Ketanolab S.R.L.:

| Uso | Destinatario | Aplicación práctica |
|---|---|---|
| Desarrollar | Equipos de proyecto de Ketanolab S.R.L. | Aplicar las reglas del capítulo 7 en cada etapa y verificar cada entrega con la lista de la sección 11 |
| Asesorar | Dirección en mentorías y asesorías a emprendimientos | Aplicar el diagnóstico rápido de la sección 10 y exigir controles graduales según el nivel de la sección 9 |
| Exigir y auditar | Ketanolab S.R.L. ante proveedores independientes o clientes | Pactar en contrato el nivel requerido (sección 9) y comprobar su cumplimiento con evidencia |

Principio rector: **la seguridad se diseña desde el inicio del proyecto y no como corrección tardía.**

## 3. Alcance

Aplica al software que Ketanolab S.R.L. desarrolle, mantenga o asesore: aplicaciones web y APIs, aplicaciones móviles, servicios apoyados en plataformas gestionadas en la nube (Firebase, Supabase o equivalentes), soluciones de visión computacional e inteligencia artificial, y la infraestructura asociada (servidores, contenedores, dominios, repositorios y cuentas de publicación).

Los resultados experimentales que respaldan esta revisión provienen exclusivamente de los laboratorios académicos Chiqui Market (LAB-A) y VíaPass (LAB-B) con datos sintéticos; los plazos y umbrales operativos internos quedan sujetos a adopción por la dirección de la empresa.

## 4. Marco normativo y técnico de referencia

| Referencia | Aporte específico al manual |
|---|---|
| ISO/IEC 27001:2022 | Establecimiento de reglas de ingeniería y desarrollo seguro dentro del sistema de gestión (Anexo A 8.25 a 8.33) |
| ISO/IEC 27002:2022 | Controles de acceso al código (8.4), ciclo de vida seguro (8.25), requisitos (8.26), arquitectura (8.27), codificación (8.28), pruebas (8.29), terceros (8.30), separación de ambientes (8.31), cambios (8.32) y datos de prueba (8.33) |
| ISO/IEC 27005:2022 | Identificación, análisis y valoración de riesgos aplicada al modelado de amenazas |
| ISO/IEC 27034 | Integración de controles verificables de seguridad de aplicaciones en el ciclo de vida |
| ISO/IEC 27017 y 27018 | Controles de seguridad y protección de datos personales en servicios en la nube |
| ISO/IEC 27701 | Gestión de privacidad en el tratamiento de datos personales e imágenes |
| ISO/IEC 42001:2023 | Gobernanza y trazabilidad de sistemas de inteligencia artificial y visión computacional |
| OWASP Top 10:2025 | Categorías críticas de riesgo en aplicaciones web modernas |
| OWASP ASVS 5.0.0 | Requisitos técnicos verificables de autenticación, sesión, acceso, validación, salida y configuración |
| OWASP MASVS | Requisitos de seguridad y verificación para aplicaciones móviles |
| NIST SP 800-218 (SSDF) | Prácticas de desarrollo seguro, revisión de código, pruebas y cadena de suministro |
| ISO/IEC 27003:2017 e ISO 31000:2018 | Guía de implantación progresiva del SGSI y principios generales de gestión y evaluación del riesgo |
| COBIT 2019 y COSO 2013 | Objetivos de gobierno y gestión tecnológica (APO12, APO13, BAI03, BAI06, DSS04, DSS05) y estructura de control interno |
| ISO 19011 | Trazabilidad entre criterios, pruebas, hallazgos y verificación de seguimiento de las reglas |
| Normativa boliviana | Constitución Política del Estado (arts. 21 y 130 sobre privacidad), Ley 164 y D.S. 1793 (TIC y seguridad informática), Ley 1322 y D.S. 24582 (derechos de autor y titularidad de software por encargo) |

## 5. Principios de ingeniería segura

1. **Seguridad por diseño:** los controles se definen junto con los requisitos funcionales.
2. **Mínimo privilegio:** cada cuenta, rol, proceso e integrante opera únicamente con los permisos indispensables.
3. **Denegación por defecto:** toda ruta u operación no autorizada explícitamente permanece bloqueada.
4. **Desconfianza en la entrada del cliente:** parámetros, cabeceras, precios, roles e identificadores provenientes del cliente se validan y recalculan en el servidor.
5. **Defensa en profundidad:** controles complementarios en base de datos, servidor y navegador contienen el impacto si una capa falla.
6. **Minimización de datos:** solo se recolectan y conservan los datos estrictamente necesarios para el proceso.
7. **Secretos fuera del código:** credenciales, llaves y tokens residen en variables de entorno o bóvedas seguras, nunca en el repositorio.
8. **Trazabilidad completa:** cada cambio, revisión, prueba e incidente conserva autor, fecha y versión identificable.
9. **Fallo seguro:** ante cualquier excepción se niega la operación y se entrega un mensaje genérico sin exponer estructura interna.
10. **Proporcionalidad:** la profundidad de los controles escala según la criticidad y etapa del producto (sección 9).

## 6. Roles mínimos y separación de funciones

En equipos pequeños una persona puede asumir más de una función operativa, pero **quien escribe o corrige un cambio nunca puede ser quien apruebe su integración ni quien valide su prueba de cierre**.

| Rol | Responsabilidad de control |
|---|---|
| Responsable del proyecto | Define el nivel de exigencia (sección 9), formaliza alcance, aprueba excepciones fundadas y autoriza la entrega |
| Desarrollador | Implementa las reglas aplicables de este manual y comprueba su trabajo con la lista de la sección 11 |
| Revisor independiente | Examina el código de otro autor antes de integrarlo a la rama principal y verifica las pruebas de corrección |
| Custodio de cuentas y activos | Administra la organización de repositorios, dominios, nube, 2FA, gestor de secretos y respaldos verificados |

## 7. Reglas por fase del ciclo de vida

Cada regla posee un identificador `R-xx` para su referencia en revisiones, auditorías y contratos. **[M]** indica regla obligatoria en todo proyecto; **[R]** indica regla recomendada en prototipos iniciales y obligatoria a partir del Nivel 2 o Nivel 3 (sección 9).

### 7.0 Idea y modelo de negocio (ISO/IEC 27002 5.8, 5.32 y 5.34)

| Código | Regla |
|---|---|
| R-01 [M] | Identificar desde el diseño del negocio qué datos tratará el sistema (personales, financieros, salud, imágenes, ubicación) y el impacto de su filtración, alteración o indisponibilidad |
| R-02 [M] | Aplicar minimización de datos: no solicitar ni almacenar atributos que no sean indispensables para la operación |
| R-03 [R] | Incorporar los recursos de seguridad (alojamiento, respaldos, certificados y tiempo de revisión) en el presupuesto y propuesta al cliente |
| R-04 [M] | Registrar dominios, cuentas de nube, tiendas y repositorios a nombre de Ketanolab S.R.L. o del cliente titular, nunca exclusivamente en cuentas personales |

### 7.1 Requisitos (ISO/IEC 27002 8.26)

| Código | Regla |
|---|---|
| R-05 [M] | Especificar requisitos de seguridad junto con los funcionales: autenticación con verificación incondicional de credenciales, matriz de roles por operación, datos protegidos, bitácoras, respaldos y acuerdo escrito de alcance antes de ejecutar pruebas |
| R-06 [R] | Seleccionar como línea base verificable los requisitos aplicables de OWASP ASVS Nivel 1 (web/API) o OWASP MASVS (móvil) |
| R-07 [M] | Cuando existan datos personales, definir consentimiento, finalidad declarada, plazo de retención y mecanismo de supresión |

### 7.2 Diseño y arquitectura (ISO/IEC 27002 8.27 y 8.31)

| Código | Regla |
|---|---|
| R-08 [M] | Elaborar un modelo de amenazas de una página (Anexo B, guía STRIDE) antes de codificar módulos críticos o al modificar la arquitectura |
| R-09 [M] | Separar ambientes de desarrollo, pruebas y producción con bases de datos, sesiones, puertos y credenciales independientes |
| R-10 [M] | Comprobar la autorización por función y rol en el servidor o en políticas del motor de datos en cada ruta, incluidos reportes y paneles administrativos; nunca depender de ocultar botones en la interfaz |
| R-11 [M] | Verificar en cada consulta o mutación por identificador que el registro pertenece al usuario autenticado o a su organización, documentando de forma explícita las excepciones para roles administrativos u operativos |
| R-12 [R] | Priorizar pasarelas de pago certificadas y proveedores de identidad probados antes que implementaciones propias desde cero |

### 7.3 Codificación segura y lógica transaccional (ISO/IEC 27002 8.24 y 8.28)

| Código | Regla |
|---|---|
| R-13 [M] | Validar toda entrada en el servidor mediante listas de campos y valores permitidos, excluyendo atributos de privilegio (`role`, permisos, estados internos) en ediciones de perfil y comprobando unicidad previa (correo, placa, código) para responder con error funcional 400/409 y no con excepción 500 |
| R-14 [M] | Utilizar exclusivamente consultas parametrizadas o sentencias preparadas (`PDO::prepare` o parámetros enlazados); prohibido concatenar variables del usuario en SQL, comandos del sistema o rutas de archivos |
| R-15 [M] | Codificar o escapar toda salida según su contexto; en el navegador insertar contenido originado por usuarios con `textContent` o equivalente seguro y prohibir `innerHTML` sin sanitización estricta |
| R-16 [M] | Almacenar contraseñas únicamente con algoritmos específicos de derivación (`Argon2id`, `bcrypt` o `scrypt`), verificándolas siempre mediante funciones constantes del lenguaje (`password_verify` o equivalente) |
| R-17 [M] | Emplear bibliotecas criptográficas estándar y protocolos vigentes (TLS 1.2 o superior, AES-GCM, ChaCha20), sin diseñar algoritmos propios |
| R-18 [M] | Entregar al cliente mensajes de error genéricos ante fallos inesperados; registrar trazas, consultas y detalles técnicos únicamente en bitácoras internas protegidas |
| R-19 [M] | Revisar todo fragmento generado con asistentes de inteligencia artificial bajo los mismos criterios de seguridad y prohibir el envío de secretos o datos confidenciales de clientes a servicios externos no autorizados |
| R-50 [M] | Exigir verificación de token CSRF vinculado a la sesión en toda operación que cambie estado y emplear únicamente métodos HTTP de escritura (`POST`, `PUT`, `PATCH`, `DELETE`); las solicitudes `GET` y `HEAD` no deben modificar datos |
| R-51 [M] | Calcular precios, tarifas, descuentos, recargas, impuestos y totales exclusivamente en el servidor a partir de registros maestros autorizados, ignorando o rechazando importes enviados por el cliente |
| R-52 [M] | En toda exportación a CSV o planilla de cálculo, neutralizar celdas cuyo contenido comience con `=`, `+`, `-`, `@`, tabulación, retorno de carro o carácter nulo (`\0`) anteponiendo comilla simple o formato seguro |
| R-53 [M] | Garantizar unicidad e idempotencia en operaciones transaccionales o repetibles mediante identificador único con restricción `UNIQUE` en base de datos y ejecución atómica, devolviendo el resultado previo o código 409 sin duplicar cargos |

### 7.4 Dependencias y cadena de suministro (ISO/IEC 27002 5.21, 8.8 y 8.30)

| Código | Regla |
|---|---|
| R-20 [M] | Versionar archivos de bloqueo (`package-lock.json`, `composer.lock` o equivalentes), realizar instalaciones reproducibles (`npm ci`) y declarar explícitamente las versiones requeridas de motores (`PHP`, `Node.js`, `SQLite`, contenedores) |
| R-21 [M] | Mantener activas alertas de vulnerabilidades en dependencias y motores de ejecución, atendiendo avisos críticos o altos dentro de los 7 días |
| R-22 [R] | Evitar actualizar a versiones recién publicadas sin revisión de notas de cambio, salvo parches de seguridad urgentes |
| R-23 [R] | Restringir o auditar scripts automáticos de posinstalación de paquetes de terceros |
| R-24 [M] | Verificar mantenimiento activo, reputación y nombre exacto de cada librería antes de incorporarla al proyecto |
| R-25 [R] | Generar inventario formal de componentes de software (SBOM) en sistemas de Nivel 3 |

### 7.5 Secretos, cuentas y control de código fuente (ISO/IEC 27002 5.17, 5.18, 8.4, 8.5 y 8.32)

| Código | Regla |
|---|---|
| R-26 [M] | Mantener todo secreto fuera del código fuente mediante variables de entorno o gestores dedicados, excluyendo en `.gitignore` archivos `.env`, llaves privadas, almacenes de certificados y bases locales |
| R-27 [M] | Activar detección automática de secretos en repositorios; ante cualquier exposición accidental, rotar la credencial de inmediato |
| R-28 [M] | Alojar repositorios en una organización corporativa con 2FA obligatorio y permisos asignados por función |
| R-29 [M] | Proteger la rama principal exigiendo solicitud de integración revisada por otro integrante y verificaciones automáticas aprobadas, conservando trazabilidad por commit |
| R-30 [M] | Compartir credenciales operativas únicamente mediante gestor de contraseñas cifrado de equipo, nunca por mensajería instantánea o correo |
| R-31 [M] | Revocar el mismo día todos los accesos lógicos de cualquier integrante o proveedor que concluya su participación |

### 7.6 Pruebas de seguridad (ISO/IEC 27002 8.29 y 8.33)

| Código | Regla |
|---|---|
| R-32 [M] | Ejecutar análisis estático (SAST) o validaciones automatizadas de seguridad en cada integración de cambios |
| R-33 [R] | Ejecutar análisis dinámico (DAST) sobre ambiente de pruebas antes de liberar versiones mayores |
| R-34 [M] | Ejecutar pruebas manuales dirigidas con un caso legítimo y un caso de abuso para autenticación, acceso a recursos ajenos, cambio de rol, alteración de montos, reenvío de eventos y CSRF |
| R-35 [M] | Utilizar exclusivamente datos sintéticos o anonimizados en ambientes de desarrollo, laboratorio y demostración |
| R-36 [R] | Analizar paquetes móviles (`APK` o `IPA`) antes de su publicación en tiendas |

### 7.7 Despliegue y configuración (ISO/IEC 27002 8.9, 8.20, 8.24 y 8.31)

| Código | Regla |
|---|---|
| R-37 [M] | Servir toda aplicación productiva exclusivamente sobre HTTPS con certificado vigente del dominio propio y renovación automatizada |
| R-38 [M] | Endurecer servidores y aplicaciones: eliminar u ocultar rutas de diagnóstico o depuración (`/api/debug`), prohibir exposición de `password_hash` o esquemas, retirar cabeceras de versión (`X-Powered-By`, `expose_php = Off`, `ServerTokens Prod`), bloquear descarga de archivos internos y limitar escucha de red al alcance previsto |
| R-39 [M] | Emitir desde una capa común encabezados HTTP de seguridad: `Content-Security-Policy`, `X-Frame-Options` o `frame-ancestors`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` y `Strict-Transport-Security` (bajo HTTPS), verificando que la interfaz opere sin errores |
| R-40 [M] | Ejecutar despliegues mediante procedimientos automatizados o scripts versionados y reproducibles, sin ediciones manuales en producción |
| R-41 [R] | Otorgar a los procesos de integración y despliegue permisos mínimos y credenciales temporales |

### 7.8 Operación, registros, parches, respaldos e incidentes (ISO/IEC 27002 5.24 a 5.30, 8.13, 8.15 y 8.16)

| Código | Regla |
|---|---|
| R-42 [M] | Registrar en bitácora inicios y cierres de sesión, intentos fallidos, cambios de privilegio, operaciones críticas y errores internos, sin almacenar contraseñas ni tokens de sesión, con retención mínima de 90 días |
| R-43 [M] | Aplicar actualizaciones críticas de sistema operativo, servidor web, motor de base de datos e intérprete en un plazo máximo de 7 días |
| R-44 [M] | Mantener respaldos consistentes en destino aislado bajo esquema 3-2-1, cifrados, verificando integridad estructural y realizando al menos una prueba trimestral de restauración conciliada (conteos y saldos) |
| R-45 [R] | Definir objetivos de tiempo y punto de recuperación (RTO y RPO) acordes al negocio y medir su cumplimiento en los ensayos de restauración |
| R-46 [M] | Mantener disponible y asignado el procedimiento de respuesta a incidentes de la sección 13 |

### 7.9 Entrega, custodia y retiro (ISO/IEC 27002 5.14 y 8.10)

| Código | Regla |
|---|---|
| R-47 [M] | Formalizar acta de entrega con inventario de código, documentación, transferencia de cuentas, lista de dependencias, huellas SHA-256 de evidencias o paquetes críticos y registro de acuerdos o pendientes de seguimiento |
| R-48 [M] | Suprimir de forma segura los datos del cliente al concluir el servicio cuando no exista obligación de custodia, dejando constancia escrita |
| R-49 [M] | Al retirar un sistema o entorno, desactivar servicios, eliminar datos sensibles y resguardar el dominio frente a suplantación |

## 8. Guías específicas por tipo de proyecto

### 8.1 Aplicaciones web y APIs (OWASP Top 10:2025 y ASVS 5.0.0)

| Categoría OWASP Top 10:2025 | Reglas mínimas aplicables |
|---|---|
| A01 Control de acceso roto | R-10, R-11, R-34 y R-50 (autorización por función y objeto, CSRF y métodos seguros) |
| A02 Configuración de seguridad incorrecta | R-09, R-38 y R-39 (sin `/api/debug`, sin versiones expuestas y con cabeceras HTTP completas) |
| A03 Fallas en la cadena de suministro | R-20 a R-25 y R-43 |
| A04 Fallas criptográficas | R-16, R-17 y R-37 |
| A05 Inyección | R-13, R-14, R-15 y R-52 (SQL parametrizado, DOM seguro y neutralización CSV) |
| A06 Diseño inseguro | R-08, R-51 y R-53 (modelo de amenazas, precios en servidor e idempotencia de eventos) |
| A07 Fallas de autenticación | R-05, R-16 y R-28 (verificación incondicional, rotación e invalidación de sesión y 2FA) |
| A08 Fallas de integridad de software o datos | R-20, R-29, R-40 y R-53 |
| A09 Fallas en registros y monitoreo | R-42 |
| A10 Manejo incorrecto de condiciones excepcionales | R-13 y R-18 (validación previa de duplicados y errores genéricos al cliente) |

En rutas de API se exige además limitación de tasa de solicitudes, respuesta limitada a los campos estrictamente necesarios (nunca `password_hash`) y protección de cualquier documentación interactiva en producción.

### 8.2 Aplicaciones móviles (OWASP MASVS)

- Tratar la aplicación móvil como cliente no confiable: toda autorización, precio y validación reside en el servidor (R-10 y R-51).
- No incrustar llaves privadas ni secretos de servidor en el paquete distribuido.
- Resguardar credenciales locales en almacenamiento cifrado del sistema (`Android Keystore` o `iOS Keychain`).
- Exigir tráfico exclusivo por HTTPS, desactivar depuración y respaldos locales no cifrados en compilaciones de producción y solicitar únicamente permisos indispensables del dispositivo.

### 8.3 Plataformas gestionadas como servicio (Firebase, Supabase y equivalentes)

| Código | Regla |
|---|---|
| R-60 [M] | En Supabase, activar seguridad a nivel de fila (Row Level Security) en todas las tablas con políticas por titular y mantener la llave `service_role` exclusivamente en servidor |
| R-61 [M] | En Firebase, prohibir reglas abiertas de prueba en Firestore, Realtime Database y Storage, comprobándolas con simulador antes de desplegar |
| R-62 [M] | Restringir llaves públicas por dominio o identificador de aplicación y habilitar verificación de cliente (App Check o equivalente) |
| R-63 [M] | Ejecutar antes de cada publicación una prueba de lectura y escritura anónima con la llave pública para confirmar que ningún dato privado quede expuesto |

### 8.4 Visión computacional, cámaras e inteligencia artificial (ISO/IEC 27701 y 42001)

| Código | Regla |
|---|---|
| R-64 [M] | Señalizar la presencia de cámaras en obra o recinto y acordar por escrito con el cliente la finalidad exclusiva del monitoreo |
| R-65 [M] | Cambiar credenciales por defecto en cámaras IP, actualizar firmware y conectar flujos RTSP o paneles solo por red privada o túnel cifrado |
| R-66 [M] | Cifrar videos y conjuntos de datos en tránsito y reposo, restringir acceso y aplicar borrado automático al vencer el periodo contractual |
| R-67 [R] | Priorizar procesamiento en el borde enviando métricas o alertas en lugar de flujo continuo de video cuando el caso lo permita |
| R-68 [R] | Difuminar rostros o placas en material destinado a entrenamiento o demostración cuando la identificación no sea indispensable |
| R-69 [M] | Documentar licencia y origen de conjuntos de datos y modelos preentrenados; no reutilizar datos de un cliente para otro sin autorización escrita |
| R-70 [R] | Registrar versión del modelo desplegado, métricas de desempeño y tasa conocida de falsos positivos y negativos |

### 8.5 Registro de usuarios, eventos y pagos digitales

- Recolectar únicamente los datos requeridos del participante y obtener consentimiento expreso para comunicaciones comerciales.
- Delegar cobros con tarjeta en pasarelas certificadas sin almacenar datos sensibles de pago, validando siempre en servidor el monto oficial y la confirmación firmada de la transacción (R-51 y R-53).
- Emplear códigos QR o comprobantes de acceso firmados o de uso único verificados atómicamente en servidor.

## 9. Niveles de exigencia según etapa y riesgo del proyecto

| Nivel | Criterio de aplicación | Reglas exigidas |
|---|---|---|
| Nivel 1 · Prototipo o MVP | Validación inicial con usuarios acotados y sin datos sensibles reales | Todas las reglas [M] de 7.0, 7.2, 7.3 (incluidas R-50 a R-53) y 7.5; R-35, R-37, R-38; R-60 a R-63 si usa BaaS; R-44 con respaldo semanal |
| Nivel 2 · Producto con clientes | Operación comercial, cobros, cuentas reales o contratos empresariales | Todas las reglas [M] del manual más R-06, R-21, R-33 y R-45 |
| Nivel 3 · Escala o alta sensibilidad | Datos financieros, salud, menores, video identificable, sector público o más de 10 000 usuarios | Todas las reglas [M] y [R], inventario SBOM (R-25), política formal de privacidad y evaluación técnica independiente anual |

## 10. Diagnóstico rápido para asesoría de emprendimientos

| N.º | Pregunta de verificación | Reglas asociadas |
|---|---|---|
| 1 | ¿Están identificados los datos personales o críticos del producto y el impacto de su exposición? | R-01, R-02 |
| 2 | ¿Dominios, repositorios y cuentas de nube están a nombre de la empresa y no de una cuenta personal? | R-04 |
| 3 | ¿Todas las cuentas administrativas y de código tienen segundo factor (2FA) activo? | R-28 |
| 4 | ¿Se utiliza un gestor de contraseñas cifrado en lugar de enviar claves por mensajería? | R-30 |
| 5 | ¿El repositorio está libre de secretos y cuenta con escaneo automático activo? | R-26, R-27 |
| 6 | ¿Un integrante distinto del autor revisa cada cambio antes de fusionarlo a la rama principal? | R-29 |
| 7 | ¿Se revisa con rigor de seguridad el código generado con asistentes de IA? | R-19 |
| 8 | ¿Toda ruta verifica sesión, rol y pertenencia del registro en el servidor? | R-10, R-11 |
| 9 | ¿Las mutaciones exigen token CSRF y rechazan modificaciones por método GET? | R-50 |
| 10 | ¿Precios, tarifas y cargos únicos se calculan y controlan exclusivamente en el servidor? | R-51, R-53 |
| 11 | ¿Las consultas son parametrizadas y las salidas al DOM o CSV se neutralizan? | R-14, R-15, R-52 |
| 12 | Si emplean Firebase o Supabase, ¿se comprobó que el acceso anónimo no lee datos privados? | R-60 a R-63 |
| 13 | ¿Existen archivos de bloqueo, versiones fijadas de motores y alertas de vulnerabilidades? | R-20, R-21 |
| 14 | ¿Desarrollo, pruebas y producción están separados y las pruebas usan solo datos sintéticos? | R-09, R-35 |
| 15 | ¿El sistema opera en HTTPS con cabeceras de seguridad y sin rutas `/api/debug` ni versiones expuestas? | R-37, R-38, R-39 |
| 16 | ¿Los errores al usuario son genéricos y los duplicados se validan sin generar fallos 500? | R-13, R-18 |
| 17 | ¿Existen respaldos aislados (3-2-1) y se probó su restauración conciliando saldos y conteos? | R-44, R-45 |
| 18 | ¿Se registran eventos de sesión, permisos y errores sin guardar secretos en la bitácora? | R-42 |
| 19 | ¿Se revocan accesos el mismo día de salida y existen acuerdos de confidencialidad y titularidad? | R-31, R-47 |
| 20 | ¿El equipo dispone de un procedimiento claro de respuesta a incidentes y política de privacidad veraz? | R-07, R-46 |

Interpretación orientativa: 18 a 20 respuestas afirmativas reflejan control maduro; 12 a 17 requieren plan de cierre en 1 a 3 meses; menos de 12 exige priorizar de inmediato las preguntas 2, 3, 5, 8, 10, 11, 15 y 17 antes de escalar operaciones.

## 11. Lista de verificación previa a entrega (criterio de salida)

Ninguna versión o corrección se libera a producción sin comprobar los puntos aplicables:

- Requisitos funcionales, matriz de roles y modelo de amenazas revisados (R-05 y R-08).
- Revisión de código aprobada por un integrante distinto del autor, incluido código asistido por IA (R-19 y R-29).
- Consultas parametrizadas, validación de entradas sin asignación indebida de rol y control previo de duplicados (R-13 y R-14).
- Autorización por función y prueba negativa de acceso a recursos de otro titular superadas (R-10, R-11 y R-34).
- Protección CSRF activa en mutaciones y ausencia de cambios de estado por GET (R-50).
- Cálculo de precios y tarifas en servidor e idempotencia verificada ante reenvío de eventos (R-51 y R-53).
- Salidas escapadas en DOM (`textContent`) y exportaciones CSV neutralizadas (R-15 y R-52).
- Sin secretos en repositorio y sin vulnerabilidades críticas abiertas en dependencias o intérprete (R-20, R-21 y R-27).
- Reglas de plataformas BaaS comprobadas con y sin sesión cuando aplique (R-63).
- HTTPS activo, cabeceras HTTP de seguridad presentes y rutas de depuración o versiones deshabilitadas (R-37, R-38 y R-39).
- Mensajes de error genéricos al cliente y bitácora operativa sin datos sensibles (R-18 y R-42).
- Respaldo previo verificado, despliegue reproducible y acta o registro de versión emitido (R-40, R-44 y R-47).

## 12. Herramientas gratuitas recomendadas

| Categoría | Herramientas de referencia |
|---|---|
| Gestión de contraseñas | Bitwarden, KeePassXC |
| Detección de secretos | GitHub Secret Scanning, Gitleaks, TruffleHog |
| Vigilancia de dependencias | Dependabot, Renovate, `npm audit`, OSV-Scanner, Trivy |
| Análisis estático (SAST) | Semgrep, CodeQL, SonarQube Community |
| Análisis dinámico (DAST) | OWASP ZAP |
| Seguridad móvil | MobSF |
| Verificación TLS y cabeceras | SSL Labs, SecurityHeaders, Let's Encrypt |
| Modelado de amenazas | OWASP Threat Dragon |
| Respaldos verificables | Restic, BorgBackup y copias nativas verificadas con `integrity_check` y SHA-256 |

## 13. Procedimiento de respuesta a incidentes

| Etapa | Actuación requerida | Ventana objetivo |
|---|---|---|
| 1. Detectar y reportar | Notificar de inmediato al responsable del proyecto y a la gerencia de Ketanolab S.R.L. ante accesos anómalos, exposición de datos o caída no explicada | Inmediato |
| 2. Contener | Rotar credenciales comprometidas, invalidar sesiones activas, aislar el servicio o deshabilitar la ruta afectada preservando bitácoras y evidencia | Primeras 2 horas |
| 3. Evaluar alcance | Determinar sistemas, versiones, registros y titulares afectados, así como el vector de entrada | Primeras 24 horas |
| 4. Comunicar | Informar al cliente titular con hechos verificados; en entidades públicas coordinar con su unidad tecnológica y el CGII de AGETIC cuando corresponda | Primeras 72 horas |
| 5. Recuperar | Restaurar desde copia íntegra conciliada, aplicar y probar la corrección con revisor independiente y reforzar monitoreo | Según RTO definido |
| 6. Aprender | Documentar causa raíz, impacto y lecciones aprendidas, actualizando reglas y pruebas del manual si fuera necesario | Dentro de 14 días |

## 14. Régimen de cumplimiento y excepciones

- La omisión de una regla obligatoria **[M]** en un proyecto activo se registra como hallazgo interno y bloquea el cierre de entrega hasta su corrección o excepción fundada.
- Toda excepción temporal requiere autorización escrita del responsable del proyecto indicando motivo técnico, riesgo residual asumido, control compensatorio y fecha de caducidad.
- Los acuerdos con desarrolladores externos o proveedores independientes deben referenciar expresamente este manual y el nivel exigido (ISO/IEC 27002:2022 control 8.30).

## 15. Matriz de trazabilidad con hallazgos y pruebas de la auditoría

| Hallazgo o control evaluado | Cédulas de respaldo | Reglas KL-MDS-01 vinculadas | Referencia técnica externa |
|---|---|---|---|
| H-001 Inyección SQL en login y búsqueda | LC-ACC-01, LC-COD-01, LC-COD-05 (D1) | R-14, R-05, R-16 | OWASP ASVS 1.2.4; ISO 27002 8.28; SSDF PW.5.1 |
| H-002 Falta de pertenencia por objeto (IDOR/BOLA) | LC-ACC-02 | R-11, R-10, R-34 | OWASP ASVS 8.2.2; ISO 27002 5.15 |
| H-003 Asignación masiva de rol en perfil | LC-ACC-03 | R-13, R-10 | OWASP ASVS 8.2.1; ISO 27002 5.15, 8.28 |
| H-004 Operación ejecutada por rol no autorizado | LC-ACC-03 | R-10, R-34 | OWASP ASVS 8.2.1; ISO 27002 5.15 |
| H-005 Mutaciones aceptadas sin token CSRF | LC-ACC-04 | R-50 | OWASP ASVS 3.5.1; ISO 27002 8.28 |
| H-006 Modificación de estado mediante GET | LC-ACC-04 | R-50 | OWASP ASVS 3.5.2; ISO 27002 8.28 |
| H-007 Reportes expuestos sin autenticación | LC-ACC-05 | R-10, R-05, R-34 | OWASP ASVS 8.2.1; ISO 27002 5.15 |
| H-008 XSS almacenado en reseñas | LC-COD-02, LC-COD-05 (D2) | R-15, R-39 | OWASP ASVS 3.2.2; ISO 27002 8.28 |
| H-009 Precio y tarifa fijados por el cliente | LC-COD-03, LC-DAT-02, LC-COD-05 (D3/D4) | R-51 | OWASP ASVS 2.2.2, 8.2.3; ISO 27002 8.28 |
| H-010 Fórmula inyectada en exportación CSV | LC-COD-04, LC-COD-05 (D5) | R-52 | OWASP ASVS 1.2.10; ISO 27002 8.28 |
| H-011 Exposición de errores internos y obs. de unicidad | LC-COD-04, LC-COD-05 (D6) | R-18, R-13 | OWASP ASVS 16.5.1; ISO 27002 8.28 |
| H-012 Repetición de evento con cargo duplicado | LC-DAT-01, LC-DAT-03 | R-53, R-34 | PL-06 C-08; ISO 27002 8.28 |
| H-013 Ruta `/api/debug` sin autenticación | LC-INF-03 | R-38, R-09 | OWASP ASVS 13.4.2, 13.4.5; ISO 27002 8.9, 8.31 |
| H-014 Ausencia de cabeceras de seguridad HTTP | LC-INF-03 | R-39 | OWASP ASVS 3.4.3 a 3.4.6; ISO 27002 8.9 |
| H-015 Exposición de versión PHP (`X-Powered-By`) | LC-INF-03 | R-38 | OWASP ASVS 13.4.6; ISO 27002 8.9 |
| Obs. SUM (CVE-2026-126714 y fijación de motores) | LC-SUM-01 a LC-SUM-05, LC-INF-04/05 | R-20, R-21, R-43 | ISO 27002 8.8, 8.32; SSDF PW.4 |
| Controles conformes de copia, restauración y aislamiento | LC-DAT-04, LC-DAT-05, LC-INF-01/02/04/05 | R-09, R-35, R-38, R-44, R-45 | ISO 27002 8.13, 8.31, 8.33 |
| Gobierno, revisión independiente, custodia y entrega | LC-GOB-01 a LC-GOB-05, LP-03, LP-08 | R-04, R-05, R-28, R-29, R-42, R-47 | ISO 27002 5.3, 5.8, 8.4, 8.32; ISO 19011 6.7 |

## Anexo A. Correspondencia con ISO/IEC 27002:2022

| Control ISO/IEC 27002:2022 | Reglas del manual KL-MDS-01 |
|---|---|
| 5.8 Seguridad de la información en la gestión de proyectos | R-01, R-03, R-05, R-08 |
| 5.14 Transferencia de información | R-47, R-48 |
| 5.15 Control de acceso | R-10, R-11, R-60 a R-63 |
| 5.17 Información de autenticación | R-16, R-30 |
| 5.18 Derechos de acceso | R-31 |
| 5.21 Gestión de seguridad en la cadena de suministro TIC | R-20 a R-25 |
| 5.24 a 5.28 Gestión de incidentes de seguridad | R-46 y sección 13 |
| 5.30 Preparación de las TIC para la continuidad | R-44, R-45 |
| 5.32 Derechos de propiedad intelectual | R-04, R-69 |
| 5.34 Privacidad y protección de datos personales | R-02, R-07, R-64 a R-68 |
| 8.4 Acceso al código fuente | R-26 a R-29 |
| 8.5 Autenticación segura | R-05, R-16, R-28 |
| 8.8 Gestión de vulnerabilidades técnicas | R-21, R-43 |
| 8.9 Gestión de la configuración | R-38, R-39, R-61, R-62 |
| 8.10 Eliminación de información | R-48, R-49 |
| 8.13 Respaldo de la información | R-44 |
| 8.15 y 8.16 Actividades de registro y monitoreo | R-42 |
| 8.24 Uso de criptografía | R-16, R-17, R-37, R-66 |
| 8.25 Ciclo de vida de desarrollo seguro | Capítulo 7 completo y sección 11 |
| 8.26 Requisitos de seguridad de las aplicaciones | R-05 a R-07 |
| 8.27 Arquitectura y principios de ingeniería segura | Sección 5, R-08 a R-12 |
| 8.28 Codificación segura | R-13 a R-19 y R-50 a R-53 |
| 8.29 Pruebas de seguridad en el desarrollo y aceptación | R-32 a R-36 |
| 8.30 Desarrollo externalizado | R-24 y sección 14 |
| 8.31 Separación de los entornos de desarrollo, prueba y producción | R-09, R-38 |
| 8.32 Gestión de cambios | R-29, R-40 |
| 8.33 Información de prueba | R-35 |

## Anexo B. Plantilla operativa de modelo de amenazas (STRIDE)

| Campo de identificación | Registro del proyecto |
|---|---|
| Proyecto, módulo y versión | Identificar aplicación, alcance funcional y commit o versión |
| Activos críticos protegidos | Datos personales, saldos, pedidos, credenciales, modelos o flujos de video |
| Flujo y fronteras de confianza | Usuario → navegador/app → API servidor → base de datos → servicios externos |
| Perfiles de amenaza considerados | Visitante anónimo, titular autenticado curioso, operador interno, atacante automatizado |

| Amenaza STRIDE | Escenario en el proyecto | Nivel (P × I) | Control preventivo exigido | Reglas |
|---|---|---|---|---|
| Suplantación | Elusión de login o toma de cuenta administrativa | Valorar 1 a 9 | Sentencias preparadas, `password_verify` y 2FA | R-14, R-16, R-28 |
| Manipulación | Alteración de precio, tarifa, correo o repetición de cargo | Valorar 1 a 9 | Cálculo en servidor, CSRF, métodos seguros e idempotencia | R-50, R-51, R-53 |
| Repudio | Usuario u operador desconoce una operación crítica | Valorar 1 a 9 | Bitácora con usuario, marca temporal y evento inalterable | R-42 |
| Divulgación | Consulta de pedido/vehículo ajeno o ruta `/api/debug` | Valorar 1 a 9 | Control de pertenencia por ID, sin depuración ni trazas | R-11, R-18, R-38 |
| Disponibilidad | Caída operativa o corrupción de base de datos | Valorar 1 a 9 | Límites de tasa, copia aislada 3-2-1 y restauración probada | R-44, R-45 |
| Elevación de privilegio | Envío de `role=admin` en perfil o uso de ruta de operador | Valorar 1 a 9 | Lista blanca de campos y verificación de rol en servidor | R-10, R-13 |

## 16. Referencias

- Normas internacionales, marcos y legislación: ISO/IEC 27001:2022, ISO/IEC 27002:2022, ISO/IEC 27003:2017, ISO/IEC 27005:2022, ISO/IEC 27034, ISO/IEC 27017, ISO/IEC 27018, ISO/IEC 27701, ISO/IEC 42001:2023, ISO 31000:2018, ISO 19011, OWASP Top 10:2025, OWASP ASVS 5.0.0, OWASP MASVS, NIST SP 800-218 (SSDF v1.1), COBIT 2019, COSO 2013 y contexto legal boliviano (CPE, Ley 164, D.S. 1793, Ley 1322 y D.S. 24582) catalogados en LP-07.
- Documentos del cartapacio: LP-04, LP-07, PL-05, PL-06, LC-COD-05, LC-GOB-05 (soporte EV-GOB-05-003), LR-01, LR-02, LR-03 y LR-06.
