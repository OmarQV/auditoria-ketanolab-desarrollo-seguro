# LR-02 — Carta de gerencia y recomendaciones de control interno

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LR-02 |
| Destinatario | Ketanolab S.R.L. — Roger Dante Prado Lafuente (propietario e interlocutor) |
| Responsable | Omar Quispe Vargas (coordinador del equipo auditor) |
| Revisor asignado | José Luis Gutiérrez Morales |
| Fecha de corte y revisión | Preparación al 07/12/2026; revisión interna confirmada el 08/12/2026 |
| Objeto | Recomendaciones de gobierno tecnológico, gestión del ciclo de desarrollo y control interno institucional |
| Estado de revisión | Revisado; preparada para entrega y presentación a la dirección (LR-08) |

## 2. Comunicación ejecutiva a la dirección

En cumplimiento del encargo académico de auditoría de sistemas desarrollado por el equipo de seis integrantes durante el Semestre II-2026, presentamos a la gerencia de **Ketanolab S.R.L.** las observaciones y recomendaciones de control interno derivadas del conocimiento institucional (LP-01 a LP-09), de la planificación basada en riesgos (PL-01 a PL-11) y de la ejecución de los treinta procedimientos del programa (LC-ACC, LC-COD, LC-SUM, LC-DAT, LC-INF y LC-GOB).

Como se establece en el informe técnico LR-01, los quince hallazgos de seguridad de aplicaciones (H-001 a H-015) fueron comprobados sobre los laboratorios académicos **Chiqui Market** (LAB-A) y **VíaPass** (LAB-B) en el commit 93a6733 con datos sintéticos, por lo que no se atribuyen a sistemas en producción ni a entregas comerciales de Ketanolab S.R.L. No obstante, tanto la revisión documental de gobierno como las lecciones técnicas obtenidas en ambos laboratorios permiten identificar seis ejes de fortalecimiento del control interno —estructurados con apoyo de **COSO Control Interno (2013)**, **COBIT 2019** (objetivos APO12, APO13, BAI03, BAI06, DSS04 y DSS05), **ISO/IEC 27001:2022**, **ISO/IEC 27002:2022**, **ISO/IEC 27003:2017**, **OWASP ASVS 5.0.0**, **NIST SP 800-218 (SSDF)** y **ISO 19011**— para reducir riesgos operativos, contractuales y de seguridad en los proyectos propios, encargos con clientes y asesorías a emprendimientos que conduce la empresa.

## 3. Observaciones y recomendaciones de control interno

### 3.1 CI-01 — Formalización de alcance, autorizaciones y acuerdos de seguimiento

**Situación observada (LC-GOB-01, LC-GOB-05, PL-01 y PL-11):** la definición técnica del alcance, límites de prueba y matriz de acciones presenta consistencia documental dentro del expediente, pero al corte no constan actas suscritas de autorización de pruebas, validación del organigrama funcional de referencia (LP-03) ni compromisos formales de plazos de remediación.

**Riesgo asociado:** ambigüedad sobre responsabilidades, alcance permitido de pruebas técnicas o criterios de aceptación frente a clientes, colaboradores y proveedores externos (R12 de PL-05).

**Recomendación:** suscribir antes de cada proyecto o evaluación técnica una nota breve de alcance, ambientes autorizados y restricciones de datos, y cerrar cada entrega con acta de recepción y plan de acciones con responsable y fecha acordados, conforme a las reglas R-05 y R-47 del Manual de Desarrollo Seguro (LR-05).

### 3.2 CI-02 — Separación efectiva entre desarrollo, revisión de código y verificación

**Situación observada (LP-03, LC-GOB-03, LC-INF-03 y LR-06):** en equipos reducidos es habitual que una misma persona concentre la escritura del código, la administración del repositorio y la validación funcional. En la inspección del repositorio técnico no se localizó constancia de aprobación independiente previa sobre el baseline 93a6733, y fue necesario establecer en LR-06 una regla explícita para que quien implemente una corrección no sea quien ejecute su prueba de cierre RT.

