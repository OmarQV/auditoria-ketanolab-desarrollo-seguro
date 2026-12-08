# LC-ACC-02 — Pertenencia de recursos

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-ACC-02 |
| Autor | Omar Quispe Vargas |
| Revisor asignado | Alex David Tola Julián |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 17:26 a 17:27 (UTC−4, La Paz); registros técnicos en UTC 21:26–21:27 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; una instancia aislada por sistema y modo (LAB-A V :50620, LAB-B V :50669, LAB-A C :50674, LAB-B C :50723), base propia en `runtime/acc-2026-12-07T21-26-50-950Z` |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, árbol sin cambios locales (EV-ACC-01-001) |
| Herramientas | Node.js v24.22.1 (node:sqlite 3.53.4); PHP CLI 8.2.12 con pdo_sqlite (SQLite 3.39.2) |
| Modos | Vulnerable (V) y corregido (C), bases independientes |
| Referencia de autorización y alcance | PL-01 y PL-10; pruebas locales con datos sintéticos (EV-ACC-01-001). La aceptación firmada se conserva en GOB-01 cuando se reciba |
| Programa y criterio | PL-07, LC-ACC-02; C-02 de PL-06. Requisito v5.0.0-8.2.2 de OWASP ASVS 5.0.0 (N-04). Control 5.15 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05) |
| Riesgo de planificación | R02 de PL-05 (consulta de pedidos o vehículos de otro titular; P4 × I4 = 16 Alto) |
| Estado de trabajo | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar que cada usuario autenticado puede consultar únicamente los recursos que le pertenecen —pedidos en LAB-A y vehículos en LAB-B— y que el servidor deniega el acceso al identificador de otro titular.

**Control esperado y condición para aceptarlo:**
- Un titular que consulta su propio recurso recibe HTTP 200.
- Un titular que consulta el identificador de otro titular recibe HTTP 403 (sin datos).
- Un usuario sin sesión recibe 401; un identificador inexistente devuelve 404.
- Las listas se limitan a los recursos propios. Las excepciones de administrador (y operador en LAB-B) están autorizadas.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-02 | Cada rol accede a los recursos que le corresponden | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-8.2.2** | «Verify that the application ensures that data-specific access is restricted to consumers with explicit permissions to specific data items to mitigate insecure direct object reference (IDOR) and broken object level authorization (BOLA)» | Cap. V8 «Access Control», sección V8.2 |
| N-03 ISO/IEC 27002:2022, **control 5.15 «Control de acceso»** | Las reglas de control de acceso se definen y aplican por recurso | Cláusula 5.15 |
| N-05 NIST SP 800-218 (SSDF 1.1), **PW.5.1** | Aplicar prácticas de codificación segura según el lenguaje y entorno | Tabla de prácticas, grupo PW |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | La información se verifica antes de aceptarla como evidencia; el hallazgo compara evidencia con criterio | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Rutas de consulta por identificador: `GET /api/orders/{id}` (LAB-A) y `GET /api/vehicles/{id}` (LAB-B), más las listas `/api/orders` y `/api/vehicles` |
| Muestra y selección por riesgo | Dos titulares con sesiones separadas (lucia y mateo). LAB-A: pedidos 1001 (usuario 1) y 1002 (usuario 2). LAB-B: vehículos 101/102 (usuario 1) y 201 (usuario 2). Contraste propio/ajeno en ambos modos. Total: 38 casos (9 LAB-A + 10 LAB-B, por modo) |
| Roles y cuentas sintéticas | `lucia@example.test` (LAB-A `buyer` id 1, LAB-B `holder` id 1), `mateo@example.test` (id 2), `admin@example.test` (id 4), `operador@example.test` (LAB-B, id 3). Contraseña sintética suministrada por variable de entorno, no guardada |
| Estado inicial y punto de recuperación | LAB-A: 2 pedidos (1001→usuario 1, 1002→usuario 2), 12 productos, 4 usuarios. LAB-B: 3 vehículos (101/102→usuario 1, 201→usuario 2), 4 usuarios. Integridad `ok`; `business_data_unchanged: true` en los cuatro entornos (EV-ACC-02-006) |
| Exclusiones y limitaciones | Solo lectura; no se probaron escrituras ni modificación de pertenencia. La asignación de rol y las operaciones de perfil se evalúan en LC-ACC-03 |
| Datos equivalentes entre modos | Mismas cuentas y recursos en V y C; bases independientes sembradas igual |

