# PAPEL DE TRABAJO N° 02 — REPRESENTACIÓN DE RESEÑAS

**Auditoría de Código y Aplicación – Ketanolab S.R.L.**
**Fecha:** 07/12/2026 (15:31–15:35 UTC−4; capturas 17:56–17:57 UTC−4)
**Software:** LAB-A Chiqui Market (PHP 8.4.12 / PDO_SQLite y `public/app.js`) · Commit 93a673361d3a254faffdac4c8fd3999271635414
**Equipo auditor:**
- Auditor de Código y Aplicación: José Luis Quispe Vargas
- Revisor asignado: Amílcar Quispe Santos

## 1. Objetivo del día

Verificar si el texto de una reseña almacenado por un usuario autenticado en LAB-A Chiqui Market se renderiza como texto literal al mostrarse en la página principal, o si el navegador lo interpreta como HTML y ejecuta código de atributos de evento, garantizando la trazabilidad de las evidencias obtenidas (LAB-B VíaPass no aplica por carecer de reseñas).

**Muestra y criterios:** Se publicaron tres reseñas equivalentes sobre el producto 1 como `lucia@example.test` en modo vulnerable (8081) y corregido (8181): texto simple, etiqueta HTML inofensiva `<em id="cod02-em">` y marcador DOM inofensivo `<img src="x" onerror="document.body.dataset.auditProof='cod02'">` (escenario CM-03). Criterios: PL-6 C-06; Manual KL-MDS-01 regla R-15; OWASP ASVS 5.0.0 requisitos v5.0.0-3.2.2, v5.0.0-1.2.1 y v5.0.0-1.1.2; ISO/IEC 27002:2022 control 8.28; NIST SP 800-218 práctica PW.5.1; ISO 19011:2018 cláusulas 6.4.7 y 6.4.8.

## 2. Actividades realizadas

| N° | Hora | Actividad | Responsable | Técnica aplicada | Evidencia obtenida | Observaciones / Resultados |
|---|---|---|---|---|---|---|
| 1 | 15:31 | Comprobar salud de LAB-A en puertos 8081 (V) y 8181 (C) sobre el baseline de LC-COD-01 | José Luis Quispe Vargas | Consulta `/api/health` | EV-001 | Ambos modos responden `ok` |
| 2 | 15:33 | Publicar las tres reseñas en V y C, leer la tabla `reviews` y consultar `GET /api/reviews` | José Luis Quispe Vargas | Script EV-021 (`fetch` + lectura SQLite) | EV-021, EV-022 | 201 en las tres (ids 2–4); texto guardado íntegro; `render_html: true` en V y `false` en C |
| 3 | 15:34 | Abrir `http://127.0.0.1:8081/` como visitante sin sesión y leer el DOM de `#reviews` | José Luis Quispe Vargas | Navegador integrado + consola JS | EV-023 | Se crearon `<em id="cod02-em">` e `<img id="cod02-img">`; `onerror` **se ejecutó** (`auditProof = "cod02"`) (D) |
| 4 | 15:34 | Abrir `http://127.0.0.1:8181/` como visitante, leer el DOM y revisar consola | José Luis Quispe Vargas | Navegador integrado + consola JS | EV-024 | Sin elementos nuevos; `auditProof` vacío; etiquetas escapadas como `&lt;em...&gt;`; sin errores (V) |
| 5 | 15:34 | Inspeccionar cabeceras de seguridad HTTP de `GET /` en ambos puertos | José Luis Quispe Vargas | `curl -D -` | EV-025 | V sin CSP ni `nosniff`; C con `Content-Security-Policy: script-src 'self'`, `X-Content-Type-Options` y `X-Frame-Options` (I, pasa a LC-5/3) |
| 6 | 15:34 | Extraer líneas de código de `app.php:111–118` y `app.js:22` | José Luis Quispe Vargas | `sed` y `nl` | EV-026 | `app.js:22` usa `innerHTML` si `render_html` es verdadero y `textContent` si es falso |
| 7 | 17:56–17:57 | Publicar marcador `onerror`, recargar la página y capturar pantalla completa y recortes en V y C | José Luis Quispe Vargas | Navegador Chromium | EV-027 a EV-030 | En V apareció el aviso rojo «XSS EJECUTADO - LC-COD-02»; en C se mostró como texto literal |

**Observaciones y marcas cruzadas hacia planillas:**

| Observación verificada en el papel | Marca roja [M2 / M8] |
|---|---|
| **a) Ejecución de código almacenado (XSS) en reseñas (LAB-A vulnerable):** El servidor envía `render_html: true` (`app.php:112`) y el cliente inserta con `innerHTML` (`app.js:22`), ejecutando el `onerror` al cargar la página ante cualquier visitante (EV-023, EV-027, EV-029). Riesgo R05; incumple PL-6 C-06, R-15, ASVS v5.0.0-3.2.2 y v5.0.0-1.2.1. | [M2 → LC-COD-06/2] (H-COD-02) |

## 3. Conclusiones del Día

Durante la jornada del 07/12/2026, se verificó que en **LAB-A modo vulnerable** las reseñas almacenadas en base de datos se muestran en el navegador mediante `innerHTML`, permitiendo que el HTML guardado sea interpretado y que el atributo `onerror` ejecute JavaScript en la sesión de cualquier visitante (XSS almacenado), incumpliendo PL-6 C-06, R-15 y OWASP ASVS v5.0.0-3.2.2. En **LAB-A modo corregido**, el uso de `textContent` con `render_html: false` muestra las marcas HTML como texto literal sin crear nodos en el DOM ni ejecutar eventos, respaldado además por cabeceras CSP.

Se identificó la necesidad de eliminar `innerHTML` y el indicador `render_html: true`, trasladando el hallazgo a la planilla **LC-COD-06/2** (H-COD-02) y remitiendo las cabeceras de seguridad (EV-025) a LC-5/3 para su valoración frente a `object-src 'none'`. La corrección será contrastada en **LC-COD-05** (RT-COD-02), dejando constancia de que no se probaron cargas de robo de sesión y que la cookie `HttpOnly` mitiga la lectura directa de la cookie pero no la ejecución en el DOM.

## 4. Firma de responsables

| Cargo | Nombre | Firma | Fecha |
|---|---|---|---|
| Auditor de Código y Aplicación | José Luis Quispe Vargas | [firma: J.L.Q.V.] | 07/12/2026 |
| Revisor asignado | Amílcar Quispe Santos | Pendiente de revisión | — |
