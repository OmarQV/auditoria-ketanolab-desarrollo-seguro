# LC-ACC-05 — Reportes y bitácora

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-ACC-05 |
| Autor | Omar Quispe Vargas |
| Revisor asignado | Alex David Tola Julián |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 18:53 (UTC−4, La Paz); registros técnicos en UTC 22:53 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; puertos de la guía (LAB-A 8081/8181, LAB-B 8082/8182), bases restablecidas desde el seed por modo |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, árbol sin cambios locales |
| Herramientas | Node.js v24.22.1 (node:sqlite 3.53.4); PHP CLI 8.2.12 con pdo_sqlite (SQLite 3.39.2) |
| Modos | Vulnerable (V) y corregido (C), bases independientes |
| Referencia de autorización y alcance | PL-01 y PL-10; pruebas locales con datos sintéticos. La aceptación firmada se conserva en GOB-01 cuando se reciba |
| Programa y criterio | PL-07, LC-ACC-05; C-02 y C-10 de PL-06. Requisitos v5.0.0-8.1.1 y v5.0.0-8.2.1 de OWASP ASVS 5.0.0 (N-04). Control 5.15 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05) |
| Riesgo de planificación | R08 de PL-05 (exposición de reportes o información técnica; P3 × I3 = 9 Medio) |
| Estado de trabajo | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar que los reportes, la administración y los eventos solo son accesibles con el perfil autorizado, que el usuario sin sesión o sin privilegios no obtiene su contenido, y registrar la matriz de accesos permitidos/denegados por sistema.

**Control esperado y condición para aceptarlo:**
- Un usuario sin sesión no puede consultar reportes, administración ni eventos (401 o 403, sin datos).
- Un comprador/titular no puede consultar reportes, administración ni eventos (403).
- Solo el administrador autenticado obtiene el contenido (200).

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-02 | Cada rol accede a los recursos que le corresponden | Legajo de planificación |
| PL-06 C-10 | Exposición, cabeceras y ambientes responden al alcance | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-8.2.1** | Restringir el acceso a nivel de función a consumidores con permiso explícito | Cap. V8 «Access Control», sección V8.2 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-8.1.1** | La documentación de autorización define reglas de acceso por función y por dato | Cap. V8, sección V8.1 |
| N-03 ISO/IEC 27002:2022, **control 5.15 «Control de acceso»** | Las reglas de acceso se definen y aplican por recurso y rol | Cláusula 5.15 |
| N-05 NIST SP 800-218 (SSDF 1.1), **PW.5.1** | Aplicar prácticas de codificación segura según el lenguaje y entorno | Tabla de prácticas, grupo PW |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | Verificar la evidencia y comparar hallazgo con criterio | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Rutas de reportes, administración y bitácora: `GET /api/reports` y `GET /api/events` (LAB-A); `GET /api/admin` y `GET /api/events` (LAB-B) |
| Muestra y selección por riesgo | Cada ruta consultada sin sesión, con perfil no autorizado y con administrador. Total: 16 casos (4 rutas × 4 condiciones) |
| Roles y cuentas sintéticas | `lucia@example.test` (LAB-A buyer, LAB-B holder), `admin@example.test` (ambos). Contraseña sintética por variable de entorno, no guardada |
| Estado inicial y punto de recuperación | LAB-A: 2 pedidos, 4 usuarios. LAB-B: 4 usuarios, 3 vehículos. Bases restablecidas al seed antes y después |
| Exclusiones y limitaciones | La ruta de depuración (`/api/debug`, CM-06 y VP-07) se evalúa en LC-INF-03 (Alex); la exportación CSV en LC-COD-04. No se probaron escrituras |
| Datos equivalentes entre modos | Mismas cuentas y rutas en V y C; bases independientes sembradas igual |

### Matriz de accesos esperados

