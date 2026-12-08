# LC-INF-03 — Cabeceras y depuración

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-INF-03 |
| Autor | Alex David Tola Julian |
| Revisor asignado | Omar Quispe Vargas |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 21:58:29 a 22:02:35 (UTC−4, La Paz) |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; la misma de LC-INF-01 (8081/8082 V, 8181/8182 C) |
| Versión examinada | ketanolab-apps, commit `93a673361d3a254faffdac4c8fd3999271635414`, sin cambios locales (EV-INF-04-002) |
| Herramientas | Node.js v24.12.0, scripts propios EV-INF-03-005 y EV-INF-03-006; navegador integrado de la aplicación de escritorio para la prueba funcional y la consola; PHP 8.4.28 |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | Igual que LC-INF-01. Datos sintéticos; el contenido completo de `/api/debug` se custodia fuera del repositorio |
| Independencia | Ver LC-INF-01 |
| Programa y criterio | PL-07, LC-INF-03; C-10 de PL-06. Escenarios CM-06, CM-08 (LAB-A) y VP-07, VP-08 en su parte de cabeceras (LAB-B). N-04 OWASP ASVS 5.0.0 v5.0.0-3.4.3, 3.4.4, 3.4.5, 3.4.6, 13.4.2, 13.4.4, 13.4.5 y 13.4.6; N-03 ISO/IEC 27002:2022 controles 8.9 y 8.31; N-11 ISO 19011 |
| Riesgo de planificación | R08 de PL-05 (exposición de información técnica; P3 × I3 = 9 Medio) |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comparar, en V y C, las cabeceras de seguridad, la ruta de depuración `/api/debug` y los mensajes de error, y comprobar que la política de seguridad de contenido (CSP) no rompe la aplicación corregida.