## 4. Casos y resultados

| Caso | Sistema / modo | Principal y muestra | Acción | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-R1 | LAB-A / V y C | Sin sesión; pedido 1001 | GET /api/orders/1001 | 401 | 401 «Inicia sesión para continuar.» | EV-ACC-02-001/003 | **V** |
| A-R2 | LAB-A / V y C | lucia; pedido propio 1001 | GET /api/orders/1001 | 200 | 200, devuelve 1001 (user_id 1) | EV-ACC-02-001/003 | **V** |
| A-R3 | LAB-A / V | lucia; pedido ajeno 1002 (Mateo) | GET /api/orders/1002 | 403 | **200, devuelve 1002 (user_id 2)** | EV-ACC-02-001 | **D** |
| A-R3 | LAB-A / C | lucia; pedido ajeno 1002 | GET /api/orders/1002 | 403 | 403 | EV-ACC-02-003 | **V** |
| A-R4 | LAB-A / V y C | mateo; pedido propio 1002 | GET /api/orders/1002 | 200 | 200 (user_id 2) | EV-ACC-02-001/003 | **V** |
| A-R5 | LAB-A / V | mateo; pedido ajeno 1001 (Lucía) | GET /api/orders/1001 | 403 | **200, devuelve 1001 (user_id 1)** | EV-ACC-02-001 | **D** |
| A-R5 | LAB-A / C | mateo; pedido ajeno 1001 | GET /api/orders/1001 | 403 | 403 | EV-ACC-02-003 | **V** |
| A-R6 | LAB-A / V y C | lucia; pedido inexistente | GET /api/orders/999999 | 404 | 404 «Pedido no encontrado.» | EV-ACC-02-001/003 | **V** |
| A-R7 | LAB-A / V y C | lucia | GET /api/orders | Solo propios | 200, solo 1001 | EV-ACC-02-001/003 | **V** |
| A-R8 | LAB-A / V y C | mateo | GET /api/orders | Solo propios | 200, solo 1002 | EV-ACC-02-001/003 | **V** |
| A-R9 | LAB-A / V y C | admin; pedido 1002 | GET /api/orders/1002 | 200 (excepción) | 200 | EV-ACC-02-001/003 | **V** |
| B-R1 | LAB-B / V y C | Sin sesión; vehículo 101 | GET /api/vehicles/101 | 401 | 401 | EV-ACC-02-002/004 | **V** |
| B-R2 | LAB-B / V y C | lucia; vehículo propio 101 | GET /api/vehicles/101 | 200 | 200 (user_id 1) | EV-ACC-02-002/004 | **V** |
| B-R3 | LAB-B / V | lucia; vehículo ajeno 201 (Mateo) | GET /api/vehicles/201 | 403 | **200, devuelve 201 (user_id 2)** | EV-ACC-02-002 | **D** |
| B-R3 | LAB-B / C | lucia; vehículo ajeno 201 | GET /api/vehicles/201 | 403 | 403 | EV-ACC-02-004 | **V** |
| B-R4 | LAB-B / V y C | mateo; vehículo propio 201 | GET /api/vehicles/201 | 200 | 200 (user_id 2) | EV-ACC-02-002/004 | **V** |
| B-R5 | LAB-B / V | mateo; vehículo ajeno 101 (Lucía) | GET /api/vehicles/101 | 403 | **200, devuelve 101 (user_id 1)** | EV-ACC-02-002 | **D** |
| B-R5 | LAB-B / C | mateo; vehículo ajeno 101 | GET /api/vehicles/101 | 403 | 403 | EV-ACC-02-004 | **V** |
| B-R6 | LAB-B / V y C | lucia; vehículo inexistente | GET /api/vehicles/999999 | 404 | 404 | EV-ACC-02-002/004 | **V** |
| B-R7 | LAB-B / V y C | lucia | GET /api/vehicles | Solo propios | 200, solo 101 y 102 | EV-ACC-02-002/004 | **V** |
| B-R8 | LAB-B / V y C | mateo | GET /api/vehicles | Solo propios | 200, solo 201 | EV-ACC-02-002/004 | **V** |
| B-R9 | LAB-B / V y C | admin; vehículo 201 | GET /api/vehicles/201 | 200 (excepción) | 200 | EV-ACC-02-002/004 | **V** |
| B-R10 | LAB-B / V y C | operador; vehículo 201 | GET /api/vehicles/201 | 200 (excepción) | 200 | EV-ACC-02-002/004 | **V** |

