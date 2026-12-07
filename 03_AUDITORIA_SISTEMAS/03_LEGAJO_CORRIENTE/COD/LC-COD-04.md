# LC-COD-04 — CSV y errores

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-COD-04 |
| Autor | José Luis Quispe Vargas |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 15:41 a 15:42 (UTC−4, La Paz); registros técnicos en UTC 19:41–19:42 |
| Objeto y sistema | CSV: solo LAB-B VíaPass, porque LAB-A no tiene exportación CSV. Errores: LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; LAB-A 127.0.0.1:8081 / 8181; LAB-B 127.0.0.1:8082 / 8182 |
| Versión examinada | ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414, sin cambios locales (baseline EV-COD-01-001) |
| Herramientas | Node.js v24.12.0 (fetch); PHP CLI 8.4.12. Los CSV se guardaron como texto y se leyeron como texto; no se abrieron en una hoja de cálculo |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | PL-01 y PL-10; laboratorio local con datos sintéticos |
| Programa y criterio | PL-07, LC-COD-04; C-07 y C-10 de PL-06. Requisitos v5.0.0-1.2.10, v5.0.0-16.5.1 y v5.0.0-16.5.3 de OWASP ASVS (N-04). Control 8.28 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05). Escenario de catálogo VP-06 |
| Riesgo de planificación | R09 de PL-05: interpretación de una entrada como fórmula CSV (6, medio). R08: exposición de información técnica (9, medio) |
| Estado de trabajo | En revisión |

## 2. Objetivo y criterio de aceptación

**Objetivo:**
1. Comprobar si la exportación CSV de VíaPass neutraliza un valor que empieza por `=`, para que una hoja de cálculo no lo interprete como fórmula.
2. Comprobar si los errores inesperados de ambos sistemas muestran al usuario información técnica interna.

