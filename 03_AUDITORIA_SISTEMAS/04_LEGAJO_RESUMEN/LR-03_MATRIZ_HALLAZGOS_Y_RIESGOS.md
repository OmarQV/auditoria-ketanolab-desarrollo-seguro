# LR-03 — Matriz de hallazgos y riesgos

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LR-03 |
| Responsable | Amílcar Quispe Santos (analista de riesgos) |
| Consolidación y revisor asignado | Omar Quispe Vargas (coordinador) |
| Fecha de corte y revisión | Ejecución al 07/12/2026; revisión y validación confirmadas el 08/12/2026 |
| Objeto evaluado | LAB-A Chiqui Market y LAB-B VíaPass, modos vulnerable y corregido, commit 93a673361d3a254faffdac4c8fd3999271635414 |
| Fuentes | Cédulas revisadas del legajo corriente (LC-ACC, LC-COD, LC-SUM, LC-DAT, LC-INF y LC-GOB), matriz PL-05 y criterios PL-06 |
| Estado de revisión | Revisado (15 hallazgos validados internamente; sin aceptación del destinatario) |

## 2. Resumen de consolidación

| Categoría | Cantidad | Detalle |
|---|---|---|
| Hallazgos validados por revisión cruzada y coordinación | 15 | H-001 a H-007 (ACC), H-008 a H-011 (COD), H-012 (DAT) y H-013 a H-015 (INF) |
| Total de hallazgos en matriz | 15 | 8 de nivel Alto, 6 de nivel Medio y 1 de nivel Bajo |
| Observaciones técnicas sin hallazgo | 2 | Validación de unicidad previa (LC-COD-04) y aviso CVE-2026-126714 en PHP 8.2.12 (LC-SUM-03) |
| Consolidaciones por causa común | 3 | Inyección SQL en H-001; IDOR entre sistemas en H-002; separación CSRF (H-005) y cabeceras (H-014) |

## 3. Matriz consolidada de hallazgos y riesgos

Metodología de valoración P × I conforme a PL-05, sustentada en **ISO/IEC 27005:2022** (cláusulas 7.3 y 7.4), **ISO 31000:2018** (cláusula 6.4) e **ISO 19011** (cláusula 6.4.8 sobre generación de hallazgos), frente a controles de **ISO/IEC 27001:2022**, **ISO/IEC 27002:2022**, **OWASP ASVS 5.0.0**, **OWASP Top 10:2025** y **NIST SP 800-218 (SSDF v1.1)**: 1 a 4 Bajo, 5 a 9 Medio, 10 a 16 Alto y 17 a 25 Crítico. La calificación describe el objeto técnico de laboratorio y no estima pérdidas reales de Ketanolab S.R.L.

| ID | Objeto | Hallazgo, origen y riesgo/criterio | P | I | Nivel |
|---|---|---|---|---|---|
| H-001 | LAB-A V | Inyección SQL por concatenación en login y búsqueda (LC-ACC-01, LC-COD-01; R01, C-01) | 4 | 4 | 16 Alto |
| H-002 | A y B V | Ausencia de control de pertenencia por identificador IDOR/BOLA (LC-ACC-02; R02, C-02) | 4 | 4 | 16 Alto |
| H-003 | LAB-B V | Elevación de privilegio por asignación masiva de rol en perfil (LC-ACC-03; R03, C-03) | 3 | 5 | 15 Alto |
| H-004 | LAB-B V | Titular ejecuta registro de pasos reservado al rol operador (LC-ACC-03; R03, C-03) | 3 | 5 | 15 Alto |
| H-005 | A y B V | Mutaciones de estado aceptadas sin verificación de token CSRF (LC-ACC-04; R07, C-04) | 3 | 3 | 9 Medio |
| H-006 | LAB-A V | Modificación de correo electrónico mediante solicitud GET (LC-ACC-04; R07, C-04) | 3 | 3 | 9 Medio |
| H-007 | LAB-A V | Exposición de reportes administrativos sin sesión autenticada (LC-ACC-05; R08, C-02/C-10) | 3 | 3 | 9 Medio |
| H-008 | LAB-A V | Ejecución de contenido HTML/JS en reseñas almacenadas XSS (LC-COD-02; R05, C-06) | 3 | 4 | 12 Alto |
| H-009 | A y B V | Precio de compra y tarifa de paso fijados desde la petición del cliente (LC-COD-03; R04, C-05) | 4 | 3 | 12 Alto |
| H-010 | LAB-B V | Exportación CSV sin neutralización de prefijos de fórmula (LC-COD-04; R09, C-07) | 3 | 2 | 6 Medio |
| H-011 | A y B V | Exposición de mensajes internos de base de datos y servidor (LC-COD-04; R08, C-10) | 3 | 3 | 9 Medio |
| H-012 | LAB-B V | Repetición de evento de paso con generación de cargos duplicados (LC-DAT-03; R06, C-08) | 4 | 3 | 12 Alto |
| H-013 | A y B V | Ruta `/api/debug` sin autenticación expone hashes, configuración y esquema (LC-INF-03; R08, C-10) | 3 | 4 | 12 Alto |
| H-014 | A y B V | Ausencia de cabeceras HTTP de seguridad en respuestas web y API (LC-INF-03; R08, C-10) | 3 | 2 | 6 Medio |
| H-015 | LAB-A V/C | Cabecera `X-Powered-By` expone la versión exacta de PHP en ambos modos (LC-INF-03; R11, C-10) | 2 | 2 | 4 Bajo |