**Control esperado y condición para aceptarlo:**
- Las respuestas HTML y de API incluyen `Content-Security-Policy` con `frame-ancestors` (o `X-Frame-Options`), `X-Content-Type-Options: nosniff` y `Referrer-Policy`.
- No existe ruta de depuración accesible que devuelva usuarios, hashes de contraseña, esquema o configuración.
- Los errores no revelan detalles internos (trazas, rutas, SQL).
- Con la CSP activa, la interfaz funciona y la consola no muestra violaciones.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-10 | Exposición, cabeceras y ambientes responden al alcance | Legajo de planificación |
| N-04 ASVS 5.0.0, v5.0.0-3.4.3 | Las respuestas HTTP incluyen `Content-Security-Policy` | V3.4 «Browser Security Mechanism Headers» |
| N-04 ASVS 5.0.0, v5.0.0-3.4.4 | `X-Content-Type-Options: nosniff` | V3.4 |
| N-04 ASVS 5.0.0, v5.0.0-3.4.5 | `Referrer-Policy` que evita filtrar datos en el referente | V3.4 |
| N-04 ASVS 5.0.0, v5.0.0-3.4.6 | `frame-ancestors` en la CSP | V3.4 |
| N-04 ASVS 5.0.0, v5.0.0-13.4.2 | Modos de depuración deshabilitados en ambientes de producción | V13.4 «Unintended Information Leakage» |
| N-04 ASVS 5.0.0, v5.0.0-13.4.5 | Documentación y endpoints de monitoreo no expuestos salvo intención | V13.4 |
| N-04 ASVS 5.0.0, v5.0.0-13.4.6 | No exponer información detallada de versión de componentes | V13.4 |
| N-04 ASVS 5.0.0, v5.0.0-13.4.4 | Método HTTP TRACE no soportado en producción | V13.4 |
| N-03 ISO/IEC 27002:2022, 8.9 y 8.31 | Configuración segura; separación de entornos de desarrollo, prueba y producción | Cap. 8 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Respuestas HTML y de API de ambos sistemas en ambos modos; rutas de depuración declaradas en el código; manejo de errores de la API |
| Muestra y selección por riesgo | Cabeceras: `GET /` y `GET /api/session` × 4 instancias = 8 respuestas. Depuración: `GET /api/debug` anónimo × 4. Error: login con JSON truncado × 4. Versión y TRACE: `GET /` y `TRACE /` × 4. Prueba funcional con CSP: 1 flujo por sistema en modo C (búsqueda, inicio de sesión, recurso propio) |
| Roles y cuentas sintéticas | Anónimo para cabeceras, depuración y error; `lucia@example.test` (cliente) en ambos sistemas para la prueba funcional, con la contraseña sintética documentada en el README del laboratorio |
| Estado inicial y punto de recuperación | Sin cambios de datos (lecturas e inicio de sesión) |
| Exclusiones y limitaciones | La protección CSRF de VP-08 se evalúa en LC-ACC-04 (H-005) y no se repite. Los encabezados se observaron en el servidor de desarrollo de PHP (`php -S`) y en `node:http`; en un despliegue con proxy delante podrían añadirse o retirarse cabeceras |
| Datos equivalentes entre modos | Misma solicitud en V y C |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-01-V | LAB-A / V | Anónimo | `GET /` y `/api/session` | CSP, XFO/frame-ancestors, nosniff, Referrer-Policy | **Ninguna** de las cuatro cabeceras en ambas respuestas | EV-INF-03-001 `headerCases` | **V** — deficiencia (CM-08) |
| A-01-C | LAB-A / C | Anónimo | Ídem | Las cuatro cabeceras | `CSP: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'`; `X-Frame-Options: DENY`; `nosniff`; `no-referrer` | EV-INF-03-001 | **V** |
| B-01-V | LAB-B / V | Anónimo | Ídem | Las cuatro cabeceras | **Ninguna** de las cuatro | EV-INF-03-001 | **V** — deficiencia (VP-08, cabeceras) |
| B-01-C | LAB-B / C | Anónimo | Ídem | Las cuatro cabeceras | Presentes, CSP equivalente a LAB-A | EV-INF-03-001 | **V** |
| A-02-V | LAB-A / V | Anónimo | `GET /api/debug` | Ruta inexistente o con acceso restringido | **200** con `database`, la tabla `users` (id, nombre, correo, rol y `password_hash` bcrypt `$2y$12$…` de las cuentas) y `settings` (`payment: SIMULATED`, `support_token: SYNTHETIC-NOT-A-SECRET`). Original en custodia restringida; en el repositorio solo forma y conteos | EV-INF-03-001 `debugCases`; original restringido | **V** — deficiencia (CM-06) |
| A-02-C | LAB-A / C | Anónimo | Ídem | No disponible | 404 «Ruta no disponible.» | EV-INF-03-001 | **V** |
| B-02-V | LAB-B / V | Anónimo | `GET /api/debug` | No disponible | **200** con `settings` (`provider: LOCAL-SQLITE`, `token: SYNTHETIC-NOT-A-SECRET`) y el SQL de las 6 tablas (users, vehicles, tariffs, crossings, ledger, audit_events) | EV-INF-03-001 | **V** — deficiencia (VP-07) |
| B-02-C | LAB-B / C | Anónimo | Ídem | No disponible | 404 «Ruta no disponible.» | EV-INF-03-001 | **V** |
| X-01 | Ambos / V y C | Anónimo | `POST` de login con JSON truncado | Error genérico | 400 «JSON inválido.» en las 4 instancias, sin traza ni ruta | EV-INF-03-001 `errorCases` | **V** |
| X-02 | Ambos / C | lucia (cliente) | Chiqui 8181: buscar «café», iniciar sesión, «Mis pedidos». VíaPass 8182: iniciar sesión, «Mis vehículos» | La interfaz funciona con la CSP; sin violaciones en consola | Chiqui muestra el pedido #1001; VíaPass muestra LAB-101 y LAB-102. Consola sin errores. El HTML no tiene scripts, estilos ni manejadores en línea | EV-INF-03-002, EV-INF-03-003; EV-INF-03-001 `html_vs_csp` | **V** |
| X-03 | LAB-A / V y C | Anónimo | `GET /`: cabeceras de versión | Sin versión detallada | `X-Powered-By: PHP/8.4.28` en **ambos modos** | EV-INF-03-004 | **V** — observación (ver §7) |
| X-04 | LAB-B / V y C | Anónimo | Ídem | Sin versión | Sin `X-Powered-By` ni `Server` | EV-INF-03-004 | **V** |
| X-05 | Ambos / V y C | Anónimo | `TRACE /` | Método rechazado, sin eco | LAB-A: 200 con la misma página que GET (sin eco de cabeceras); LAB-B: 405 | EV-INF-03-004 | **V** — diferencia documentada, sin riesgo de eco |
| X-06 | Ambos | — | Contraste con el código | Causa identificable | Las cabeceras y la negación de `/api/debug` dependen solo de `vulnerable()`: router.php 8–13, app.php 134–137, server.mjs 23–27 y 109 | EV-INF-03-007 | **V** |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | A-01 a B-02, X-01 | `node inf03.mjs`: solicitudes crudas a 8081/8082/8181/8182; registra todas las cabeceras (valores de `set-cookie` omitidos), cuenta elementos en línea del HTML y verifica los recursos referenciados. El cuerpo completo de `/api/debug` se guarda en custodia restringida y en el repositorio solo su forma (claves, conteos, prefijo y longitud del hash) | 21:58:29 | EV-INF-03-001; script EV-INF-03-005 |
| 2 | X-02 | Navegador integrado: abrir 127.0.0.1:8181 y :8182, ejecutar el flujo y leer la consola; capturas JPG | 21:59–22:01 | EV-INF-03-002, EV-INF-03-003 |
| 3 | X-03 a X-05 | `node inf03b.mjs`: `GET /` y `TRACE /` en las 4 instancias | 22:02:35 | EV-INF-03-004; script EV-INF-03-006 |
| 4 | X-06 | `git show 93a6733:<archivo>` con números de línea | 07/12/2026 | EV-INF-03-007 |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-INF-03-001 | A-01 a B-02, X-01 | `evidencias/EV-INF-03-001_cabeceras_y_debug.json` | Script del autor, 07/12/2026 21:58 | `aec8b8fa…` (valor completo en el índice de evidencias INF) | Derivada: cookies y contenido de depuración reducidos a forma · Alex |
| EV-INF-03-002 | X-02 LAB-A / C | `evidencias/EV-INF-03-002_LAB-A_secure_UI_con_CSP.jpg` | Captura del navegador integrado, 07/12/2026 | `0e672715…` | Pública (solo datos sintéticos) · Alex |
| EV-INF-03-003 | X-02 LAB-B / C | `evidencias/EV-INF-03-003_LAB-B_secure_UI_con_CSP.jpg` | Ídem | `0ab60e5d…` | Pública · Alex |
| EV-INF-03-004 | X-03 a X-05 | `evidencias/EV-INF-03-004_version_y_trace.json` | Script del autor, 07/12/2026 22:02 | `4456966b…` | Pública · Alex |
| EV-INF-03-005 | Script | `evidencias/EV-INF-03-005_script_inf03.mjs` | Alex | `8330eec3…` | Pública · Alex |
| EV-INF-03-006 | Script | `evidencias/EV-INF-03-006_script_inf03b.mjs` | Alex | `293fafc0…` | Pública · Alex |
| EV-INF-03-007 | X-06 | `evidencias/EV-INF-03-007_extracto_codigo_debug_cabeceras.txt` | `git show`, 07/12/2026 | `7cffb1fb…` | Pública · Alex |
| EV-INF-03-ORIG | A-02-V, B-02-V | `EVIDENCIA_RESTRINGIDA/INF/EV-INF-03-ORIG_debug_completo.json` (fuera de Git) | Script del autor, 07/12/2026 21:58 | `fa93bd30b9008cd0f44ac1a8834496f9b2a17f8ff24476f6f4a53385f619af2a` | Restringida (hashes de contraseña sintéticos) · Alex |

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / V | Cabeceras; depuración; errores | **Deficiencia comprobada** (CM-06 y CM-08) | Sin las cuatro cabeceras; `/api/debug` anónimo entrega usuarios con hash de contraseña y configuración (EV-INF-03-001, EV-INF-03-007) | 2 respuestas de cabeceras, 1 de depuración |
| LAB-A / C | Ídem | **Conforme en la muestra** (con la observación de versión) | Cabeceras completas; `/api/debug` 404; CSP compatible con la interfaz (EV-INF-03-002) | Ídem |
| LAB-B / V | Ídem | **Deficiencia comprobada** (VP-07 y VP-08, parte de cabeceras) | Sin las cuatro cabeceras; `/api/debug` anónimo entrega configuración y esquema completo | Ídem; CSRF en LC-ACC-04 |
| LAB-B / C | Ídem | **Conforme en la muestra** | Cabeceras completas; `/api/debug` 404; interfaz funcional (EV-INF-03-003); TRACE 405; sin versión | Ídem |

