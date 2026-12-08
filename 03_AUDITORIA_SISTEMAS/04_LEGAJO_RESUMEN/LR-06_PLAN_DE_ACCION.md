# LR-06 — Plan de acción, responsables y plazos

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LR-06 |
| Responsable | Omar Quispe Vargas y responsables de los seis programas |
| Revisor asignado | José Luis Gutiérrez Morales |
| Fecha de corte y revisión | Preparación al 07/12/2026; revisión confirmada el 08/12/2026 |
| Origen | Matriz de hallazgos LR-03, informe LR-01 y reglas del manual revisado LR-05 |
| Estado de revisión | Revisado; responsables y plazos propuestos sujetos a acuerdo formal con el destinatario |

## 2. Acciones correctivas y criterios de cierre

Cada acción vincula el hallazgo u observación de origen con la medida técnica requerida, la regla aplicable del Manual de Desarrollo Seguro (LR-05) y el criterio verificable mediante nueva prueba (LR-07).

| Acción | Origen | Medida técnica requerida | Regla LR-05 | Criterio verificable de cierre y prueba |
|---|---|---|---|---|
| PA-001 | H-001 | Parametrizar consultas SQL en login y búsqueda de LAB-A; exigir siempre `password_verify` sin omisiones condicionales | R-14, R-05 | Entrada de inyección rechazada (401 en login y 0 filas indebidas en búsqueda); login legítimo operativo (RT-001) |
| PA-002 | H-002 | Comprobar pertenencia del pedido (LAB-A) y vehículo (LAB-B) al titular autenticado, con excepción explícita de roles autorizados | R-11, R-10 | Consulta de recurso ajeno devuelve 403; recurso propio y excepción autorizada devuelven 200 (RT-002) |
| PA-003 | H-003 | Ignorar campos de privilegio (`role`) en peticiones de perfil y obtener el rol únicamente desde la sesión en servidor | R-13, R-10 | `PATCH` de perfil con `role=admin` mantiene rol titular sin cambios y conserva edición legítima (RT-003) |
| PA-004 | H-004 | Exigir rol operador o administrador en el registro de pasos vehiculares de LAB-B | R-10 | Solicitud de paso con cuenta titular devuelve 403; cuenta operador registra paso válido 201 (RT-004) |
| PA-005 | H-005 | Exigir validación de token CSRF vinculado a la sesión en todas las rutas de escritura de LAB-A y LAB-B | R-50 | Mutación sin token o con token inválido devuelve 403; mutación con token válido se procesa (RT-005) |
| PA-006 | H-006 | Suprimir la modificación de correo mediante `GET` en LAB-A y admitir únicamente `PATCH` autenticado con token CSRF | R-50 | `GET /api/profile/email` responde 405 sin alterar datos; `PATCH` válido actualiza el correo (RT-006) |
| PA-007 | H-007 | Exigir sesión autenticada y rol administrador en `/api/reports` de LAB-A | R-10, R-05 | Solicitud anónima o con rol comprador devuelve 403; administrador autenticado obtiene 200 (RT-007) |
| PA-008 | H-008 | Insertar contenido de reseñas en el DOM con `textContent` sin interpretar HTML y mantener política CSP activa | R-15, R-39 | Reseña con etiquetas o manejadores se representa como texto literal sin ejecución en navegador (RT-008) |
| PA-009 | H-009 | Calcular precio unitario en LAB-A y tarifa de paso en LAB-B exclusivamente en servidor desde tablas maestras | R-51 | Importe alterado por el cliente se ignora y se persiste el valor oficial del catálogo o categoría (RT-009) |
| PA-010 | H-010 | Antepone comilla simple a valores CSV con prefijo `=`, `+`, `-`, `@`, tabulación, retorno de carro o carácter nulo `\0` | R-52 | Exportación CSV neutraliza fórmulas y caracteres de control sin alterar lecturas legítimas (RT-010) |
| PA-011 | H-011 | Responder con mensaje genérico al usuario ante fallos internos y validar unicidad previa para evitar error 500 en duplicados | R-18, R-13 | Error forzado o registro duplicado devuelve respuesta controlada sin detalle de SQLite ni rutas internas (RT-011) |
| PA-012 | H-012 | Declarar restricción `UNIQUE` sobre `crossings.event_id` y validar reenvíos y colisiones dentro de una transacción | R-53 | Reenvío idéntico devuelve 200 sin segundo cargo; colisión devuelve 409; nuevo evento cobra una vez (RT-012) |
| PA-013 | H-013 | Eliminar `/api/debug` del código desplegable y prohibir la serialización de `password_hash`, tokens o esquemas | R-38 | `GET /api/debug` sin sesión o con usuario ordinario devuelve 404/403 sin datos sensibles en código (RT-013) |
| PA-014 | H-014 | Emitir `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options` y `Referrer-Policy` desde una capa común | R-39 | Las cuatro cabeceras están presentes en páginas y rutas `/api/*` con interfaz operativa sin errores CSP (RT-014) |
| PA-015 | H-015 | Ejecutar `header_remove('X-Powered-By')` en `router.php` de LAB-A y documentar `expose_php = Off` en guía de operación | R-38 | Respuestas HTTP de LAB-A en modo corregido omiten la cabecera `X-Powered-By` (RT-015) |
| PA-016 | Obs. SUM | Actualizar el intérprete PHP local a versión 8.2.36 o superior compatible y fijar versiones de motores en documentación | R-21, R-43 | Verificación de entorno confirma versión libre de CVE-2026-126714 con 44/44 pruebas operativas (RT-016) |

