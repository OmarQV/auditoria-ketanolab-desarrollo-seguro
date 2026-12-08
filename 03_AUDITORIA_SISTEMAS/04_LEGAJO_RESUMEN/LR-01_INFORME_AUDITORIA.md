# LR-01 — Informe de auditoría

## 1. Resumen ejecutivo

Se auditaron las aplicaciones de referencia **Chiqui Market** (LAB-A, PHP/PDO_SQLite) y **VíaPass** (LAB-B, Node.js/node:sqlite), en sus modos **vulnerable** y **corregido**, como laboratorios de práctica con datos sintéticos. Se ejecutaron y revisaron **30 procedimientos** en los seis programas del encargo (ACC, COD, SUM, DAT, INF y GOB). El trabajo de campo documentó **15 hallazgos validados** y **2 observaciones técnicas**, concentrados en el modo vulnerable de ambas aplicaciones, salvo H-015 que persiste en el modo corregido de LAB-A. Los modos corregidos satisfacen, en la muestra examinada, los controles esperados para los demás escenarios evaluados. Los resultados describen el laboratorio en el commit 93a6733 y no describen sistemas de producción de Ketanolab S.R.L.

## 2. Identificación del encargo

| Campo | Registro |
|---|---|
| Código | LR-01 |
| Destinatario | Ketanolab S.R.L. (interlocutor: Roger Dante Prado Lafuente) |
| Aplicaciones evaluadas | Chiqui Market (LAB-A) y VíaPass (LAB-B) |
| Tecnologías | PHP nativo con PDO_SQLite; Node.js 24 con node:sqlite |
| Versión examinada | Repositorio técnico ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414 |
| Responsable de consolidación | Omar Quispe Vargas (coordinador) y autores de los seis programas |
| Equipo auditor | José Luis Quispe Vargas, Amílcar Quispe Santos, Jhamil Calixto Mamani Quea, Alex David Tola Julian y José Luis Gutiérrez Morales |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha de corte y revisión | Ejecución al 07/12/2026; revisión interna confirmada el 08/12/2026 |
| Estado de revisión | Revisado por el equipo auditor; sin aceptación recibida del destinatario |

## 3. Objetivo y alcance

**Objetivo:** evaluar el diseño y funcionamiento observado de controles de identidades y accesos, código, componentes, datos, infraestructura y gobierno en las dos aplicaciones de referencia, contrastando el modo vulnerable con el corregido y sustentando cada conclusión con evidencia verificable.

**Alcance:**
- LAB-A Chiqui Market y LAB-B VíaPass, modos vulnerable y corregido, ejecutados localmente en 127.0.0.1 con datos sintéticos.
- Treinta procedimientos definidos en PL-07, cinco por programa (ACC, COD, SUM, DAT, INF y GOB).
- Demostración estática publicada sin backend activo, examinada en LC-INF-05.
- Documentación institucional y de gobierno del encargo (ENT), examinada en LP-01 a LP-09 y LC-GOB-01 a LC-GOB-05.
- Exclusiones: sistemas de producción o de clientes de Ketanolab S.R.L. y ejecución dinámica de contenedores Docker/Compose.

## 4. Metodología

Cada procedimiento aplicó la secuencia establecida en PL-03, PL-09 y PL-10: identificación del entorno y commit; definición previa del criterio operacional (PL-06); ejecución del caso legítimo y del caso de contraste; registro de solicitudes, respuestas, código fuente y estado de base antes y después; cálculo de huellas SHA-256; conclusión diferenciada por objeto y modo; y revisión cruzada por un integrante distinto del autor. Los criterios técnicos y metodológicos se contrastaron con **ISO 19011** (organización, hallazgos, informe y seguimiento de auditoría), **ISO/IEC 27001:2022** e **ISO/IEC 27002:2022** (controles de seguridad de la información y desarrollo seguro), **ISO/IEC 27005:2022** e **ISO 31000:2018** (análisis y valoración de riesgos en PL-05 y LR-03), **OWASP ASVS 5.0.0** y **OWASP Top 10:2025** (verificación de seguridad en aplicaciones web y APIs), **NIST SP 800-218 (SSDF v1.1)** (prácticas de desarrollo seguro, revisión y pruebas), **COBIT 2019** y **COSO 2013** (referencias de gobierno tecnológico y control interno en LR-02), considerando como contexto legal empresarial en Bolivia la **Constitución Política del Estado**, la **Ley 164**, el **D.S. 1793**, la **Ley 1322** y el **D.S. 24582**, sin constituir una auditoría de certificación ISO.

## 5. Resultados por sistema

### 5.1 Chiqui Market (LAB-A)

