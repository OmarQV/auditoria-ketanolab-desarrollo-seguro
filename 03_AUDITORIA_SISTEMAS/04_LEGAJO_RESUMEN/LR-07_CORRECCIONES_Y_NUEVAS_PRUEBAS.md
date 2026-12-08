# LR-07 — Correcciones, nuevas pruebas y estado de seguimiento

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LR-07 |
| Responsable | José Luis Quispe Vargas y auditores de los seis programas |
| Consolidación y revisor asignado | Omar Quispe Vargas (coordinador) |
| Fecha de corte y revisión | Ejecución al 07/12/2026; revisión confirmada el 08/12/2026 |
| Objeto | Contraste técnico del modo corregido frente al modo vulnerable en el baseline 93a6733 y programación de nuevas pruebas RT-001 a RT-016 |
| Estado de revisión | Revisado; comparación técnica verificada sin cierre institucional |

## 2. Criterio metodológico entre comparación de modos y cierre formal

En el repositorio técnico ketanolab-apps (commit 93a673361d3a254faffdac4c8fd3999271635414) coexisten la variante deliberadamente vulnerable y la variante corregida (`LAB_MODE=secure`). Conforme a PL-09, LC-COD-05 y LC-GOB-05, se distinguen dos niveles de verificación:

1. **Contraste técnico en laboratorio:** comprueba con datos equivalentes y una operación legítima de control que la implementación del modo corregido resuelve el defecto observado en el modo vulnerable.
2. **Cierre formal de seguimiento:** exige además acuerdo del plan de acción (LR-06), aplicación del cambio sobre un commit o entorno posterior cuando corresponda y revisión independiente de la ficha RT. La sola existencia de `LAB_MODE=secure` en el mismo baseline no acredita aceptación ni cierre institucional.

## 3. Correcciones contrastadas mediante prueba dedicada en modo corregido

Las siguientes pruebas ejecutaron tanto la operación legítima como el caso de abuso con datos equivalentes sobre ambos modos del commit 93a6733:

| Prueba RT | Hallazgo y origen | Corrección comprobada en código | Resultado observado (vulnerable → corregido) | Verificador y revisor |
|---|---|---|---|---|
| RT-001 | H-001 (LC-ACC-01 y D1 de LC-COD-05) | Sentencia preparada con parámetros `?` y verificación `password_verify` en `app.php` | Login inyectado pasa de 200 a 401; búsqueda inyectada pasa de 12 a 0 filas; login y búsqueda legítimos operativos (EV-ACC-01-005, EV-COD-05-064) | Omar Quispe Vargas y José Luis Quispe Vargas / Rev.: Alex David Tola Julian y Amílcar Quispe Santos |
| RT-008 | H-008 (D2 de LC-COD-05) | Indicador `render_html: false` en servidor e inserción DOM con `textContent` en `app.js` | Reseña con carga HTML/JS pasa de ejecución en DOM a texto literal; alta legítima devuelve 201 en ambos modos (EV-COD-05-064) | José Luis Quispe Vargas / Rev.: Amílcar Quispe Santos |
| RT-009 | H-009 (D3 y D4 de LC-COD-05) | Cálculo con `$p['price_cents']` en LAB-A y `tariff.price_cents` en LAB-B ignorando el monto del cliente | Compra con precio 1 pasa de total 1 a 2800; paso con tarifa 1 pasa de cargo 1 a 800; operaciones legítimas intactas (EV-COD-05-064) | José Luis Quispe Vargas / Rev.: Amílcar Quispe Santos |
| RT-010 | H-010 (D5 de LC-COD-05) | Prefijo de comilla simple ante `=`, `+`, `-`, `@`, tabulación o retorno de carro en `server.mjs` | Celda `"=1+1 RT"` pasa a `"'=1+1 RT"` con exportación 200 operativa; resta incluir carácter nulo `\0` (EV-COD-05-064) | José Luis Quispe Vargas / Rev.: Amílcar Quispe Santos |
| RT-011 | H-011 (D6 de LC-COD-05) | Respuesta genérica «No se pudo completar la operación.» en `router.php` y `server.mjs` | Duplicado forzado pasa de detalle SQLite a mensaje genérico; persiste observación de estado HTTP 500 (EV-COD-05-064) | José Luis Quispe Vargas / Rev.: Amílcar Quispe Santos |
| RT-012 | H-012 (casos P01 a P06 en LC-DAT-03) | Índice único `unique_crossing_event` sobre `crossings.event_id` y control previo al cargo | Evento E1 repetido pasa de 5 cargos (Bs 40,00) a 1 cargo único (Bs 8,00), con 200 en reenvío idéntico y 409 en colisión; evento E2 cobra normal (EV-DAT-03-015 a 021) | Jhamil Calixto Mamani Quea / Rev.: José Luis Gutiérrez Morales |

## 4. Comparaciones verificadas en cédula y pruebas de seguimiento posteriores

