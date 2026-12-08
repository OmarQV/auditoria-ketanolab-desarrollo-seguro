# LC-COD-04 — CSV y errores

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-COD-04 |
| Autor | José Luis Quispe Vargas |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 15:41 a 15:42 (UTC−4, La Paz); registros técnicos en UTC 19:41–19:42. Ampliación con capturas: 07/12/2026, 17:58 a 18:02 (UTC−4); UTC 21:58–22:02 |
| Objeto y sistema | CSV: solo LAB-B VíaPass, porque LAB-A no tiene exportación CSV. Errores: LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; LAB-A 127.0.0.1:8081 / 8181; LAB-B 127.0.0.1:8082 / 8182 |
| Versión examinada | ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414, sin cambios locales (baseline EV-001) |
| Herramientas | Node.js v24.12.0 (fetch); PHP CLI 8.4.12. Los CSV se guardaron como texto y se leyeron como texto; no se abrieron en una hoja de cálculo |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | PL-1 y PL-10; laboratorio local con datos sintéticos |
| Programa y criterio | PL-7, LC-COD-04; C-07 y C-10 de PL-6. Requisitos v5.0.0-1.2.10, v5.0.0-16.5.1 y v5.0.0-16.5.3 de OWASP ASVS (N-04). Control 8.28 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05). Escenario de catálogo VP-06 |
| Riesgo de planificación | R09 de PL-5: interpretación de una entrada como fórmula CSV (6, medio). R08: exposición de información técnica (9, medio) |
| Estado de revisión | Revisado |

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
| PL-6 C-07 y C-10 | El CSV neutraliza entradas con prefijo de fórmula; la exposición de información técnica responde al alcance | Legajo de planificación |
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
| Estado inicial y punto de recuperación | Bases con los datos de LC-COD-01 a 03, sin reiniciar. El nombre de mateo en LAB-B se restituyó a «Mateo Demo» al final de cada modo (EV-043 y EV-045). El cambio de correo duplicado fue rechazado, así que no alteró datos |
| Exclusiones y limitaciones | No se abrió el CSV en Excel ni en LibreOffice, para no ejecutar fórmulas; se analizó su contenido como texto. La ruta `/api/debug` (CM-06) corresponde a LC-5/3. No se buscaron más rutas que lancen excepciones |
| Datos equivalentes entre modos | Mismas cuentas, valores y rutas en V y C |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado y dato antes/después | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| B-04-V | LAB-B / V | mateo; historial con 3 pasos | Nombre `=1+1 COD04` y exportación CSV | Celda «Titular» = `"'=1+1 COD04"` | 200, `text/csv`. Las 3 filas tienen `"=1+1 COD04"`, **sin comilla simple**. Al abrirlo, una hoja de cálculo trataría la celda como fórmula | EV-043, EV-044 | **D** |
| B-04-C | LAB-B / C | Igual | Igual | Igual | 200. Las 3 filas tienen `"'=1+1 COD04"`: neutralizado | EV-045, EV-046 | **V** |
| A-04-1 | LAB-A / V y C | mateo | `PATCH /api/profile` con cuerpo `{nombre:` | 400 con mensaje funcional | 400 «JSON inválido.» en ambos modos | EV-047, EV-048 | **V** |
| A-04-2-V | LAB-A / V | mateo | `PATCH /api/profile` con el correo de lucia | Error controlado sin detalle interno | 500 «**SQLSTATE[23000]: Integrity constraint violation: 19 UNIQUE constraint failed: users.email**» | EV-047 | **D** |
| A-04-2-C | LAB-A / C | Igual | Igual | Igual | 500 «No se pudo completar la operación.»: genérico | EV-048 | **V** |
| A-04-3 | LAB-A / V y C | mateo | `GET /api/orders/999999` | 404 funcional | 404 «Pedido no encontrado.» en ambos modos | EV-047, EV-048 | **V** |
| B-04e-1 | LAB-B / V y C | mateo | `POST /api/vehicles` con cuerpo `{placa:` | 400 funcional | 400 «JSON inválido.» en ambos modos | EV-049, EV-050 | **V** |
| B-04e-2-V | LAB-B / V | mateo | `POST /api/vehicles` con placa LAB-101 (ya existe) | Error controlado sin detalle interno | 500 «**UNIQUE constraint failed: vehicles.plate**» | EV-049 | **D** |
| B-04e-2-C | LAB-B / C | Igual | Igual | Igual | 500 «No se pudo completar la operación.»: genérico | EV-050 | **V** |
| B-04e-3 | LAB-B / V y C | mateo | `GET /api/vehicles/999999` | 404 funcional | 404 «Vehículo no encontrado.» en ambos modos | EV-049, EV-050 | **V** |
| B-04-CAP-V | LAB-B / V | mateo; historial con un paso | Estación `=1+1` en el paso `AUD-CSV-V-001` y exportación CSV | Celda neutralizada | 200, `text/csv`. La fila contiene `"=1+1"` **sin comilla simple**; el archivo se guardó sin abrir en hoja de cálculo | EV-054, EV-056 | **D** |
| B-04-CAP-C | LAB-B / C | Igual | Estación `=1+1` en el paso `AUD-CSV-C-001` y exportación CSV | Celda neutralizada | 200. La fila contiene `"'=1+1"`: neutralizado | EV-055, EV-057 | **V** |
| A-04-CAP-V | LAB-A / V | Sin sesión; búsqueda `q` | `GET /api/products?q=%27` | Error controlado sin detalle interno | 500 con «SQLSTATE[HY000]: General error: 1 unrecognized token: "' ORDER BY id"»: expone el motor y un fragmento de la consulta | EV-058 | **D** |
| A-04-CAP-C | LAB-A / C | Igual | Misma petición | Sin error técnico | 200 con `items: []`; la consulta parametrizada no genera excepción | EV-059 | **V** |
| B-04e-CAP-V | LAB-B / V | mateo | `POST /api/vehicles` con placa `LAB-101` (ya existe) | Error controlado sin detalle interno | 500 «UNIQUE constraint failed: vehicles.plate» | EV-060 | **D** |
| B-04e-CAP-C | LAB-B / C | Igual, con token CSRF | Igual | Error controlado sin detalle interno | 500 «No se pudo completar la operación.»: genérico | EV-061 | **V** |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | Comprobar que los cuatro servidores responden (`/api/health` = `ok`); mismo baseline de LC-COD-01 | 19:41 UTC | EV-001 |
| 2 | B-04 | Script `EV-042`, en cada modo:<br>• inicia sesión como mateo en LAB-B;<br>• lee su nombre y lo cambia a `=1+1 COD04`;<br>• descarga `/api/report.csv` y guarda el archivo exacto;<br>• restituye el nombre | 19:41:53 UTC (V), 19:41:54 UTC (C) | EV-043 a EV-046 |
| 3 | A-04, B-04e | Mismo script: tres peticiones de error por sistema y modo; registra estado HTTP y cuerpo (sin token CSRF) | 19:41:53–54 UTC | EV-047 a EV-050 |
| 4 | Todos | Lectura del CSV como texto (no se abrió en una hoja de cálculo) y extracción de código: `server.mjs:16, 103–105, 118`, `router.php:25–26` y `app.php:128` | 19:42:21 UTC | EV-051 |
| 5 | B-04-CAP, A-04-CAP, B-04e-CAP | Captura visual en navegador Chromium: exportación CSV con la estación `=1+1` y errores inducidos en ambos sistemas y modos; el CSV se muestra como texto, sin abrirlo en hoja de cálculo | 21:58–22:02 UTC | EV-054 a EV-061 |

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-042 | Todos | Script de ejecución | J. L. Quispe, 07/12/2026 | 5494426581188ef8f867c83779692972762f1494b5f4378176d49ac390323f40 | Pública |
| EV-043 | B-04-V | Cambio de nombre, exportación y restitución | Script, 19:41:53 UTC | 7f16013865e3cb03877d3f259b1271bdda5a693ad9c0eb270f5a1a606d01f5b5 | Pública (datos sintéticos) |
| EV-044 | B-04-V | CSV descargado, sin modificar | Servidor 8082, 19:41:53 UTC | 92fba58249b1c4c1efc7e800fdf7995817c889145e2a4ca2624def5b444e8d68 | Pública. No abrir en una hoja de cálculo |
| EV-045 | B-04-C | Cambio de nombre, exportación y restitución | Script, 19:41:54 UTC | c0e116bd793441138e3495946f3cdf73b1944cebe021ff84b30759465cc50b03 | Pública |
| EV-046 | B-04-C | CSV descargado, sin modificar | Servidor 8182, 19:41:54 UTC | 479992542f834ad33beff36b266e7890bc61465c01f7bd752ba6e41027c6a27d | Pública |
| EV-047 | A-04 / V | Tres respuestas de error | Script, 19:41:53 UTC | dbcbf69a2f4e8588b6e2d22f31dd6ca52a21f0d2c5d24b5d6edba5ef3b22944d | Pública |
| EV-048 | A-04 / C | Ídem | Script, 19:41:54 UTC | 508001cff5672a0ef0ccb730eb054b8286f576297d080f905d41abe183f00408 | Pública |
| EV-049 | B-04e / V | Ídem | Script, 19:41:53 UTC | b774d2a57fc47f9e3093c3dc4c2456d1ad096000753084333af70c720040c188 | Pública |
| EV-050 | B-04e / C | Ídem | Script, 19:41:54 UTC | 5b5a1319bcef201904487183e59a737bb2f0e0b893b848b5ea2c72737e06c828 | Pública |
| EV-051 | Todos | Líneas de código de exportación y manejo de errores | sed/nl, 19:42:21 UTC | c596ca1c8c1a968ffbbfded2ddb20be015854f9a908cce4ac6e019983e3b6145 | Pública |
| EV-052 | Todos | Resumen de los casos | Script, 19:41:54 UTC | c31ada3b5797517f1584145d6419ab294d5b03531d6d4876a7f1e0c381c878a0 | Pública |
| EV-053 | B-04-CAP | Script de captura del CSV en ambos modos | J. L. Quispe, 07/12/2026 | e677e00359ce870f1e5eb3d03256253b291d7cfcf407d44162a41fe190b49add | Pública |
| EV-054 | B-04-CAP-V | CSV vulnerable con `"=1+1"` sin neutralizar | Servidor 8082, 21:59 UTC | 048644e58b01e2f1208841be3bca965331a0115115566e2c34bf6a211d6f191e | Pública. No abrir en hoja de cálculo |
| EV-055 | B-04-CAP-C | CSV corregido con `"'=1+1"` | Servidor 8182, 21:59 UTC | bac77c0d8f752690d9d2c06b89e011a3f0dbd5c7d17c28f3683979c354d1d6a1 | Pública. No abrir en hoja de cálculo |
| EV-056 | B-04-CAP-V | Captura del CSV vulnerable mostrado como texto | Navegador Chromium, 07/12/2026 21:59 UTC | 59c4606380b80777362eb42783634caacb5b6ec125de35aa16346129998b8041 | Pública (datos sintéticos) |
| EV-057 | B-04-CAP-C | Captura del CSV corregido mostrado como texto | Navegador Chromium, 07/12/2026 21:59 UTC | b406369bc73d78a39a05e23f49b85c1b363949e4779566f7930af732928d973d | Pública (datos sintéticos) |
| EV-058 | A-04-CAP-V | Captura del error SQLSTATE de LAB-A vulnerable | Navegador Chromium, 07/12/2026 22:00 UTC | f27246834dd1bba0268c97ab3da71ea2889ca4b78809dbf87aa7f0acf8396fe4 | Pública (datos sintéticos) |
| EV-059 | A-04-CAP-C | Captura de la misma entrada sin error técnico en LAB-A corregido | Navegador Chromium, 07/12/2026 22:02 UTC | b33deccd9983c3c24de46be55a1b85f0f9e0f36dadd3a7653ca07b6c7bed63db | Pública |
| EV-060 | B-04e-CAP-V | Captura del error UNIQUE de LAB-B vulnerable | Navegador Chromium, 07/12/2026 22:00 UTC | e827c8714e0ad47cefe2dbf2332e87416ac2b6317ef48ef45caee888d77b40ce | Pública (datos sintéticos) |
| EV-061 | B-04e-CAP-C | Captura del mensaje genérico en LAB-B corregido | Navegador Chromium, 07/12/2026 22:01 UTC | 9442e0513fd5ee39e5b61e14ef6f2ca89fc5408d0689e80bcfab0f2ce0e53f5f | Pública |