| Ruta | Sin sesión | Comprador / titular | Administrador |
|---|---|---|---|
| LAB-A `/api/reports` | 403 | 403 | 200 |
| LAB-A `/api/events` | 401 | 403 | 200 |
| LAB-B `/api/admin` | 401 | 403 | 200 |
| LAB-B `/api/events` | 401 | 403 | 200 |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol | Ruta | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-REP-V-anon | LAB-A / V | sin sesión | /api/reports | 403 | **200**; 2 pedidos con `email` del cliente | EV-ACC-05-002 | **D** |
| A-REP-C-anon | LAB-A / C | sin sesión | /api/reports | 403 | 403 «Acceso de administración requerido.» | EV-ACC-05-003 | **V** |
| A-REP-C-buyer | LAB-A / C | buyer | /api/reports | 403 | 403 | EV-ACC-05-003 | **V** |
| A-REP-C-admin | LAB-A / C | admin | /api/reports | 200 | 200; 2 pedidos | EV-ACC-05-003 | **V** |
| A-EVT-V-anon | LAB-A / V | sin sesión | /api/events | 401 | 401 «Inicia sesión para continuar.» | EV-ACC-05-002 | **V** |
| A-EVT-C-anon | LAB-A / C | sin sesión | /api/events | 401 | 401 | EV-ACC-05-003 | **V** |
| A-EVT-V-buyer | LAB-A / V | buyer | /api/events | 403 | 403 | EV-ACC-05-002 | **V** |
| A-EVT-C-admin | LAB-A / C | admin | /api/events | 200 | 200; 3 eventos | EV-ACC-05-003 | **V** |
| B-ADM-V-anon | LAB-B / V | sin sesión | /api/admin | 401 | 401 | EV-ACC-05-004 | **V** |
| B-ADM-C-anon | LAB-B / C | sin sesión | /api/admin | 401 | 401 | EV-ACC-05-005 | **V** |
| B-ADM-V-holder | LAB-B / V | holder | /api/admin | 403 | 403 | EV-ACC-05-004 | **V** |
| B-ADM-C-admin | LAB-B / C | admin | /api/admin | 200 | 200; 4 usuarios | EV-ACC-05-005 | **V** |
| B-EVT-V-anon | LAB-B / V | sin sesión | /api/events | 401 | 401 | EV-ACC-05-004 | **V** |
| B-EVT-C-anon | LAB-B / C | sin sesión | /api/events | 401 | 401 | EV-ACC-05-005 | **V** |
| B-EVT-C-holder | LAB-B / C | holder | /api/events | 403 | 403 | EV-ACC-05-005 | **V** |
| B-EVT-C-admin | LAB-B / C | admin | /api/events | 200 | 200; 3 eventos | EV-ACC-05-005 | **V** |