En el modo **vulnerable** se comprobaron deficiencias de inyección SQL en login y búsqueda de catálogo (H-001), ausencia de verificación de pertenencia en pedidos (H-002), importe de compra fijado desde el cliente (H-009), ejecución de HTML/JavaScript en reseñas almacenadas (H-008), mutaciones aceptadas sin token CSRF (H-005), modificación de correo mediante solicitud GET (H-006), acceso a reportes sin sesión autenticada (H-007), ruta de depuración sin autenticación con exposición de hashes de contraseñas y configuración (H-013), ausencia de cabeceras de seguridad en el navegador (H-014) y exposición de mensajes internos de error (H-011). En el modo **corregido** estos escenarios son rechazados o neutralizados conforme al criterio esperado, con excepción de la cabecera `X-Powered-By` que revela la versión de PHP en ambos modos (H-015).

### 5.2 VíaPass (LAB-B)

En el modo **vulnerable** se comprobaron deficiencias de ausencia de control de pertenencia en vehículos (H-002), elevación de privilegio por asignación masiva de rol en perfil (H-003), registro de pasos de peaje ejecutado por un titular sin rol de operador (H-004), mutaciones sin token CSRF (H-005), tarifa de paso fijada por el cliente (H-009), repetición de identificador de evento con cargos duplicados (H-012), inyección de fórmulas en exportación CSV (H-010), ruta de depuración sin autenticación con exposición de configuración y esquema SQL (H-013), ausencia de cabeceras de seguridad HTTP (H-014) y exposición de mensajes internos de error (H-011). En el modo **corregido** todos estos escenarios operan dentro del control esperado en la muestra evaluada.

### 5.3 Controles satisfactorios

En ambos sistemas y modos se verificaron controles conformes en la muestra: rechazo de credenciales inválidas en cuentas ordinarias, rotación de identificador al iniciar sesión, invalidación efectiva al cerrar sesión, listados acotados a recursos del titular, rechazo de cantidades e importes negativos, bloqueo de descarga directa de archivos SQL o internos, integridad referencial y copias consistentes con restauración conciliada (LC-DAT-04 y LC-DAT-05), escucha restringida a interfaz local con bases separadas entre modos (LC-INF-01 y LC-INF-04) y demostración pública estática sin backend ni secretos (LC-INF-05).

## 6. Resumen de hallazgos por nivel de riesgo

La matriz consolidada con origen, criterio y valoración se detalla en LR-03:

| Nivel de riesgo | Cantidad | Referencias |
|---|---|---|
| Alto (10 a 16) | 8 | H-001, H-002, H-003, H-004, H-008, H-009, H-012, H-013 |
| Medio (5 a 9) | 6 | H-005, H-006, H-007, H-010, H-011, H-014 |
| Bajo (1 a 4) | 1 | H-015 |

Se registran adicionalmente dos observaciones técnicas sin hallazgo autónomo: validación previa de unicidad ante registros duplicados (LC-COD-04) y aviso de seguridad CVE-2026-126714 aplicable a la rama PHP 8.2.12 observada en entorno local (LC-SUM-03).

## 7. Limitaciones del examen

- El motor Docker permaneció detenido en los equipos de prueba; la configuración de contenedores y Compose se revisó de manera estática (LC-SUM-01, LC-INF-01 y LC-INF-04).
- No se ensayó concurrencia simultánea sobre `event_id` en LAB-B (LC-DAT-03) ni explotabilidad práctica del aviso CVE-2026-126714 en LAB-A (LC-SUM-03).
- Las observaciones iniciales de homologación del dominio DAT fueron subsanadas y verificadas con visto bueno del revisor el 08/12/2026 (LR-04), quedando las treinta cédulas revisadas y los quince hallazgos validados.
- La valoración P × I refleja la exposición técnica del objeto de laboratorio y no estima pérdidas financieras o contractuales de Ketanolab S.R.L.

## 8. Conclusión general y recomendaciones

Las aplicaciones examinadas presentan en su modo vulnerable fallas críticas y altas de autenticación, control de acceso, integridad transaccional, validación de entradas, codificación de salidas y configuración HTTP. El contraste con el modo corregido del commit 93a6733 confirma que los controles implementados corrigen catorce de los quince hallazgos en la muestra probada, restando suprimir la exposición de versión PHP (H-015) y actualizar el runtime local de PHP (PA-016). Las acciones correctivas, reglas del Manual de Desarrollo Seguro y pruebas de verificación quedan estructuradas en LR-05, LR-06 y LR-07, complementadas con las recomendaciones de gobierno y control interno dirigidas a la gerencia en LR-02.

## 9. Delimitación entre laboratorio y empresa

Los hallazgos técnicos H-001 a H-015 corresponden exclusivamente a los laboratorios académicos Chiqui Market y VíaPass construidos con escenarios deliberadamente vulnerables y datos sintéticos. Sus resultados no se atribuyen a sistemas en producción ni a servicios prestados a clientes de Ketanolab S.R.L. Las observaciones de carácter institucional y documental se tratan por separado en LR-02, LR-04 y LR-09.
