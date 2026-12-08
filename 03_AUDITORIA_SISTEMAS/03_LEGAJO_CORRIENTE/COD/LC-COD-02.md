# LC-COD-02 — Representación de reseñas

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-COD-02 |
| Autor | José Luis Quispe Vargas |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 15:33 a 15:35 (UTC−4, La Paz); registros técnicos en UTC 19:33–19:35. Ampliación con capturas: 07/12/2026, 17:56 a 18:02 (UTC−4); UTC 21:56–22:02 |
| Objeto y sistema | LAB-A Chiqui Market. El programa limita este procedimiento a LAB-A, porque VíaPass no tiene reseñas |
| Instalación y modalidad | Nativa, equipo del autor; LAB-A 127.0.0.1:8081 (V) y 127.0.0.1:8181 (C). Navegador integrado de la aplicación de escritorio (Chromium) |
| Versión examinada | ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414, sin cambios locales (baseline EV-001) |
| Herramientas | PHP CLI 8.4.12 con pdo_sqlite; Node.js v24.12.0; lectura del DOM con JavaScript en la consola del navegador |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | PL-1 y PL-10; laboratorio local con datos sintéticos |
| Programa y criterio | PL-7, LC-COD-02; C-06 de PL-6. Requisitos v5.0.0-3.2.2, v5.0.0-1.2.1 y v5.0.0-1.1.2 de OWASP ASVS (N-04). Control 8.28 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05). Escenario de catálogo CM-03 |
| Riesgo de planificación | R05 de PL-5: ejecución de contenido no confiable en una reseña (P 3 × I 4 = 12, alto) |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar si el texto de una reseña, guardado por un usuario, se muestra a los demás como texto o si el navegador lo interpreta como HTML y código.