| Prueba RT | Acción / origen | Situación técnica en baseline 93a6733 | Actuación requerida para cierre formal | Verificador y revisor asignados |
|---|---|---|---|---|
| RT-002 | PA-002 / H-002 (LC-ACC-02) | Contraste conforme en muestra: pedidos y vehículos ajenos devuelven 403 en modo corregido (EV-ACC-02-003 y 004) | Emitir ficha RT individual tras acuerdo de PA-002 | Omar Quispe Vargas / Rev.: Alex David Tola Julian |
| RT-003 | PA-003 / H-003 (LC-ACC-03) | Contraste conforme en muestra: `PATCH` con `role=admin` no altera el rol en LAB-B corregido (EV-ACC-03-005) | Emitir ficha RT individual tras acuerdo de PA-003 | Omar Quispe Vargas / Rev.: Alex David Tola Julian |
| RT-004 | PA-004 / H-004 (LC-ACC-03) | Contraste conforme en muestra: titular recibe 403 al registrar paso y operador registra 201 (EV-ACC-03-005) | Emitir ficha RT individual tras acuerdo de PA-004 | Omar Quispe Vargas / Rev.: Alex David Tola Julian |
| RT-005 | PA-005 / H-005 (LC-ACC-04) | Contraste conforme en muestra: mutación sin token CSRF recibe 403 en ambos sistemas corregidos (EV-ACC-04-004) | Emitir ficha RT individual tras acuerdo de PA-005 | Omar Quispe Vargas / Rev.: Alex David Tola Julian |
| RT-006 | PA-006 / H-006 (LC-ACC-04) | Contraste conforme en muestra: `GET /api/profile/email` recibe 405 sin cambio en LAB-A corregido (EV-ACC-04-004) | Emitir ficha RT individual tras acuerdo de PA-006 | Omar Quispe Vargas / Rev.: Alex David Tola Julian |
| RT-007 | PA-007 / H-007 (LC-ACC-05) | Contraste conforme en muestra: `/api/reports` sin sesión o comprador recibe 403 en LAB-A corregido (EV-ACC-05-004) | Emitir ficha RT individual tras acuerdo de PA-007 | Omar Quispe Vargas / Rev.: Alex David Tola Julian |
| RT-013 | PA-013 / H-013 (LC-INF-03) | Contraste conforme en muestra: `GET /api/debug` devuelve 404 en LAB-A y LAB-B corregidos (EV-INF-03-001) | Verificar retiro definitivo de la ruta en código desplegable y emitir ficha RT | Omar Quispe Vargas / Rev.: Amílcar Quispe Santos |
| RT-014 | PA-014 / H-014 (LC-INF-03) | Contraste conforme en muestra: cuatro cabeceras presentes y UI funcional con CSP en corregido (EV-INF-03-001 a 003) | Emitir ficha RT tras confirmar capa común en PA-014 | Omar Quispe Vargas / Rev.: Amílcar Quispe Santos |
| RT-015 | PA-015 / H-015 (LC-INF-03) | Deficiencia abierta en modo corregido: LAB-A mantiene `X-Powered-By` en puerto 8181 (EV-INF-03-004) | Aplicar cambio en `router.php` / guía de operación y ejecutar nueva prueba sobre el nuevo commit | Omar Quispe Vargas / Rev.: Amílcar Quispe Santos |
| RT-016 | PA-016 / Obs. SUM (LC-SUM-03) | Observación abierta en instalación con PHP 8.2.12 afecta a CVE-2026-126714 (EV-SUM-03-001) | Actualizar intérprete PHP local a 8.2.36+ y verificar `check` y batería de 44 pruebas | Amílcar Quispe Santos / Rev.: José Luis Quispe Vargas |

## 5. Resumen del estado de seguimiento al corte

| Indicador de seguimiento | Resultado |
|---|---|
| Hallazgos con control verificado en modo corregido del baseline 93a6733 | 14 de 15 (H-001 a H-014), con dos mejoras residuales menores en RT-010 (`\0`) y RT-011 (código 400/409 en duplicados) |
| Hallazgos u observaciones que requieren cambio nuevo posterior al baseline | 1 hallazgo de nivel Bajo (H-015 / RT-015) y 1 acción preventiva de entorno (PA-016 / RT-016) |
| Hallazgos cerrados institucionalmente con aceptación de la entidad | 0 de 15 (pendiente de acuerdo sobre LR-06 y ejecución de seguimiento formal) |

## 6. Referencias

- Marco normativo de verificación y seguimiento (LP-07): ISO 19011 (cláusula 6.7 seguimiento de auditoría), ISO/IEC 27001:2022, ISO/IEC 27002:2022 (controles 8.28, 8.29 y 8.32), OWASP ASVS 5.0.0 y NIST SP 800-218 (SSDF prácticas PW.7.2, PW.8.2 y RV.2).
- Legajo corriente: LC-ACC-01 a LC-ACC-05, LC-COD-05 (diferencias D1 a D6 y soportes EV-COD-05-062 a 064), LC-DAT-03, LC-INF-03, LC-SUM-03 y LC-GOB-05.
- Legajo de resumen: LR-01 (informe), LR-03 (matriz de hallazgos), LR-06 (plan de acción) y LR-09 (memorándum resumen).