Todos los soportes son originales generados en esta ejecución, sin transformación. EV-051 se regeneró a las 19:42 UTC para corregir el número de líneas de `router.php`; la huella registrada es la del archivo final. Las capturas 015 a 020 muestran la respuesta del servidor o el CSV como texto; no se abrieron en hoja de cálculo.

### 6.1 Capturas de la diferencia

**B-04-CAP-V — LAB-B vulnerable.** La estación `=1+1` se exportó sin neutralizar.

![EV-056: CSV vulnerable con =1+1 sin neutralizar](evidencias/EV-056_LAB-B_vulnerable_CSV.png)

**B-04-CAP-C — LAB-B corregido.** La misma estación se exportó como `'=1+1`.

![EV-057: CSV corregido con =1+1 neutralizado](evidencias/EV-057_LAB-B_corregido_CSV.png)

**A-04-CAP-V — LAB-A vulnerable.** La entrada `q='` provocó un error 500 que expone SQLSTATE y un fragmento de la consulta.

![EV-058: error SQLSTATE expuesto en LAB-A vulnerable](evidencias/EV-058_LAB-A_vulnerable_error.png)

**A-04-CAP-C — LAB-A corregido.** La misma entrada devuelve una lista vacía, sin mensaje interno.

![EV-059: la misma entrada no genera error en LAB-A corregido](evidencias/EV-059_LAB-A_corregido_error.png)