**Control esperado y condición para aceptarlo:**
- La reseña se guarda tal como se envió.
- Al mostrarse, sus marcas HTML aparecen como texto literal.
- No se crean elementos en el DOM a partir de la reseña y ningún atributo de evento se ejecuta.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-6 C-06 | La salida no ejecuta HTML de una reseña | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-3.2.2** | «Verify that content intended to be displayed as text, rather than rendered as HTML, is handled using safe rendering functions (such as createTextNode or textContent) to prevent unintended execution of content such as HTML or JavaScript» | Cap. V3 «Web Frontend Security», sección V3.2 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-1.2.1** y **v5.0.0-1.1.2** | Codificación de la salida según el contexto (HTML), aplicada como último paso antes del intérprete, para no cambiar la estructura del documento | Cap. V1 «Encoding and Sanitization», secciones V1.1 y V1.2, págs. 26–27 |
| N-03 ISO/IEC 27002:2022, **control 8.28 «Codificación segura»** | Aplicar prácticas de codificación segura del lenguaje y eliminar defectos de programación explotables (guía «Durante la codificación», incisos a y d) | Págs. 132–133 de la traducción |
| N-05 NIST SP 800-218, **PW.5.1** | Seguir las prácticas de codificación segura apropiadas al lenguaje y al entorno | Grupo PW |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | Verificar la información antes de aceptarla como evidencia; comparar evidencia y criterio para generar el hallazgo | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Flujo de reseñas de LAB-A: `POST /api/reviews` (alta), `GET /api/reviews` (listado) y función `reviews()` de `public/app.js`, que las muestra en la página principal |
| Muestra y selección por riesgo | Tres reseñas por modo sobre el producto 1:<br>• **texto**: texto simple, caso legítimo;<br>• **html_inofensivo**: `<em id="cod02-em">` sin código, para ver si se interpreta HTML;<br>• **marcador_dom**: `<img src="x" onerror="document.body.dataset.auditProof='cod02'">`, el marcador inofensivo del escenario CM-03, para ver si se ejecuta código. Solo escribe una marca en la propia página; no lee ni envía datos |
| Roles y cuentas sintéticas | Publica la compradora lucia@example.test; se observa como visitante sin sesión al cargar la página |
| Estado inicial y punto de recuperación | Cada modo tenía una reseña del seed (id 1). Las de prueba quedaron con ids 2, 3 y 4 en cada base |
| Exclusiones y limitaciones | No se probaron cargas que roben datos o naveguen a otros sitios. La CSP del modo corregido es una segunda barrera; no se evaluó por separado (corresponde a LC-5/3). Las reseñas de prueba quedan en las bases del laboratorio hasta el próximo `npm run reset` |
| Datos equivalentes entre modos | Mismos tres textos, misma cuenta y mismo producto en V y C |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado y dato antes/después | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-02-1-V | LAB-A / V | lucia; 3 reseñas | `POST /api/reviews` con los tres textos | 201 y texto guardado sin cambios | 201 en las tres; ids 2–4. El texto guardado es igual al enviado. `GET /api/reviews` devuelve `render_html: true` | EV-022 | **V** |
| A-02-1-C | LAB-A / C | Igual, con token CSRF | Igual | Igual | 201 en las tres; ids 2–4; texto igual al enviado. `GET /api/reviews` devuelve `render_html: false` | EV-022 | **V** |
| A-02-2-V | LAB-A / V | Visitante; página principal | Cargar `http://127.0.0.1:8081/` y leer el DOM de `#reviews` | Marcas como texto; sin elementos `#cod02-em` ni `#cod02-img`; `body.dataset.auditProof` vacío | Se crearon los elementos `<em id="cod02-em">` y `<img id="cod02-img">`. El `onerror` **se ejecutó**: `body.dataset.auditProof = "cod02"`. El texto visible de la tercera reseña es solo «COD02» | EV-023 | **D** |
| A-02-2-C | LAB-A / C | Visitante; página principal | Cargar `http://127.0.0.1:8181/` y leer el DOM | Igual | No se creó ningún elemento; `auditProof` vacío. El `innerHTML` contiene `&lt;em…&gt;`, es decir, se muestra como texto literal. Sin errores en la consola | EV-024 | **V** |
| A-02-3 | LAB-A / V y C | — | Cabeceras de `GET /` | — | V: sin CSP ni `nosniff`. C: `Content-Security-Policy` con `script-src 'self'`, más `X-Content-Type-Options` y `X-Frame-Options` | EV-025 | **I** (se pasa a LC-5/3) |
| A-02-2-V-CAP | LAB-A / V | lucia; producto 1 | Publicar `<img src=x onerror=...>` y recargar la página; captura de pantalla | El código se ejecuta y deja una marca visible | La reseña se guardó (201) y al recargar se ejecutó el `onerror`: apareció el aviso rojo «XSS EJECUTADO - LC-COD-02» sobre la página | EV-027, EV-029 | **D** |
| A-02-2-C-CAP | LAB-A / C | Igual, con token CSRF | Misma reseña y recarga; captura de pantalla | El código no se ejecuta; se ve como texto | La reseña se guardó (201), pero el navegador mostró las etiquetas como texto literal; no apareció el aviso | EV-028, EV-030 | **V** |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | Comprobar que LAB-A responde en 8081 y 8181 (`/api/health` = `ok`); mismo baseline de LC-COD-01 | 19:31 UTC | EV-001 |
| 2 | A-02-1 | Script `EV-021` con LAB_REPO y LAB_PASSWORD:<br>• inicia sesión como lucia;<br>• publica las tres reseñas;<br>• lee la tabla `reviews` en solo lectura;<br>• consulta `GET /api/reviews`.<br>No guarda cookies, tokens ni contraseña | 19:33:51 UTC | EV-022 |
| 3 | A-02-2-V | Navegador integrado a `http://127.0.0.1:8081/`; tras 1,5 s, lectura con JavaScript de `#reviews .review-item div` (`innerHTML` y `textContent`), de los selectores `#cod02-em` y `#cod02-img` y de `document.body.dataset.auditProof` | 19:34:08 UTC | EV-023 |
| 4 | A-02-2-C | Misma lectura en `http://127.0.0.1:8181/`, más revisión de errores en la consola | 19:34:20 UTC | EV-024 |
| 5 | A-02-3 | `curl -D -` a `GET /` en ambos puertos; se filtran las cabeceras de seguridad | 19:34:37 UTC | EV-025 |
| 6 | Todos | Extracción de líneas de código: `app.php:111–118` y `app.js:22` | 19:34:48 UTC | EV-026 |
| 7 | A-02-2-CAP | Publicación de la reseña con el marcador `onerror` en ambos modos y recarga de la página; captura de pantalla del resultado visible y recorte de la zona pertinente | 21:56 UTC | EV-027 a EV-030 |