**Control esperado y condición para aceptarlo:**
- En el CSV, toda celda cuyo primer carácter sea `=`, `+`, `-`, `@`, tabulación o nulo lleva una comilla simple delante.
- Ante un error inesperado, el usuario recibe un mensaje genérico, sin consultas, nombres de tablas ni códigos internos.
- Los errores previstos (dato inválido, recurso inexistente) devuelven un mensaje funcional.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-07 y C-10 | El CSV neutraliza entradas con prefijo de fórmula; la exposición de información técnica responde al alcance | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-1.2.10** | Protección contra inyección de CSV y fórmulas, según RFC 4180 (2.6 y 2.7). Los caracteres especiales «including '=', '+', '-', '@', '\t' (tab), and '\0' (null character) must be escaped with a single quote if they appear as the first character in a field value» | Cap. V1, sección V1.2 «Injection Prevention» |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-16.5.1** | «A generic message is returned to the consumer when an unexpected or security‑sensitive error occurs, ensuring no exposure of sensitive internal system data such as stack traces, queries…» | Cap. V16 «Security Logging and Error Handling», sección V16.5 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-16.5.3** | La aplicación falla de forma segura ante una excepción, sin quedar abierta | Sección V16.5 |
| N-03 ISO/IEC 27002:2022, **control 8.28** | Codificación segura; eliminar defectos de programación explotables | Págs. 132–133 |
| N-05 NIST SP 800-218, **PW.5.1** | Prácticas de codificación segura del lenguaje y el entorno | Grupo PW |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | Verificación de la información y generación de hallazgos | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | **CSV:** `GET /api/report.csv` de LAB-B (función `csvCell`). **Errores:** manejadores globales de ambos sistemas (`router.php` y el `catch` de `server.mjs`) y las rutas que generan errores previstos e imprevistos |
| Muestra y selección por riesgo | **CSV:** el titular mateo cambia su nombre a `=1+1 COD04`, el valor de prueba del programa, y exporta su historial. **Errores, tres entradas por sistema:**<br>• JSON malformado;<br>• un dato que choca con una restricción única de la base (correo de otra cuenta en LAB-A, placa existente LAB-101 en LAB-B);<br>• un identificador inexistente.<br>La segunda es la que produce un error imprevisto |
| Roles y cuentas sintéticas | mateo@example.test en ambos sistemas |
| Estado inicial y punto de recuperación | Bases con los datos de LC-COD-01 a 03, sin reiniciar. El nombre de mateo en LAB-B se restituyó a «Mateo Demo» al final de cada modo (EV-COD-04-002 y 004). El cambio de correo duplicado fue rechazado, así que no alteró datos |
| Exclusiones y limitaciones | No se abrió el CSV en Excel ni en LibreOffice, para no ejecutar fórmulas; se analizó su contenido como texto. La ruta `/api/debug` (CM-06) corresponde a LC-INF-03. No se buscaron más rutas que lancen excepciones |
| Datos equivalentes entre modos | Mismas cuentas, valores y rutas en V y C |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado y dato antes/después | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| B-04-V | LAB-B / V | mateo; historial con 3 pasos | Nombre `=1+1 COD04` y exportación CSV | Celda «Titular» = `"'=1+1 COD04"` | 200, `text/csv`. Las 3 filas tienen `"=1+1 COD04"`, **sin comilla simple**. Al abrirlo, una hoja de cálculo trataría la celda como fórmula | EV-COD-04-002, 003 | **D** |
| B-04-C | LAB-B / C | Igual | Igual | Igual | 200. Las 3 filas tienen `"'=1+1 COD04"`: neutralizado | EV-COD-04-004, 005 | **V** |
| A-04-1 | LAB-A / V y C | mateo | `PATCH /api/profile` con cuerpo `{nombre:` | 400 con mensaje funcional | 400 «JSON inválido.» en ambos modos | EV-COD-04-006, 007 | **V** |
| A-04-2-V | LAB-A / V | mateo | `PATCH /api/profile` con el correo de lucia | Error controlado sin detalle interno | 500 «**SQLSTATE[23000]: Integrity constraint violation: 19 UNIQUE constraint failed: users.email**» | EV-COD-04-006 | **D** |
| A-04-2-C | LAB-A / C | Igual | Igual | Igual | 500 «No se pudo completar la operación.»: genérico | EV-COD-04-007 | **V** |
| A-04-3 | LAB-A / V y C | mateo | `GET /api/orders/999999` | 404 funcional | 404 «Pedido no encontrado.» en ambos modos | EV-COD-04-006, 007 | **V** |
| B-04e-1 | LAB-B / V y C | mateo | `POST /api/vehicles` con cuerpo `{placa:` | 400 funcional | 400 «JSON inválido.» en ambos modos | EV-COD-04-008, 009 | **V** |
| B-04e-2-V | LAB-B / V | mateo | `POST /api/vehicles` con placa LAB-101 (ya existe) | Error controlado sin detalle interno | 500 «**UNIQUE constraint failed: vehicles.plate**» | EV-COD-04-008 | **D** |
| B-04e-2-C | LAB-B / C | Igual | Igual | Igual | 500 «No se pudo completar la operación.»: genérico | EV-COD-04-009 | **V** |
| B-04e-3 | LAB-B / V y C | mateo | `GET /api/vehicles/999999` | 404 funcional | 404 «Vehículo no encontrado.» en ambos modos | EV-COD-04-008, 009 | **V** |