## 4. Trazabilidad de validación, acciones y nuevas pruebas

| Hallazgo | Autor de origen | Revisor de validación | Estado al corte | Acción y prueba |
|---|---|---|---|---|
| H-001 a H-007 | Omar Quispe Vargas | Alex David Tola Julian | Validado (07/12/2026) | PA-001 a PA-007 · RT-001 a RT-007 |
| H-008 a H-011 | José Luis Quispe Vargas | Amílcar Quispe Santos | Validado (07/12/2026) | PA-008 a PA-011 · RT-008 a RT-011 |
| H-012 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales y Omar Quispe Vargas | Validado (08/12/2026) | PA-012 · RT-012 |
| H-013 a H-015 | Alex David Tola Julian | Omar Quispe Vargas | Validado (08/12/2026) | PA-013 a PA-015 · RT-013 a RT-015 |

## 5. Consolidaciones aplicadas y observaciones técnicas

| Materia | Código adoptado | Criterio de consolidación |
|---|---|---|
| Inyección SQL | H-001 | Unifica la elusión de login (LC-ACC-01) y la búsqueda concatenada (LC-COD-01) en LAB-A bajo la misma causa raíz y riesgo R01 |
| Autorización por objeto | H-002 | Agrupa el acceso a pedidos ajenos en LAB-A (CM-02) y vehículos ajenos en LAB-B (VP-01) obtenidos en LC-ACC-02 |
| Importe controlado por cliente | H-009 | Unifica la alteración de precio en LAB-A (CM-04, corroborada en LC-DAT-02) y de tarifa en LAB-B (VP-03) de LC-COD-03 |
| CSRF y cabeceras HTTP | H-005 y H-014 | Separa la falta de verificación de token CSRF (LC-ACC-04) de la ausencia de cabeceras de defensa del navegador (LC-INF-03) |
| Errores internos y depuración | H-011 y H-013 | Distingue los mensajes de excepción no controlados (LC-COD-04) de la ruta explícita de diagnóstico `/api/debug` (LC-INF-03) |

**Observaciones sin hallazgo firmado:**
- **Validación de unicidad previa en altas y ediciones (LC-COD-04):** en modo corregido los duplicados ya no filtran detalles internos de SQLite, pero devuelven código HTTP 500 en lugar de un error funcional 400/409; se incorpora a R-13 en LR-05 y a PA-011 en LR-06.
- **Componente PHP 8.2.12 con aviso CVE-2026-126714 (LC-SUM-03):** aplicable a la versión del intérprete empleada en una instalación local de prueba, sin explotabilidad confirmada en las rutas de LAB-A; se registra como acción preventiva de entorno PA-016 y prueba RT-016.

## 6. Referencias

- Normativa y criterios (LP-07): ISO/IEC 27001:2022, ISO/IEC 27002:2022, ISO/IEC 27005:2022, ISO 31000:2018, ISO 19011, OWASP ASVS 5.0.0, OWASP Top 10:2025 y NIST SP 800-218 (SSDF v1.1).
- Planificación: PL-05 (riesgos R01 a R12), PL-06 (criterios C-01 a C-12) y PL-07 (programas).
- Ejecución: LC-ACC-01 a LC-ACC-05, LC-COD-01 a LC-COD-05, LC-SUM-03, LC-DAT-01 a LC-DAT-03, LC-INF-03 y LC-GOB-02/LC-GOB-05.
- Cierre: LR-01 (informe), LR-05 (reglas del manual), LR-06 (acciones PA-001 a PA-016) y LR-07 (pruebas RT-001 a RT-016).