**B-04e-CAP-V — LAB-B vulnerable.** La placa duplicada expone la restricción de la base.

![EV-060: error UNIQUE expuesto en LAB-B vulnerable](evidencias/EV-060_LAB-B_vulnerable_error.png)

**B-04e-CAP-C — LAB-B corregido.** La misma placa devuelve un mensaje genérico.

![EV-061: mensaje genérico en LAB-B corregido](evidencias/EV-061_LAB-B_corregido_error.png)

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-B / vulnerable — CSV | C-07; v5.0.0-1.2.10; ISO/IEC 27002 8.28; PW.5.1 | **Deficiencia comprobada** | **Condición:** `csvCell` (`server.mjs:16`) solo antepone la comilla simple cuando el modo no es vulnerable; en modo vulnerable deja el valor entre comillas dobles, sin más.<br>**Prueba:** el CSV contiene `"=1+1 COD04"` en las 3 filas (EV-044). Las comillas dobles de RFC 4180 delimitan el campo, pero no impiden que una hoja de cálculo interprete el `=` inicial.<br>**Efecto:** un titular puede poner en su nombre una fórmula que se evalúa en el equipo de quien abra el reporte | Se probó con `=`. Los prefijos `+`, `-`, `@` y tabulación no se probaron uno por uno; el código vulnerable no trata ninguno. El CSV solo incluye los pasos del propio titular, así que el riesgo depende de quién reciba ese archivo |
| LAB-B / corregido — CSV | Igual | **Conforme en la muestra** | La celda se exportó como `"'=1+1 COD04"` (EV-046). La expresión regular de `server.mjs:16` cubre `= + @ -`, tabulación y retorno de carro | El carácter nulo `\0`, que ASVS también menciona, no está en la expresión regular. Es una diferencia menor y no se probó |
| LAB-A / vulnerable — errores | C-10; v5.0.0-16.5.1; 8.28 | **Deficiencia comprobada** | **Condición:** `router.php:26` devuelve `$e->getMessage()` al usuario.<br>**Prueba:** el correo duplicado expuso el código SQLSTATE, el motor (restricción 19), la tabla y la columna `users.email` (EV-047).<br>**Además:** `app.php:128` no comprueba antes si el correo ya existe, por lo que un caso previsible termina en error 500 | Un error imprevisto. Los errores previstos (JSON y pedido inexistente) devolvieron mensajes funcionales |
| LAB-A / corregido — errores | Igual | **Conforme en la muestra** respecto de 16.5.1 | Mensaje genérico «No se pudo completar la operación.» (EV-048) | Observación: el correo duplicado sigue respondiendo 500 en lugar de un error funcional (409 o 400). No expone información, pero indica que falta validar el duplicado (v5.0.0-2.2.1). Se anota para el manual; no es deficiencia de exposición |
| LAB-B / vulnerable — errores | Igual | **Deficiencia comprobada** | `server.mjs:118` devuelve `e.message` cuando el error no es controlado. La placa duplicada expuso «UNIQUE constraint failed: vehicles.plate» (EV-049) | Un error imprevisto |
| LAB-B / corregido — errores | Igual | **Conforme en la muestra** respecto de 16.5.1 | Mensaje genérico (EV-050) | Igual observación: la placa duplicada responde 500 en lugar de un error funcional |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **modo vulnerable**:
  - la exportación CSV de VíaPass no neutraliza los valores que empiezan como fórmula;
  - ambos sistemas devuelven al usuario el mensaje interno de la base de datos cuando ocurre un error no controlado, con nombres de tablas y columnas.