## 5. Procedimiento realmente ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | Comprobar que los cuatro servidores responden (`/api/health` = `ok`); mismo baseline de LC-COD-01 | 19:41 UTC | EV-COD-01-001 |
| 2 | B-04 | Script `EV-COD-04-001`, en cada modo:<br>• inicia sesión como mateo en LAB-B;<br>• lee su nombre y lo cambia a `=1+1 COD04`;<br>• descarga `/api/report.csv` y guarda el archivo exacto;<br>• restituye el nombre | 19:41:53 UTC (V), 19:41:54 UTC (C) | EV-COD-04-002 a 005 |
| 3 | A-04, B-04e | Mismo script: tres peticiones de error por sistema y modo; registra estado HTTP y cuerpo (sin token CSRF) | 19:41:53–54 UTC | EV-COD-04-006 a 009 |
| 4 | Todos | Lectura del CSV como texto (no se abrió en una hoja de cálculo) y extracción de código: `server.mjs:16, 103–105, 118`, `router.php:25–26` y `app.php:128` | 19:42:21 UTC | EV-COD-04-010 |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-COD-04-001 | Todos | Script de ejecución | J. L. Quispe, 07/12/2026 | 5494426581188ef8f867c83779692972762f1494b5f4378176d49ac390323f40 | Pública |
| EV-COD-04-002 | B-04-V | Cambio de nombre, exportación y restitución | Script, 19:41:53 UTC | 7f16013865e3cb03877d3f259b1271bdda5a693ad9c0eb270f5a1a606d01f5b5 | Pública (datos sintéticos) |
| EV-COD-04-003 | B-04-V | CSV descargado, sin modificar | Servidor 8082, 19:41:53 UTC | 92fba58249b1c4c1efc7e800fdf7995817c889145e2a4ca2624def5b444e8d68 | Pública. No abrir en una hoja de cálculo |
| EV-COD-04-004 | B-04-C | Cambio de nombre, exportación y restitución | Script, 19:41:54 UTC | c0e116bd793441138e3495946f3cdf73b1944cebe021ff84b30759465cc50b03 | Pública |
| EV-COD-04-005 | B-04-C | CSV descargado, sin modificar | Servidor 8182, 19:41:54 UTC | 479992542f834ad33beff36b266e7890bc61465c01f7bd752ba6e41027c6a27d | Pública |
| EV-COD-04-006 | A-04 / V | Tres respuestas de error | Script, 19:41:53 UTC | dbcbf69a2f4e8588b6e2d22f31dd6ca52a21f0d2c5d24b5d6edba5ef3b22944d | Pública |
| EV-COD-04-007 | A-04 / C | Ídem | Script, 19:41:54 UTC | 508001cff5672a0ef0ccb730eb054b8286f576297d080f905d41abe183f00408 | Pública |
| EV-COD-04-008 | B-04e / V | Ídem | Script, 19:41:53 UTC | b774d2a57fc47f9e3093c3dc4c2456d1ad096000753084333af70c720040c188 | Pública |
| EV-COD-04-009 | B-04e / C | Ídem | Script, 19:41:54 UTC | 5b5a1319bcef201904487183e59a737bb2f0e0b893b848b5ea2c72737e06c828 | Pública |
| EV-COD-04-010 | Todos | Líneas de código de exportación y manejo de errores | sed/nl, 19:42:21 UTC | c596ca1c8c1a968ffbbfded2ddb20be015854f9a908cce4ac6e019983e3b6145 | Pública |
| EV-COD-04-011 | Todos | Resumen de los casos | Script, 19:41:54 UTC | c31ada3b5797517f1584145d6419ab294d5b03531d6d4876a7f1e0c381c878a0 | Pública |