## 3. Asignación propuesta de responsables, verificadores y plazos

Para preservar la independencia técnica señalada en LP-03 y LC-INF-03, en ninguna acción coinciden quien implementa la corrección, quien originó el hallazgo de infraestructura y quien ejecuta la nueva prueba RT. Los plazos corresponden al cronograma de seguimiento propuesto para la cuarta y quinta semana del encargo (EV-GOB-05-002): prioridad Alta al 11/12/2026, Media al 15/12/2026 y Baja o de entorno al 18/12/2026.

| Acción | Prioridad | Responsable propuesto de corrección | Verificador independiente asignado | Plazo objetivo propuesto |
|---|---|---|---|---|
| PA-001 | Alta | Alex David Tola Julian | Omar Quispe Vargas y José Luis Quispe Vargas (RT-001) | 11/12/2026 |
| PA-002 a PA-004 | Alta | Alex David Tola Julian | Omar Quispe Vargas (RT-002 a RT-004) | 11/12/2026 |
| PA-005 a PA-007 | Media | Alex David Tola Julian | Omar Quispe Vargas (RT-005 a RT-007) | 15/12/2026 |
| PA-008 y PA-009 | Alta | Alex David Tola Julian | José Luis Quispe Vargas (RT-008 y RT-009) | 11/12/2026 |
| PA-010 y PA-011 | Media | Alex David Tola Julian | José Luis Quispe Vargas (RT-010 y RT-011) | 15/12/2026 |
| PA-012 | Alta | Alex David Tola Julian | Jhamil Calixto Mamani Quea (RT-012) | 11/12/2026 |
| PA-013 | Alta | José Luis Quispe Vargas | Omar Quispe Vargas (RT-013) | 11/12/2026 |
| PA-014 | Media | José Luis Quispe Vargas | Omar Quispe Vargas (RT-014) | 15/12/2026 |
| PA-015 | Baja | José Luis Quispe Vargas | Omar Quispe Vargas (RT-015) | 18/12/2026 |
| PA-016 | Preventiva | Alex David Tola Julian | Amílcar Quispe Santos (RT-016) | 18/12/2026 |

## 4. Condición de vigencia y acuerdo institucional

| Aspecto | Situación al corte 07/12/2026 |
|---|---|
| Diseño técnico de acciones, reglas y criterios | Completo para PA-001 a PA-016 |
| Asignación interna de corrección y verificación RT | Designada con separación de funciones |
| Conformidad y compromiso de plazos de Ketanolab S.R.L. | Sujeto a presentación y acuerdo en el acto de entrega (LR-08) |

Este plan constituye la propuesta estructurada del equipo auditor. Las fechas objetivo y asignaciones adquirirán carácter de compromiso institucional únicamente cuando se suscriba su aceptación con el destinatario.

## 5. Referencias

- Marco normativo de tratamiento y remediación (LP-07): ISO/IEC 27001:2022 (cláusula 6.1.3), ISO/IEC 27002:2022 (controles 5.3 y 8.25 a 8.32), ISO 19011 (cláusulas 6.5 y 6.7), OWASP ASVS 5.0.0, NIST SP 800-218 (SSDF prácticas RV.1 a RV.3) y COBIT 2019 (APO12 y BAI06).
- LR-01 (informe de auditoría), LR-02 (carta de gerencia), LR-03 (matriz de hallazgos y riesgos), LR-05 (Manual de Desarrollo Seguro revisado) y LR-07 (estado de nuevas pruebas).
- Cédula LC-GOB-05 y soporte EV-GOB-05-002 (programación de seguimiento).