- En **modo corregido**, el CSV lleva la comilla simple de neutralización y los errores imprevistos devuelven un mensaje genérico.
- En los dos modos, los duplicados de correo y placa terminan en error 500. Es una validación faltante, sin exposición en el modo corregido.
- Las capturas EV-056 a EV-061 muestran el CSV y los mensajes de error tal como los devuelve el servidor. Confirman la conclusión; no se abrió el CSV en una hoja de cálculo ni se amplió la búsqueda a otras rutas.
- El resultado describe los laboratorios en el commit indicado, no sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se proponen dos hallazgos, pendientes del correlativo H que asigna Omar Quispe Vargas:
  - **inyección de fórmulas en el CSV** de LAB-B (vulnerable), riesgo R09;
  - **exposición de mensajes internos de error** en LAB-A y LAB-B (vulnerable), riesgo R08, con causa común.
- Las respuestas de error se entregan a Alex (LC-5/3) para consolidarlas con la revisión de depuración, sin duplicar el hallazgo.
- Para el manual: regla R-18 (mensajes de error genéricos y detalle solo en el registro interno). Se propone añadir a R-13 la validación de duplicados antes de escribir y una regla para exportaciones CSV.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Amílcar Quispe Santos | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| José Luis Quispe Vargas | 07/12/2026 | Exportación CSV, pruebas de error en ambos sistemas y modos, inspección de código y redacción | | LC-COD-04, EV-042 a EV-052 |
| José Luis Quispe Vargas | 07/12/2026 | Ampliación: captura visual del CSV y de los mensajes de error en ambos sistemas y modos, y actualización del papel | | LC-COD-04, EV-053 a EV-061 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