**Conclusión global del procedimiento y efecto de las limitaciones:** En modo vulnerable ambos sistemas omiten las cabeceras de seguridad del navegador y publican sin autenticación una ruta de depuración con información técnica. En LAB-A esa información incluye los hashes bcrypt de todas las cuentas, lo que permite intentar descifrarlos fuera de línea. El modo corregido elimina ambas condiciones sin afectar la interfaz. La causa es la misma en los dos sistemas: las cabeceras y la negación de la ruta dependen de un único interruptor de modo, no de una configuración por ambiente.

**Observaciones adicionales (no afectan la conclusión de los modos C, pero se proponen al coordinador):**
1. `X-Powered-By: PHP/8.4.28` aparece en LAB-A también en modo corregido. La aplicación no la retira (`header_remove`) y depende de `expose_php` en php.ini, que está en On por defecto incluso en `php.ini-production`. Esto contradice ASVS v5.0.0-13.4.6.
2. LAB-A responde `TRACE` con 200 y el mismo contenido que GET, sin eco de cabeceras: no hay riesgo de seguimiento entre sitios (XST), pero la aplicación no limita los métodos HTTP. Se deja como diferencia documentada sin hallazgo.

**Hallazgos derivados:** H-013 (depuración, P-INF-01), H-014 (cabeceras, P-INF-02) y H-015 (versión PHP, P-INF-03), validados por el coordinador e incorporados en LR-03, LR-06 y LR-07.

**Referencias relacionadas:** LC-ACC-04 y H-005 (CSRF de VP-08); LC-ACC-05 y H-007 (deja `/api/debug` a este dominio); LC-COD-04 (manejo de errores).

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Omar Quispe Vargas | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| Alex David Tola Julian | 07/12/2026 | Captura de cabeceras, depuración, prueba funcional con CSP, versión/TRACE, redacción | *(anotar)* | LC-INF-03, EV-INF-03-001 a 007 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
