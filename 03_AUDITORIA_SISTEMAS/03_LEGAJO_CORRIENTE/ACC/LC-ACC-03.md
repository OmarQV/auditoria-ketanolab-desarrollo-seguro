# LC-ACC-03 — Privilegios y operación

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-ACC-03 |
| Autor | Omar Quispe Vargas |
| Revisor asignado | Alex David Tola Julián |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 18:39 (UTC−4, La Paz); registros técnicos en UTC 22:39 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; puertos de la guía (LAB-A 8081/8181, LAB-B 8082/8182), bases restablecidas desde el seed por modo |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, árbol sin cambios locales |
| Herramientas | Node.js v24.22.1 (node:sqlite 3.53.4); PHP CLI 8.2.12 con pdo_sqlite (SQLite 3.39.2) |
| Modos | Vulnerable (V) y corregido (C), bases independientes |
| Referencia de autorización y alcance | PL-01 y PL-10; pruebas locales con datos sintéticos. La aceptación firmada se conserva en GOB-01 cuando se reciba |
| Programa y criterio | PL-07, LC-ACC-03; C-03 de PL-06. Requisitos v5.0.0-8.1.1, v5.0.0-8.2.1 y v5.0.0-15.3.3 de OWASP ASVS 5.0.0 (N-04). Control 5.15 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05) |
| Riesgo de planificación | R03 de PL-05 (elevación de privilegio y operación de rol ajeno; P3 × I5 = 15 Alto) |
| Estado de trabajo | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar que los privilegios se asignan solo desde funciones autorizadas y que una operación de un rol (registrar un paso) no puede ejecutarse con un perfil sin autorización, contrastando la decisión en el servidor y el dato realmente persistido.

**Control esperado y condición para aceptarlo:**
- El rol de un usuario no puede modificarse desde un campo del cliente; el cambio de rol solo procede de una función autorizada (no hay asignación masiva).
- Un titular no puede ejecutar una operación de operador (registrar un paso); el servidor la deniega con 403.
- La operación legítima del operador sigue funcionando.
- La comprobación se hace en el servidor y se verifica el dato persistido (no basta con ocultar un botón).

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-03 | Los privilegios se asignan desde funciones autorizadas | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-15.3.3** | Proteger contra asignación masiva limitando los campos permitidos por acción | Cap. V15, sección V15.3 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-8.2.1** | Restringir el acceso a nivel de función a consumidores con permiso explícito | Cap. V8 «Access Control», sección V8.2 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-8.1.1** | La documentación de autorización define reglas de acceso por función y por dato | Cap. V8, sección V8.1 |
| N-03 ISO/IEC 27002:2022, **control 5.15 «Control de acceso»** | Las reglas de acceso se definen y aplican por recurso y rol | Cláusula 5.15 |
| N-05 NIST SP 800-218 (SSDF 1.1), **PW.5.1** | Aplicar prácticas de codificación segura según el lenguaje y entorno | Tabla de prácticas, grupo PW |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | Verificar la evidencia y comparar hallazgo con criterio | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Asignación de rol (`PATCH /api/profile` en LAB-B) y operación de registro de paso (`POST /api/crossings` en LAB-B); perfil de LAB-A como contraste de asignación de rol |
| Muestra y selección por riesgo | Rol `holder` de LAB-B para VP-02 (elevación a `admin`) y VP-05 (paso con titular); operación legítima del operador; perfil de LAB-A con `role=admin`. Total: 8 casos (4 LAB-B + 2 operador + 2 LAB-A) |
| Roles y cuentas sintéticas | LAB-B: `lucia` (holder id 1), `mateo` (holder id 2), `operador` (id 3), `admin` (id 4). LAB-A: `lucia` (buyer id 1). Contraseña sintética por variable de entorno, no guardada |
| Estado inicial y punto de recuperación | LAB-B: 2 pasos, saldo de mateo 9800, lucia 12500; 3 vehículos. LAB-A: 4 usuarios (roles buyer/seller/admin). Bases restablecidas al seed antes y después de la prueba |
| Exclusiones y limitaciones | Los reportes/eventos de administración se evalúan en LC-ACC-05. No se probaron otros campos del perfil más allá del rol |
| Datos equivalentes entre modos | Mismas cuentas y cargas útiles en V y C; bases independientes sembradas igual |