Todos los soportes son originales generados en esta ejecución, sin transformación. EV-COD-04-010 se regeneró a las 19:42 UTC para corregir el número de líneas de `router.php`; la huella registrada es la del archivo final.

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-B / vulnerable — CSV | C-07; v5.0.0-1.2.10; ISO/IEC 27002 8.28; PW.5.1 | **Deficiencia comprobada** | **Condición:** `csvCell` (`server.mjs:16`) solo antepone la comilla simple cuando el modo no es vulnerable; en modo vulnerable deja el valor entre comillas dobles, sin más.<br>**Prueba:** el CSV contiene `"=1+1 COD04"` en las 3 filas (EV-COD-04-003). Las comillas dobles de RFC 4180 delimitan el campo, pero no impiden que una hoja de cálculo interprete el `=` inicial.<br>**Efecto:** un titular puede poner en su nombre una fórmula que se evalúa en el equipo de quien abra el reporte | Se probó con `=`. Los prefijos `+`, `-`, `@` y tabulación no se probaron uno por uno; el código vulnerable no trata ninguno. El CSV solo incluye los pasos del propio titular, así que el riesgo depende de quién reciba ese archivo |
| LAB-B / corregido — CSV | Igual | **Conforme en la muestra** | La celda se exportó como `"'=1+1 COD04"` (EV-COD-04-005). La expresión regular de `server.mjs:16` cubre `= + @ -`, tabulación y retorno de carro | El carácter nulo `\0`, que ASVS también menciona, no está en la expresión regular. Es una diferencia menor y no se probó |
| LAB-A / vulnerable — errores | C-10; v5.0.0-16.5.1; 8.28 | **Deficiencia comprobada** | **Condición:** `router.php:26` devuelve `$e->getMessage()` al usuario.<br>**Prueba:** el correo duplicado expuso el código SQLSTATE, el motor (restricción 19), la tabla y la columna `users.email` (EV-COD-04-006).<br>**Además:** `app.php:128` no comprueba antes si el correo ya existe, por lo que un caso previsible termina en error 500 | Un error imprevisto. Los errores previstos (JSON y pedido inexistente) devolvieron mensajes funcionales |
| LAB-A / corregido — errores | Igual | **Conforme en la muestra** respecto de 16.5.1 | Mensaje genérico «No se pudo completar la operación.» (EV-COD-04-007) | Observación: el correo duplicado sigue respondiendo 500 en lugar de un error funcional (409 o 400). No expone información, pero indica que falta validar el duplicado (v5.0.0-2.2.1). Se anota para el manual; no es deficiencia de exposición |
| LAB-B / vulnerable — errores | Igual | **Deficiencia comprobada** | `server.mjs:118` devuelve `e.message` cuando el error no es controlado. La placa duplicada expuso «UNIQUE constraint failed: vehicles.plate» (EV-COD-04-008) | Un error imprevisto |
| LAB-B / corregido — errores | Igual | **Conforme en la muestra** respecto de 16.5.1 | Mensaje genérico (EV-COD-04-009) | Igual observación: la placa duplicada responde 500 en lugar de un error funcional |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **modo vulnerable**:
  - la exportación CSV de VíaPass no neutraliza los valores que empiezan como fórmula;
  - ambos sistemas devuelven al usuario el mensaje interno de la base de datos cuando ocurre un error no controlado, con nombres de tablas y columnas.
- En **modo corregido**, el CSV lleva la comilla simple de neutralización y los errores imprevistos devuelven un mensaje genérico.
- En los dos modos, los duplicados de correo y placa terminan en error 500. Es una validación faltante, sin exposición en el modo corregido.
- El resultado describe los laboratorios en el commit indicado, no sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se proponen dos hallazgos, pendientes del correlativo H que asigna Omar Quispe Vargas:
  - **inyección de fórmulas en el CSV** de LAB-B (vulnerable), riesgo R09;
  - **exposición de mensajes internos de error** en LAB-A y LAB-B (vulnerable), riesgo R08, con causa común.
- Las respuestas de error se entregan a Alex (LC-INF-03) para consolidarlas con la revisión de depuración, sin duplicar el hallazgo.
- Para el manual: regla R-18 (mensajes de error genéricos y detalle solo en el registro interno). Se propone añadir a R-13 la validación de duplicados antes de escribir y una regla para exportaciones CSV.

## 8. Revisión y resolución

| Revisor real | Fecha real | Alcance de revisión y caso reproducido | Observación | Respuesta y evidencia adicional | Resultado de revisión |
|---|---|---|---|---|---|
| | | | | | |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| José Luis Quispe Vargas | 07/12/2026 | Exportación CSV, pruebas de error en ambos sistemas y modos, inspección de código y redacción | | LC-COD-04, EV-COD-04-001 a 011 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
