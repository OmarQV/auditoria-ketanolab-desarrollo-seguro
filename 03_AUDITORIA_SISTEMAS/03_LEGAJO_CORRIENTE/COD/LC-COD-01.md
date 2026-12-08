# PAPEL DE TRABAJO N° 01 — ENTRADAS Y PERSISTENCIA

**Auditoría de Código y Aplicación – Ketanolab S.R.L.**
**Fecha:** 07/12/2026 (14:15–14:18 UTC−4; re-ejecución 15:29 UTC−4; capturas 17:56 UTC−4)
**Software:** LAB-A Chiqui Market (PHP CLI 8.4.12 / PDO_SQLite) y LAB-B VíaPass (Node.js v24.12.0 / node:sqlite) · Commit 93a673361d3a254faffdac4c8fd3999271635414
**Equipo auditor:**
- Auditor de Código y Aplicación: José Luis Quispe Vargas
- Revisor asignado: Amílcar Quispe Santos

## 1. Objetivo del día

Establecer las condiciones iniciales de la revisión de código, confirmar el baseline, las cuentas sintéticas y accesos requeridos, y verificar si las entradas del usuario en LAB-A y LAB-B llegan a SQLite mediante consultas parametrizadas y validación previa antes de persistir, garantizando la trazabilidad de las evidencias obtenidas.

**Muestra y criterios:** Se evaluaron seis entradas en modos vulnerable (V, puertos 8081/8082) y corregido (C, puertos 8181/8182): búsqueda `q` de `/api/products`, perfil `PATCH /api/profile` y cantidad en `/api/checkout` (LAB-A); alta `POST /api/vehicles`, recarga `POST /api/topups` y login `POST /api/login` (LAB-B). Criterios: PL-6 C-01 y C-05; Manual KL-MDS-01 reglas R-13 y R-14; OWASP ASVS 5.0.0 requisitos v5.0.0-1.2.4, v5.0.0-2.2.1 y v5.0.0-2.2.2; ISO/IEC 27002:2022 control 8.28; NIST SP 800-218 práctica PW.5.1; ISO 19011:2018 cláusulas 6.4.7 y 6.4.8.

## 2. Actividades realizadas

| N° | Hora | Actividad | Responsable | Técnica aplicada | Evidencia obtenida | Observaciones / Resultados |
|---|---|---|---|---|---|---|
| 1 | 14:15 | Verificar commit `93a6733`, árbol limpio, Node v24.12.0, PHP 8.4.12 (`PHP_BIN`) y ejecutar `npm run baseline` | José Luis Quispe Vargas | Git (`rev-parse`, `status`) y baseline | EV-001 | Árbol limpio; bases recién creadas desde el seed (LAB-A: 12 productos, 2 pedidos; LAB-B: 3 vehículos, saldo 9800) |
| 2 | 14:16 | Iniciar servidores locales (`npm run lab` y `npm run secure`) y comprobar `/api/health` | José Luis Quispe Vargas | Prueba de arranque y consulta HTTP | Consola del autor | `/api/health` respondió `ok` en 8081, 8181, 8082 y 8182 |
| 3 | 14:17 | Inspeccionar consultas SQL, validaciones y esquema en `app.php` y `server.mjs` | José Luis Quispe Vargas | Revisión estática (`grep -n`) | EV-015 | `app.php:80` concatena `$term` en búsqueda de catálogo (`app.php:70` en login queda para LC-1/1); demás rutas usan `prepare` |
| 4 | 14:17 | Probar búsqueda `q=Miel` y contraste `q=zz%' OR 1=1 --` en LAB-A (A-01-V y A-01-C) | José Luis Quispe Vargas | Script EV-002 (`fetch` + lectura SQLite) | EV-003, EV-004 | Legítima: 1 fila en V y C. Contraste en **V: HTTP 200 con 12 de 12 productos (D)**; en C: 0 filas (V) |
| 5 | 14:17 | Probar perfil `PATCH /api/profile` y checkout `/api/checkout` en LAB-A (A-02 y A-03, V y C) y restituir nombre | José Luis Quispe Vargas | Script EV-002 | EV-005 a EV-008 | Correo inválido rechazado (400); cantidad `0`/`"uno"` rechazada (409); válida persiste pedido 1003 y stock 32→31 (V) |
| 6 | 14:17–14:18 | Probar alta `POST /api/vehicles`, recarga `POST /api/topups` y login en LAB-B (B-01 a B-03, V y C) | José Luis Quispe Vargas | Script EV-002 y resumen EV-016 | EV-009 a EV-014, EV-016 | Placa válida normalizada (`LAB-C01V`/`C`); inyección SQL y montos inválidos rechazados (400); recarga 1000 suma saldo 9800→10800; login `' OR 1=1 --` da 401 (V) |
| 7 | 15:29 | Re-ejecutar A-01 en V y C con `Miel`, `zz%' OR 1=1 --` y `Miel%' AND 1=0 --` | José Luis Quispe Vargas | Script EV-017 | EV-017, EV-018 | Se confirma: `OR 1=1` devuelve 12 filas en V y 0 en C; `AND 1=0` devuelve 0 en ambos |
| 8 | 17:56 | Capturar respuesta JSON de `GET /api/products?q=zz%' OR 1=1 --` en Chromium (8081 y 8181) | José Luis Quispe Vargas | Navegador Chromium | EV-019, EV-020 | Captura visual de 12 productos en V frente a `items: []` en C |