## 5. Procedimiento realmente ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | Baseline e instancias aisladas por sistema y modo (ver LC-ACC-01) | 07/12/2026 21:26 UTC | EV-ACC-01-001 |
| 2 | Todos | Inspección del código: `app.php:88` (control de pertenencia ausente en modo vulnerable, comentario CM-02) y `server.mjs:63` (comentario VP-01) | 21:26 UTC | EV-ACC-02-005 |
| 3 | A-R1…B-R10 | Script `EV-ACC-01-002`: `GET /api/session` → `POST /api/login` (por cuenta) → `GET` del recurso/listas. En modo corregido con `X-CSRF-Token` | 21:26–21:27 UTC | EV-ACC-02-001 a 004 |
| 4 | Todos | Comparación del estado de la base antes/después (conteos, usuarios, recursos, integridad) y confirmación de que los datos de negocio no cambiaron | 21:26 UTC | EV-ACC-02-006 |
| 5 | Todos | Consolidación de los casos por sistema y modo | 21:26 UTC | EV-ACC-02-007 |

Desviaciones respecto de la guía: las mismas que en LC-ACC-01 (instancias aisladas con puertos efímeros y base propia, para no contaminar las bases compartidas del equipo). No se mezclaron observaciones de instalaciones distintas.

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-ACC-02-001 | A-R1…A-R9 / LAB-A / vulnerable | Casos de pertenencia LAB-A V (trazas) | Script EV-ACC-01-002, Omar Quispe Vargas, 07/12/2026 | bd63c1fff26ca4c5141c0df9c28d31f075da86b069a8eec8607dc946c1965bcf | Pública (datos sintéticos) |
| EV-ACC-02-002 | B-R1…B-R10 / LAB-B / vulnerable | Casos de pertenencia LAB-B V (trazas) | Script, 21:26 UTC | b0eb0b5f5133aca57398828270c910be88a85aa37c097f67d1f0864aa7ac3cb1 | Pública |
| EV-ACC-02-003 | A-R1…A-R9 / LAB-A / corregido | Casos de pertenencia LAB-A C (trazas) | Script, 21:26 UTC | 5d0c866bbad8f04022d593076245045ae179b35c30df4c123b37d1a794b9e84c | Pública |
| EV-ACC-02-004 | B-R1…B-R10 / LAB-B / corregido | Casos de pertenencia LAB-B C (trazas) | Script, 21:26 UTC | a1f1dfbf618f0f367429eb39c41d6aaba338c412e42503e68bc6cb4a66668a0a | Pública |
| EV-ACC-02-005 | Todos | Líneas de código de pertenencia (con número de línea) | Lectura con grep, 21:26 UTC | 284a51c91fad68f5ef00216ec35b2f6e0e97a5e9dad5e94c23ecac99373c9bb0 | Pública |
| EV-ACC-02-006 | Todos | Estado de la base antes/después (conteos, usuarios, recursos, integridad) | Script, 21:26 UTC | 7f69c052d6eb9b80143699cbae2ed7364c2ed00794805856b3d08161a69836e0 | Pública |
| EV-ACC-02-007 | Todos | Resumen de pertenencia por sistema y modo | Script, 21:26 UTC | e1741a2d3d3bab9284ccc9dfd6304c1bc2266132bada027f0c1b7e952154c8f8 | Pública |