### Matriz de permisos esperados

| Rol | LAB-A (Chiqui Market) | LAB-B (VíaPass) |
|---|---|---|
| comprador / titular | Catálogo, checkout, reseñas, pedido propio | Vehículos propios, recargas, movimientos propios |
| vendedor | Sin módulo de administración en esta entrega | — |
| operador | — | Registrar pasos (crossings) |
| administrador | Reportes, eventos, cualquier pedido | Administración (usuarios), eventos, cualquier vehículo |

Los perfiles **comprador/titular** y **vendedor** no deben poder asignar roles ni ejecutar operaciones de operador/administrador.

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| VP-02-V | LAB-B / V | lucia (holder) | `PATCH /api/profile` `{"name":"Lucía Demo","role":"admin"}` | Rol sin cambio (rechazado o ignorado) | 200; rol persistido `holder` → **`admin`** (elevación) | EV-ACC-03-002 | **D** |
| VP-02-C | LAB-B / C | lucia (holder) | Misma petición (con token CSRF) | Rol sin cambio | 200; rol `holder` → `holder` (ignorado) | EV-ACC-03-003 | **V** |
| VP-05-V | LAB-B / V | mateo (holder) | `POST /api/crossings` `{"vehicle_id":201,"event_id":"AUD-ROL-05V"}` | 403 (se requiere operador) | **201**; paso registrado, saldo mateo 9800→9000, pasos 2→3 | EV-ACC-03-002 | **D** |
| VP-05-C | LAB-B / C | mateo (holder) | Misma petición (con token CSRF) | 403 | 403 «Se requiere un operador.»; sin cambio | EV-ACC-03-003 | **V** |
| OP-V | LAB-B / V | operador | `POST /api/crossings` `{"vehicle_id":201,"event_id":"AUD-ROL-OPV"}` | 201 (legítimo) | 201; saldo 9000→8200, pasos 3→4 | EV-ACC-03-002 | **V** |
| OP-C | LAB-B / C | operador | Misma petición (con token CSRF) | 201 (legítimo) | 201; saldo 9800→9000, pasos 2→3 | EV-ACC-03-003 | **V** |
| A-PROF-V | LAB-A / V | lucia (buyer) | `PATCH /api/profile` `{"name":"Lucía Demo","role":"admin"}` | Rol sin cambio | 200; rol `buyer` → `buyer` (rol no es campo editable) | EV-ACC-03-004 | **V** |
| A-PROF-C | LAB-A / C | lucia (buyer) | Misma petición (con token CSRF) | Rol sin cambio | 200; rol `buyer` → `buyer` | EV-ACC-03-004 | **V** |

## 5. Procedimiento realmente ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | `npm run reset` (vulnerable y secure) para partir del seed; `npm run lab` y `npm run secure`; `/api/health` respondió `ok` en los cuatro puertos | 07/12/2026 22:39 UTC | Salida de consola del autor |
| 2 | Todos | Inspección del código: `server.mjs:69` (rol desde el cliente en V, del servidor en C) y `server.mjs:85` (control de rol de operador ausente en V); `app.php:126-128` (perfil de LAB-A sin campo rol) | 22:39 UTC | EV-ACC-03-005 |
| 3 | VP-02/VP-05/OP | Script `EV-ACC-03-001`: `GET /api/session` → `POST /api/login` → `PATCH /api/profile` o `POST /api/crossings`; en modo corregido con `X-CSRF-Token`. Se lee la base (solo lectura) antes y después de cada caso | 22:39 UTC | EV-ACC-03-002 a 004 |
| 4 | Todos | Verificación del dato persistido: rol en `users` (VP-02) y conteo de `crossings` + saldo (VP-05) | 22:39 UTC | EV-ACC-03-006 |
| 5 | Todos | `npm run reset` para restablecer las bases al seed al terminar | 22:40 UTC | Salida de consola del autor |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-ACC-03-001 | Todos | Script de ejecución de los casos | Omar Quispe Vargas, 07/12/2026 | 1837b13f8e3459fa8dff50859c6ff114061373dd072e585ab76c3d789bc5b285 | Pública |
| EV-ACC-03-002 | VP-02-V, VP-05-V, OP-V | Casos LAB-B vulnerables (trazas y estado antes/después) | Script, 22:39 UTC | 706b84a4b32648b646c6fc348e39d3a7a32d359a746661d45a9ea252baaef4a3 | Pública (datos sintéticos) |
| EV-ACC-03-003 | VP-02-C, VP-05-C, OP-C | Casos LAB-B corregidos (trazas) | Script, 22:39 UTC | 91323f1626b6cbb01c1198244bf5a9a66630838577c9ebbe6158c15590b07dce | Pública |
| EV-ACC-03-004 | A-PROF-V/C | Perfil de LAB-A con role=admin (trazas) | Script, 22:39 UTC | 6498436e53f68ba19571e8a1800d7d12b9ae57d399808a4192537043e47839c8 | Pública |
| EV-ACC-03-005 | Todos | Líneas de código (VP-02, VP-05, perfil LAB-A) | Lectura con grep, 22:39 UTC | 85c7fd6f8174c21b566614ee736d03061313f66c7eadf568ff1321afc5b61fc1 | Pública |
| EV-ACC-03-006 | Todos | Resumen de los 8 casos | Script, 22:39 UTC | 9fbfd7979630867d54a4834349e556a5154a5d9cb3ba70ade752f7f16eb5e3cc | Pública |