**Observaciones y marcas cruzadas hacia planillas:**

| Observación verificada en el papel | Marca roja [M2 / M8] |
|---|---|
| **a) Consulta SQL concatenada en búsqueda de catálogo (LAB-A vulnerable):** `app.php:80` arma `"SELECT * FROM products WHERE name LIKE '%$term%' ORDER BY id"`. Con `zz%' OR 1=1 --` devolvió los 12 productos sin sesión (EV-003, EV-018, EV-019). Riesgo R01; incumple PL-6 C-01, R-14, ASVS v5.0.0-1.2.4 e ISO/IEC 27002 8.28. | [M2 → LC-COD-06/1] (H-COD-01) |

## 3. Conclusiones del Día

Durante la jornada del 07/12/2026, se verificó que en **LAB-A modo vulnerable** existe una consulta SQL construida por concatenación con texto del usuario en la búsqueda del catálogo (`app.php:80`), permitiendo alterar la estructura de la consulta y exponer los 12 productos sin autenticación, lo que incumple PL-6 C-01 y OWASP ASVS v5.0.0-1.2.4. En contraste, las rutas de perfil y checkout de LAB-A, **LAB-A modo corregido** (que usa `query()` con `?`) y todas las entradas examinadas en **LAB-B** (modos vulnerable y corregido, con `db.prepare`) parametrizan sus consultas y rechazan entradas inválidas antes de escribir en la base.

Se identificó la necesidad de sustituir toda concatenación SQL en LAB-A por sentencias preparadas (`PDO::prepare`), trasladando el hallazgo a la planilla **LC-COD-06/1** (H-COD-01). La diferencia observada entre el modo vulnerable y el corregido será contrastada en **LC-COD-05** (RT-COD-01) para respaldar la regla R-14 del Manual de Desarrollo Seguro, dejando constancia de que la consulta concatenada de login (`app.php:70`) se evalúa en LC-1/1 y que los resultados describen únicamente el laboratorio en el commit `93a6733`.

## 4. Firma de responsables

| Cargo | Nombre | Firma | Fecha |
|---|---|---|---|
| Auditor de Código y Aplicación | José Luis Quispe Vargas | [firma: J.L.Q.V.] | 07/12/2026 |
| Revisor asignado | Amílcar Quispe Santos | Pendiente de revisión | — |