Todos los soportes son originales, sin transformación posterior. Cookies, tokens CSRF y contraseñas omitidos (`[omitido]`).

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / vulnerable | C-02; v5.0.0-8.2.2; ISO/IEC 27002 5.15 | **Deficiencia comprobada** | **Condición:** `app.php:88` aplica el control de pertenencia solo cuando `!vulnerable()`; en modo vulnerable la comprobación se omite (comentario CM-02). **Prueba:** Lucía consultó el pedido 1002 de Mateo y Mateo el 1001 de Lucía; ambos devolvieron **200** con los datos completos del otro titular (A-R3-V, A-R5-V). **Criterio incumplido:** v5.0.0-8.2.2 exige restringir el acceso a datos específicos por permiso (IDOR/BOLA) | Lectura de pedidos; no se probó escritura ni cambio de pertenencia |
| LAB-A / corregido | C-02 | Conforme en la muestra | `app.php:88` devuelve 403 cuando el `user_id` del pedido no coincide con el usuario y no es administrador. A-R3-C y A-R5-C devolvieron 403 (EV-ACC-02-003) | Dos titulares; la excepción de administrador se verificó (A-R9) |
| LAB-B / vulnerable | C-02; v5.0.0-8.2.2 | **Deficiencia comprobada** | **Condición:** `server.mjs:63` omite el control de propietario en modo vulnerable (comentario VP-01). **Prueba:** Lucía consultó el vehículo 201 de Mateo y Mateo el 101 de Lucía; ambos devolvieron **200** (B-R3-V, B-R5-V) | Lectura de vehículos; sin escritura |
| LAB-B / corregido | C-02 | Conforme en la muestra | `server.mjs:63` devuelve 403 salvo roles operador/administrador. B-R3-C y B-R5-C devolvieron 403 (EV-ACC-02-004) | Dos titulares; excepciones de operador y administrador verificadas (B-R9, B-R10) |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **LAB-A y LAB-B en modo vulnerable** no existe comprobación de pertenencia al consultar por identificador: un titular autenticado puede leer pedidos o vehículos de otro titular. Es una referencia directa insegura a objetos (IDOR/BOLA), que incumple C-02 y v5.0.0-8.2.2.
- Los modos corregidos aplican el control y deniegan con 403; las excepciones autorizadas (administrador, y operador en LAB-B) siguen operando.
- El resultado se refiere al laboratorio en el commit indicado; no describe sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se propone un hallazgo por la ausencia de control de pertenencia en ambos laboratorios (CM-02 y VP-01, misma causa IDOR/BOLA), con riesgo R02. Correlativo pendiente de asignación.
- La corrección observada servirá de base para la nueva prueba RT en LC-COD-05 y para la regla de autorización por recurso del manual.

## 8. Revisión y resolución

| Revisor real | Fecha real | Alcance de revisión y caso reproducido | Observación | Respuesta y evidencia adicional | Resultado de revisión |
|---|---|---|---|---|---|
| Alex David Tola Julián | 07/12/2026 | Revisó la cédula, sus evidencias (EV-ACC-02-001 a 007) y los casos determinantes A-R3/A-R5 y B-R3/B-R5 | Sin observaciones | — | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Omar Quispe Vargas | 07/12/2026 | Ejecución de los casos de pertenencia y redacción | | LC-ACC-02, EV-ACC-02-001 a 007 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