**Riesgo asociado:** integración de defectos de autorización, lógica de negocio o configuración sin detección oportuna, así como pérdida de objetividad al verificar correcciones (ISO/IEC 27002:2022 controles 5.3 y 8.32).

**Recomendación:** configurar protección de rama principal en todos los repositorios de proyecto para exigir al menos una revisión de otro integrante antes de fusionar cambios, incluido el código asistido por herramientas de inteligencia artificial, y asignar la verificación de cierre a un revisor distinto del autor (reglas R-19, R-29 y sección 6 de LR-05).

### 3.3 CI-03 — Titularidad institucional de repositorios, dominios y servicios en la nube

**Situación observada (LP-08 y LC-INF-05):** los repositorios y despliegues utilizados en el ejercicio académico se administran desde cuentas individuales de integrantes del equipo. En proyectos reales de desarrollo o consultoría, mantener activos críticos en cuentas personales dificulta la continuidad operativa y la transferencia ordenada al cliente.

**Riesgo asociado:** pérdida de control sobre código fuente, dominios, certificados, tiendas de aplicaciones o entornos de despliegue ante rotación de colaboradores o finalización de contratos (ISO/IEC 27002:2022 controles 5.18, 5.32 y 8.4; contexto legal de titularidad de obras por encargo en Ley 1322 y D.S. 24582 art. 12, así como Ley 164 y D.S. 1793).

**Recomendación:** centralizar los repositorios de Ketanolab S.R.L. bajo una organización corporativa con autenticación multifactor obligatoria (2FA), gestor de contraseñas compartido, inventario de propietarios por activo y transferencia formal al cierre de cada contrato (reglas R-04, R-28, R-30, R-31 y R-47 de LR-05).

### 3.4 CI-04 — Gobernanza de entornos, fijación de motores y vigilancia de componentes

**Situación observada (LC-SUM-01 a LC-SUM-05, LC-INF-04 y LC-INF-05):** la evaluación comprobó reproducibilidad de pruebas funcionales (44/44 aprobadas) y ausencia de dependencias externas innecesarias, pero identificó diferencias de versión entre entornos locales y de publicación (PHP 8.2.12 con aviso aplicable CVE-2026-126714 frente a PHP 8.4, y Node.js 24 frente a Node.js 26 en despliegue estático), además de no haberse ejecutado validación dinámica de contenedores por encontrarse detenido el motor Docker.

**Riesgo asociado:** comportamientos divergentes entre desarrollo y producción, o exposición a vulnerabilidades conocidas del intérprete o servidor base (R11 de PL-05; ISO/IEC 27002:2022 controles 8.8, 8.9 y 8.31).

**Recomendación:** declarar y fijar las versiones mínimas y probadas de cada motor de ejecución en los manifiestos y guías operativas, mantener archivos de bloqueo versionados, activar alertas automáticas de vulnerabilidades y aplicar parches de seguridad de motores y dependencias dentro de plazos definidos (reglas R-09, R-20, R-21, R-40 y R-43 de LR-05).

### 3.5 CI-05 — Adopción institucional del Manual de Desarrollo Seguro y su lista de entrega

**Situación observada (LR-01, LR-03 y LC-COD-05):** las pruebas sobre el modo vulnerable de los laboratorios evidenciaron el impacto directo de omitir controles básicos en servidor: inyección SQL (H-001), acceso a objetos ajenos y elevación de rol (H-002 a H-004), mutaciones sin CSRF o por método GET (H-005 y H-006), XSS almacenado (H-008), precios fijados por el cliente (H-009), fórmulas en CSV (H-010), cargos repetidos por falta de idempotencia (H-012) y rutas de depuración o cabeceras ausentes (H-011, H-013 a H-015). El contraste con el modo corregido demostró que reglas concretas y verificables previenen estas fallas sin afectar la operación legítima.