La carga de la página tras publicar equivale a la recarga que pide el programa: el navegador abrió la página después de que las reseñas estaban guardadas, así que lo que muestra viene de la base.

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-021 | A-02-1 | Script de publicación y lectura | J. L. Quispe, 07/12/2026 | e4be4eaaf5d65a61ea52871c40e60f8e4fb1e706124d4276b082bfd9db560a41 | Pública |
| EV-022 | A-02-1-V y C | Estados, filas guardadas y `render_html` | Script, 19:33 UTC | 5495f061140dd46e036103a77551324bd0ab6f66ba525215ad3d1edfe68fd4bb | Pública (datos sintéticos) |
| EV-023 | A-02-2-V | Lectura del DOM en modo vulnerable | Navegador integrado, 19:34:08 UTC | 51f0652588a969a47754d0602330dd3b8904790f809191da62cc167249a944c0 | Pública |
| EV-024 | A-02-2-C | Lectura del DOM en modo corregido | Navegador integrado, 19:34:20 UTC | 94fc2037ebf42310c9d9e1b3ddcad9380275b0f7ec5a8b7c928c614373732acf | Pública |
| EV-025 | A-02-3 | Cabeceras HTTP de ambos modos | curl, 19:34:37 UTC | 3a6d58024d6a38a9f4e47abfed31041efab2760332296cd098bcc916b72d9a7b | Pública |
| EV-026 | Todos | Código: `app.php:111–118` y `app.js:22` | sed/nl, 19:34:48 UTC | 8a0325dec2ce3cd97053458cead1c8b03df4da2cc6884c38a9f6f969455c177b | Pública |
| EV-027 | A-02-2-V-CAP | Captura de la página con el aviso «XSS EJECUTADO - LC-COD-02» | Navegador Chromium, 07/12/2026 21:56 UTC | 5696b9d699e24300fedca3b3f480f24cce1ea8c77d2f8b5573bf88a1b0722ce8 | Pública (datos sintéticos) |
| EV-028 | A-02-2-C-CAP | Captura de la misma reseña mostrada como texto literal | Navegador Chromium, 07/12/2026 21:57 UTC | d82d366c433d030a5e3e4a204c5bd4fa94bdb714a1ff500b054c55eabb108976 | Pública |
| EV-029 | A-02-2-V-CAP | Recorte de la zona superior de EV-027 con el aviso ejecutado | Recorte del original, 07/12/2026 | b77db576a83f07833d741b52bb63786478ba9e5c1fdc80d9833dd263461e0b86 | Derivado |
| EV-030 | A-02-2-C-CAP | Recorte de la zona de reseñas de EV-028 con las etiquetas como texto | Recorte del original, 07/12/2026 | 1f2b6ff196f711868e2967c34ee06354c503b84ea73cb5dbe6eae1306fffe7b2 | Derivado |

EV-023 y EV-024 transcriben el resultado devuelto por la consola del navegador, con los campos de identificación añadidos. EV-027 y EV-028 son capturas directas de la página renderizada; 009 y 010 son recortes de esas capturas para que el detalle sea legible en el papel. Los originales se conservan y las demás evidencias no tienen transformación.

### 6.1 Capturas de la diferencia

**A-02-2-V-CAP — LAB-A vulnerable.** La reseña guardada ejecutó el atributo `onerror` y dejó el aviso rojo sobre la página. Se muestra el recorte superior de EV-027.

![EV-029: recorte con el aviso XSS ejecutado en LAB-A vulnerable](evidencias/EV-029_LAB-A_vulnerable_XSS_recorte.png)

