# Propuestas de hallazgo del dominio INF

> Estas son propuestas, no hallazgos emitidos. Cada una sigue la [plantilla de hallazgo](../HALLAZGOS/PLANTILLA_HALLAZGO.md). Omar Quispe Vargas asigna el correlativo H después de revisar. Hasta entonces se identifican como P-INF-0X.

Autor: Alex David Tola Julian · Fecha real: 07/12/2026 · Estado: **Validado (08/12/2026, H-013 a H-015)** · Revisor: Omar Quispe Vargas.

---

## P-INF-01 — Ruta de depuración sin autenticación expone hashes de contraseña, configuración y esquema (CM-06 / VP-07)

| Campo | Registro |
|---|---|
| Autor y revisor real | Autor: Alex David Tola Julian. Revisor: Omar Quispe Vargas |
| Fecha real y estado | 07/12/2026 · Validado como H-013 (revisado el 08/12/2026) |
| Objeto, modo y versión | LAB-A Chiqui Market y LAB-B VíaPass, modo vulnerable, commit 93a673361d3a254faffdac4c8fd3999271635414 |
| Cédulas y casos de origen | LC-INF-03 (A-02-V, B-02-V; contraste A-02-C, B-02-C, X-06) |
| Evidencias | EV-INF-03-001, EV-INF-03-007; original EV-INF-03-ORIG en custodia restringida |

### Condición

Hecho comprobado en el laboratorio local con datos sintéticos. `GET /api/debug` **sin sesión**:
- En Chiqui Market (modo vulnerable) respondió **200** con el nombre de la base, la tabla de usuarios completa (id, nombre, correo, rol y `password_hash` bcrypt `$2y$12$…`) y la configuración (`payment`, `support_token`).
- En VíaPass (modo vulnerable) respondió **200** con la configuración (`provider`, `token`) y el SQL de creación de sus 6 tablas.

En modo corregido ambas rutas devuelven 404 «Ruta no disponible.». Muestra: 1 solicitud por instancia (4). Límite: los valores son sintéticos; no se intentó descifrar los hashes.

### Criterio

- PL-06 C-10 («exposición, cabeceras y ambientes responden al alcance»).
- OWASP ASVS 5.0.0 **v5.0.0-13.4.2** (modos de depuración deshabilitados) y **v5.0.0-13.4.5** (endpoints de diagnóstico no expuestos).
- ISO/IEC 27002:2022 controles **8.9** «Gestión de la configuración» y **8.31** «Separación de los entornos».
- Riesgo R08 de PL-05.

### Causa

En `apps/chiqui-market/src/app.php:134-137` y `apps/viapass/server.mjs:109` la ruta se niega solo si `!vulnerable()`. No hay exigencia de autenticación ni de rol, y la ruta existe en el mismo código que se ejecuta en producción (EV-INF-03-007).

### Efecto y riesgo

| Efecto observado | Consecuencia potencial | Probabilidad 1–5 y fundamento | Impacto 1–5 y fundamento | P × I y nivel |
|---|---|---|---|---|
| Un visitante anónimo obtiene los hashes de contraseña de todas las cuentas, incluida la de administrador, y la estructura de la base | Descifrado fuera de línea de contraseñas débiles y toma de cuentas privilegiadas; reconocimiento que facilita inyecciones (relaciona H-001) | 3: basta una solicitud GET conocida, sin credenciales | 4: credenciales (aunque con hash) de todos los usuarios, incluido el administrador | 12 · **Alto** |

Valoración del objeto examinado en laboratorio, no una estimación de pérdidas de Ketanolab.

### Recomendación y criterio de cierre

1. Eliminar la ruta de depuración del código que se despliega, o habilitarla solo por configuración de ambiente de desarrollo, con autenticación de administrador y sin campos de credenciales.
2. Criterio de cierre: `GET /api/debug` anónimo y con cliente → 404 o 403. Además, revisar el código para verificar que ninguna respuesta incluya `password_hash`.

| Acción PA | Responsable acordado | Plazo acordado | Soporte del acuerdo | Nueva prueba RT |
|---|---|---|---|---|
| PA-013 | José Luis Quispe Vargas (propuesto en LR-06) | 11/12/2026 (propuesto) | Pendiente de acuerdo con la entidad | RT-013 (verificador: Omar Quispe Vargas) |

---

## P-INF-02 — Ausencia de cabeceras de seguridad del navegador en modo vulnerable (CM-08 / VP-08 cabeceras)

| Campo | Registro |
|---|---|
| Autor y revisor real | Autor: Alex David Tola Julian. Revisor: Omar Quispe Vargas |
| Fecha real y estado | 07/12/2026 · Validado como H-014 (revisado el 08/12/2026) |
| Objeto, modo y versión | LAB-A y LAB-B, modo vulnerable, commit 93a6733 |
| Cédulas y casos de origen | LC-INF-03 (A-01-V, B-01-V; contraste A-01-C, B-01-C, X-02) |
| Evidencias | EV-INF-03-001, EV-INF-03-002, EV-INF-03-003, EV-INF-03-007 |

### Condición