## 5. Procedimiento realmente ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | `npm run reset` (vulnerable y secure); `npm run lab` y `npm run secure`; `/api/health` `ok` en los cuatro puertos | 07/12/2026 22:53 UTC | Salida de consola del autor |
| 2 | Todos | Inspección del código: `app.php:130-133` (reportes sin control en V) y `app.php:138-140` (eventos admin); `server.mjs:107` (admin) y `:108` (eventos) | 22:53 UTC | EV-ACC-05-006 |
| 3 | Todos | Script `EV-ACC-05-001`: `GET` de cada ruta sin sesión y, cuando correspondía, tras `POST /api/login` del rol pertinente. Se registra estado y contenido (solo campos, sin secretos) | 22:53 UTC | EV-ACC-05-002 a 005 |
| 4 | Todos | Consolidación de la matriz de accesos | 22:53 UTC | EV-ACC-05-007 |
| 5 | Todos | `npm run reset` para restablecer las bases al seed al terminar | 22:54 UTC | Salida de consola del autor |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-ACC-05-001 | Todos | Script de ejecución de los 16 casos | Omar Quispe Vargas, 07/12/2026 | defd26e1bfb52232653f072e6841ac3ce91f4f657e1c26ad834ffec0f0b46273 | Pública |
| EV-ACC-05-002 | LAB-A / vulnerable | Casos LAB-A V (reportes, eventos) | Script, 22:53 UTC | ea9fff56102d3f54c65622a683103e96ef03f7f63cb12e09823426913e9f9c17 | Pública (datos sintéticos) |
| EV-ACC-05-003 | LAB-A / corregido | Casos LAB-A C | Script, 22:53 UTC | 3d3049b8fd7bfff5c379f5a369aaa51573e843f67ef1b212f90a42e58a230ba4 | Pública |
| EV-ACC-05-004 | LAB-B / vulnerable | Casos LAB-B V (admin, eventos) | Script, 22:53 UTC | 9358547139a8559477787324c5ba934a6d3b9297181d4f0145db4052fb045078 | Pública |
| EV-ACC-05-005 | LAB-B / corregido | Casos LAB-B C | Script, 22:53 UTC | 1e53a0105218be1e789e79f5edff129af4f978a9cd3668c3c499893c874eeba8 | Pública |
| EV-ACC-05-006 | Todos | Líneas de código (reportes, admin, eventos) | Lectura con grep, 22:53 UTC | 448ae79cf92656e856953d7d827fd8fb559e01f48108a844c85a8c1d1eb7c86f | Pública |
| EV-ACC-05-007 | Todos | Resumen de la matriz de accesos | Script, 22:53 UTC | c79c753b82f7c29161d46ee26878b23b320746dadde0b2d2fad6bc9d88723564 | Pública |

Todos los soportes son originales, sin transformación posterior. Cookies, tokens CSRF y contraseñas omitidos.

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / vulnerable | C-02, C-10; v5.0.0-8.2.1 | **Deficiencia comprobada** | **Condición:** `app.php:130-133` solo exige administrador cuando `!vulnerable()`; en V, `/api/reports` responde sin autenticación. **Prueba:** una petición sin sesión devolvió **200** con 2 pedidos, incluido el campo `email` del cliente (CM-07). La bitácora `/api/events` sí se mantuvo restringida (401/403) | Reportes; no se probó la ruta de depuración (INF-03) |
| LAB-A / corregido | C-02, C-10 | Conforme en la muestra | `/api/reports` devuelve 403 sin sesión y para comprador; solo administrador obtiene 200. `/api/events` exige sesión y rol admin | Reportes y eventos |
| LAB-B / vulnerable y corregido | C-02, C-10 | Conforme en la muestra | `/api/admin` y `/api/events` exigen sesión (401) y rol administrador (403 para titular) en ambos modos; solo el administrador obtiene el contenido | Administración y eventos |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **LAB-A modo vulnerable** la ruta de reportes (`/api/reports`) no exige autenticación ni rol, por lo que un usuario sin sesión obtiene pedidos y correos de clientes (CM-07), incumpliendo C-02, C-10 y v5.0.0-8.2.1.
- La bitácora (`/api/events`) de LAB-A y las rutas de administración/eventos de LAB-B restringen correctamente el acceso a administrador en ambos modos.
- El resultado se refiere al laboratorio en el commit indicado; no describe sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se propone un hallazgo por la exposición de reportes sin sesión (CM-07), con riesgo R08.
- La ruta de depuración `/api/debug` (CM-06/VP-07) queda en el dominio INF (Alex) para no duplicar el hallazgo.

## 8. Revisión y resolución

| Revisor real | Fecha real | Alcance de revisión y caso reproducido | Observación | Respuesta y evidencia adicional | Resultado de revisión |
|---|---|---|---|---|---|
| Alex David Tola Julián | 07/12/2026 | Revisó la cédula, sus evidencias (EV-ACC-05-001 a 007) y el caso determinante A-REP-V-anon (CM-07) | Sin observaciones | — | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Omar Quispe Vargas | 07/12/2026 | Ejecución de 16 casos de reportes y bitácora, inspección de código y redacción | | LC-ACC-05, EV-ACC-05-001 a 007 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