**Riesgo asociado:** recurrencia de vulnerabilidades de alto impacto en prototipos, productos propios o proyectos asesorados cuando la seguridad no se verifica antes de cada entrega.

**Recomendación:** adoptar formalmente el Manual de Desarrollo Seguro revisado (LR-05, código KL-MDS-01), aplicar su clasificación proporcional por niveles (prototipo, producto con clientes y escala/datos sensibles) y exigir su lista de verificación de entrega (sección 11 de LR-05) antes de liberar cualquier versión.

### 3.6 CI-06 — Completitud de carpeta legal, custodia con huella criptográfica y pruebas de restauración

**Situación observada (LP-02, LP-02-NIT, LC-GOB-04, LC-DAT-04 y LC-DAT-05):** la entidad aportó las certificaciones SIAT y SEPREC (custodiadas localmente con síntesis verificables en el legajo permanente), quedando reservado el separador LP-02-NIT para la copia del certificado NIT. En el plano técnico, los ensayos de respaldo y restauración confirmaron integridad y conciliación en destino aislado, mientras que la revisión documental destacó la utilidad de conservar huellas SHA-256 y separar originales restringidos de copias saneadas.

**Riesgo asociado:** observaciones administrativas por documentación legal incompleta o imposibilidad de recuperar datos íntegros dentro de tiempos aceptables ante un incidente operativo (R10 y R12 de PL-05).

**Recomendación:** completar la incorporación física de LP-02-NIT en la carpeta restringida del encargo, exigir en proyectos productivos respaldos bajo esquema 3-2-1 con definición explícita de RTO y RPO y al menos una prueba trimestral de restauración conciliada (reglas R-44 y R-45 de LR-05).

## 4. Matriz resumen para decisión de la gerencia

| Código | Recomendación de control interno | Función destinataria (LP-03) | Prioridad | Reglas LR-05 |
|---|---|---|---|---|
| CI-01 | Formalizar alcance, autorizaciones de prueba, actas de entrega y acuerdos de seguimiento | Dirección y administración | Alta | R-05, R-47 |
| CI-02 | Separar autoría de código, aprobación de integración y prueba de verificación | Desarrollo y calidad/seguridad | Alta | R-19, R-29 |
| CI-03 | Centralizar repositorios, dominios y cuentas en organización corporativa con 2FA | Representación legal y operación | Alta | R-04, R-28, R-30 |
| CI-04 | Fijar versiones de motores, vigilar avisos de componentes y homologar ambientes | Operación, soporte y desarrollo | Media | R-09, R-20, R-21, R-43 |
| CI-05 | Adoptar el Manual KL-MDS-01 (LR-05) y su lista de verificación previa a entrega | Dirección, desarrollo y asesoría | Alta | Capítulo 7 y sección 11 |
| CI-06 | Completar soporte LP-02-NIT y estandarizar respaldos con restauración conciliada | Administración y operación | Media | R-44, R-45, R-47 |

## 5. Referencias

- Normativa y marcos de referencia (LP-07): COSO Control Interno 2013, COBIT 2019, ISO/IEC 27001:2022, ISO/IEC 27002:2022, ISO/IEC 27003:2017, ISO/IEC 27005:2022, ISO 19011, OWASP ASVS 5.0.0, NIST SP 800-218 (SSDF) y contexto legal boliviano (CPE, Ley 164, D.S. 1793, Ley 1322 y D.S. 24582).
- Legajo permanente: LP-01, LP-02, LP-02-NIT, LP-02-SIAT, LP-02-SEPREC, LP-03 y LP-08.
- Legajo de planificación y corriente: PL-05, PL-06, PL-11, LC-GOB-01 a LC-GOB-05, LC-SUM-01 a LC-SUM-05 y LC-DAT-04/LC-DAT-05.
- Legajo de resumen: LR-01 (informe técnico), LR-05 (Manual de Desarrollo Seguro revisado), LR-06 (plan de acción) y LR-08 (acta de entrega).