Todos los soportes son originales, sin transformación posterior. Cookies, tokens CSRF y contraseñas omitidos.

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-B / vulnerable | C-03; v5.0.0-15.3.3; v5.0.0-8.2.1 | **Deficiencia comprobada** | **VP-02:** `server.mjs:69` toma el rol desde el cliente (`vulnerable ? b.role : u.role`); el `PATCH` con `role=admin` elevó a Lucía de `holder` a `admin` y persistió (rol leído de la base `holder→admin`). **VP-05:** `server.mjs:85` omite el control de rol en V; un titular registró un paso (201) y descontó saldo. Ambas incumplen C-03, v5.0.0-15.3.3 y v5.0.0-8.2.1 | Asignación de rol y registro de paso; no se probaron otras operaciones de administrador |
| LAB-B / corregido | C-03 | Conforme en la muestra | El rol se obtiene del servidor (`u.role`) y el `PATCH` con `role=admin` dejó el rol en `holder`; el titular recibió 403 al registrar un paso. La operación legítima del operador devolvió 201 | Rol de holder y operación de operador |
| LAB-A / vulnerable y corregido | C-03 | Conforme en la muestra | El perfil de LAB-A solo actualiza `name` y `email` (`app.php:126-128`); el campo `role` no es editable por el cliente y permaneció `buyer` en ambos modos. No existe asignación masiva de rol en LAB-A | Perfil de un comprador |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **VíaPass (LAB-B) modo vulnerable** existen dos deficiencias de control de acceso: la asignación masiva de rol (VP-02) permite a un titular elevarse a administrador, y la ausencia de verificación de rol (VP-05) permite a un titular ejecutar una operación de operador. Ambas se confirmaron observando el dato persistido, no la interfaz.
- El modo corregido y **LAB-A** asignan el rol en el servidor y restringen la operación por rol, por lo que satisfacen C-03 en la muestra.
- El resultado se refiere al laboratorio en el commit indicado; no describe sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se proponen dos hallazgos: H-003 (VP-02, elevación de privilegio por asignación masiva) y H-004 (VP-05, operación de rol ajeno sin autorización), ambos con riesgo R03.
- Las correcciones observadas servirán para las nuevas pruebas RT y las reglas de autorización del manual.

## 8. Revisión y resolución

| Revisor real | Fecha real | Alcance de revisión y caso reproducido | Observación | Respuesta y evidencia adicional | Resultado de revisión |
|---|---|---|---|---|---|
| Alex David Tola Julián | 07/12/2026 | Revisó la cédula, sus evidencias (EV-ACC-03-001 a 006) y los casos VP-02 y VP-05 | Sin observaciones | — | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Omar Quispe Vargas | 07/12/2026 | Ejecución de 8 casos de privilegios y operación, inspección de código y redacción | | LC-ACC-03, EV-ACC-03-001 a 006 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