En modo vulnerable, `GET /` y `GET /api/session` de ambos sistemas responden **sin** `Content-Security-Policy`, `X-Frame-Options`/`frame-ancestors`, `X-Content-Type-Options` ni `Referrer-Policy` (4 respuestas). En modo corregido las cuatro están presentes y la interfaz funciona con la CSP, sin violaciones en consola. La parte CSRF de VP-08 está en H-005 y no se duplica.

### Criterio

- PL-06 C-10.
- OWASP ASVS 5.0.0 **v5.0.0-3.4.3**, **3.4.4**, **3.4.5** y **3.4.6**.
- ISO/IEC 27002:2022 control **8.9**.

### Causa

`apps/chiqui-market/router.php:8-13` y `apps/viapass/server.mjs:23-27` envían las cabeceras solo dentro de `if(!vulnerable)` (EV-INF-03-007).

### Efecto y riesgo

| Efecto observado | Consecuencia potencial | Probabilidad 1–5 y fundamento | Impacto 1–5 y fundamento | P × I y nivel |
|---|---|---|---|---|
| El navegador no recibe políticas de contenido, de encuadre ni de tipo MIME | Mayor efecto de una inyección de script (relaciona COD) y de *clickjacking*. La ausencia de cabeceras no causa daño por sí sola: agrava otras fallas | 3: ausencia constante en todas las respuestas | 2: control de defensa en profundidad | 6 · **Medio** |

### Recomendación y criterio de cierre

1. Enviar las cabeceras en todas las respuestas, independientemente del modo, desde una capa común (servidor o proxy).
2. Criterio de cierre: repetir EV-INF-03-001 y obtener las cuatro cabeceras en `/` y `/api/*`, con la interfaz funcional.

| Acción PA | Responsable acordado | Plazo acordado | Soporte del acuerdo | Nueva prueba RT |
|---|---|---|---|---|
| PA-014 | José Luis Quispe Vargas (propuesto en LR-06) | 15/12/2026 (propuesto) | Pendiente de acuerdo con la entidad | RT-014 (verificador: Omar Quispe Vargas) |

---

## P-INF-03 — LAB-A revela la versión exacta de PHP en ambos modos

| Campo | Registro |
|---|---|
| Autor y revisor real | Autor: Alex David Tola Julian. Revisor: Omar Quispe Vargas |
| Fecha real y estado | 07/12/2026 · Validado como H-015 (revisado el 08/12/2026) |
| Objeto, modo y versión | LAB-A Chiqui Market, modos vulnerable **y corregido**, commit 93a6733, PHP 8.4.28 |
| Cédulas y casos de origen | LC-INF-03 (X-03; contraste X-04) |
| Evidencias | EV-INF-03-001 (`all_headers`), EV-INF-03-004 |

### Condición

Todas las respuestas de Chiqui Market incluyen `X-Powered-By: PHP/8.4.28`, también en modo corregido. VíaPass no envía cabeceras de versión. La aplicación no retira la cabecera y depende de `expose_php` en php.ini, que es On por defecto incluso en `php.ini-production`. Límite: se observó con el servidor de desarrollo de PHP (`php -S`) y el php.ini del autor; con otro php.ini el resultado podría variar.

### Criterio

OWASP ASVS 5.0.0 **v5.0.0-13.4.6** («no exponer información detallada de versión de componentes»); PL-06 C-10; ISO/IEC 27002:2022 **8.9**.

### Causa

`router.php` no ejecuta `header_remove('X-Powered-By')` y la guía de operación no indica `expose_php = Off`.

### Efecto y riesgo

| Efecto observado | Consecuencia potencial | Probabilidad 1–5 y fundamento | Impacto 1–5 y fundamento | P × I y nivel |
|---|---|---|---|---|
| Cualquier visitante conoce la versión exacta de PHP | Facilita elegir vulnerabilidades conocidas de esa versión | 2: requiere una versión vulnerable además de la divulgación | 2: solo información de reconocimiento | 4 · **Bajo** |

### Recomendación y criterio de cierre

1. Añadir `header_remove('X-Powered-By')` en `router.php` o documentar `expose_php = Off` en `docs/OPERACION.md`.
2. Criterio de cierre: `GET /` en 8181 sin `X-Powered-By`.

| Acción PA | Responsable acordado | Plazo acordado | Soporte del acuerdo | Nueva prueba RT |
|---|---|---|---|---|
| PA-015 | José Luis Quispe Vargas (propuesto en LR-06) | 18/12/2026 (propuesto) | Pendiente de acuerdo con la entidad | RT-015 (verificador: Omar Quispe Vargas) |

---

## Nota de independencia para el coordinador

El autor de estas propuestas es titular del repositorio ketanolab-apps y figura como responsable de PA-001 a PA-007. Si también se le asigna la corrección de estas propuestas, la misma persona auditaría y corregiría el objeto. Se sugiere que el coordinador decida quién es el responsable de las acciones y quién ejecuta las pruebas RT.

## Comentarios recibidos y validación

| Interlocutor o revisor real | Fecha real | Comentario o revisión | Respuesta del auditor y soporte |
|---|---|---|---|
| Omar Quispe Vargas (coordinador y revisor INF) | 08/12/2026 | Validación de P-INF-01 a P-INF-03 como H-013, H-014 y H-015; separación de corrección y reprueba aplicada | Incorporados en LR-03, LR-06 y LR-07 |