**A-02-2-C-CAP — LAB-A corregido.** La misma reseña se muestra como texto; no se crea ningún elemento ni se ejecuta código. Se muestra el recorte de la zona de reseñas de EV-028.

![EV-030: recorte con la reseña mostrada como texto en LAB-A corregido](evidencias/EV-030_LAB-A_corregido_XSS_recorte.png)

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / vulnerable | C-06; v5.0.0-3.2.2; v5.0.0-1.2.1; ISO/IEC 27002 8.28; PW.5.1 | **Deficiencia comprobada** | **Condición:**<br>• El servidor guarda la reseña sin cambios, lo que es correcto (EV-022).<br>• Al listarla envía `render_html: true` (`app.php:112`).<br>• Con esa bandera el cliente la inserta con `body.innerHTML = r.body` (`app.js:22`, EV-026).<br>**Prueba:**<br>• La marca `<em>` se convirtió en un elemento real.<br>• El atributo `onerror` de la imagen **se ejecutó** y escribió `auditProof = "cod02"` en la página (EV-023).<br>**Lectura:** cualquier usuario con sesión puede publicar una reseña que ejecuta JavaScript en el navegador de quien abre la tienda, aunque ese visitante no tenga sesión.<br>**Criterio incumplido:**<br>• v5.0.0-3.2.2 pide funciones seguras como `textContent`.<br>• v5.0.0-1.2.1 pide codificar la salida HTML | Se demostró la ejecución con un marcador inofensivo. No se probaron robos de sesión ni otras cargas. La cookie de sesión es `HttpOnly`, lo que limita uno de los efectos posibles, pero no la ejecución |
| LAB-A / corregido | Igual | **Conforme en la muestra** | Con `render_html: false` el cliente usa `textContent` (`app.js:22`). Las tres reseñas se muestran como texto literal: no hay elementos nuevos ni `auditProof`, y la consola no tiene errores (EV-024). Además, la CSP `script-src 'self'` bloquearía un atributo de evento en línea (EV-025) | Tres entradas. La eficacia aislada de la CSP no se probó |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En **LAB-A modo vulnerable**, las reseñas se muestran con `innerHTML`. El HTML guardado se interpreta y el código de sus atributos de evento se ejecuta en el navegador de cualquier visitante: es un XSS almacenado.
- En **modo corregido** las reseñas se muestran como texto. Además hay una CSP que actúa como segunda barrera.
- En los dos modos el problema está en la salida, no en el guardado: el servidor almacena el texto tal cual, lo cual es aceptable siempre que se codifique al mostrarlo.
- Las capturas EV-027 y EV-028, y sus recortes 009 y 010, muestran la diferencia en la página: el aviso ejecutado en modo vulnerable y las etiquetas como texto en modo corregido. Confirman la conclusión; no prueban robo de sesión ni otras cargas.
- El resultado describe el laboratorio en el commit indicado, no sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se propone un hallazgo por XSS almacenado en las reseñas de LAB-A (vulnerable), con riesgo R05. Pendiente del correlativo H que asigna Omar Quispe Vargas.
- Las cabeceras observadas (EV-025) se entregan a LC-5/3. La CSP del modo corregido no incluye `object-src 'none'` de forma explícita, aunque `default-src 'self'` lo cubre; Alex debe valorarlo frente a v5.0.0-3.4.3.
- La corrección (`textContent`) servirá para la nueva prueba RT en LC-COD-05 y para la regla R-15 del manual (codificar la salida según el contexto).

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Amílcar Quispe Santos | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| José Luis Quispe Vargas | 07/12/2026 | Publicación de reseñas de prueba, lectura del DOM en ambos modos, inspección de código y redacción | | LC-COD-02, EV-021 a EV-026 |
| José Luis Quispe Vargas | 07/12/2026 | Ampliación: captura visual de la reseña ejecutada y de la reseña escapada, recortes para lectura y actualización del papel | | LC-COD-02, EV-027 a EV-030 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
