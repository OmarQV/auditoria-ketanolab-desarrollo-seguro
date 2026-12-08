# PAPEL DE TRABAJO N° 03 — PRECIOS Y TARIFAS

**Auditoría de Código y Aplicación – Ketanolab S.R.L.**
**Fecha:** 07/12/2026 (15:36–15:38 UTC−4; capturas 17:57–17:58 UTC−4)
**Software:** LAB-A Chiqui Market (PHP/PDO_SQLite) y LAB-B VíaPass (Node.js/node:sqlite) · Commit 93a673361d3a254faffdac4c8fd3999271635414
**Equipo auditor:**
- Auditor de Código y Aplicación: José Luis Quispe Vargas
- Revisor asignado: Amílcar Quispe Santos

## 1. Objetivo del día

Comprobar si el importe persistido en un pedido de compra (`POST /api/checkout` en LAB-A) o en un paso de peaje (`POST /api/crossings` en LAB-B) procede del valor autorizado almacenado en las tablas maestras de la base de datos, o si puede ser alterado por quien envía la petición HTTP, garantizando la trazabilidad de las evidencias obtenidas.

**Muestra y criterios:** En LAB-A (comprador `mateo@example.test`): producto 4 «Miel de altura» (precio autorizado 4200, stock inicial 20), compra legítima y compra alterada con `price_cents: 1` (CM-04). En LAB-B (`operador@example.test`): vehículo 201 categoría Liviano (tarifa autorizada 800, saldo inicial de Mateo 10800), paso legítimo y paso alterado añadiendo `price_cents: 1` (VP-03). Criterios: PL-6 C-05; Manual KL-MDS-01 regla R-10 y guía 8.5; regla funcional «Precio y tarifa del servidor» (LP-7); OWASP ASVS 5.0.0 v5.0.0-2.2.2, v5.0.0-2.2.3, v5.0.0-2.3.2 y v5.0.0-8.2.3; ISO/IEC 27002:2022 control 8.28; NIST SP 800-218 PW.5.1.

## 2. Actividades realizadas

| N° | Hora | Actividad | Responsable | Técnica aplicada | Evidencia obtenida | Observaciones / Resultados |
|---|---|---|---|---|---|---|
| 1 | 15:36 | Comprobar disponibilidad de los cuatro servidores locales (`/api/health`) | José Luis Quispe Vargas | Consulta HTTP | EV-001 | Todos responden `ok` sobre el baseline 93a6733 |
| 2 | 15:37 | Revisar campos enviados por cada interfaz (`app.js:28` y formulario de paso en LAB-B) | José Luis Quispe Vargas | Inspección de código fuente | EV-036 | LAB-A envía `price_cents` en checkout; en LAB-B no está en el formulario y se añade en la petición |
| 3 | 15:38 | Ejecutar compra legítima y alterada (`price_cents: 1`) en LAB-A modos V y C | José Luis Quispe Vargas | Script EV-031 (`fetch` + lectura SQLite) | EV-032, EV-033 | Legítima: pedido 1004 por 4200 en V y C (V). Alterada en **V: pedido 1005 con total 1** y baja de stock (D); en C: total 4200 (V) |
| 4 | 15:38 | Ejecutar paso legítimo y alterado (`price_cents: 1`) en LAB-B modos V y C | José Luis Quispe Vargas | Script EV-031 y resumen EV-037 | EV-034, EV-035, EV-037 | Legítima: cargo 800 en V y C (V). Alterada en **V: cargo 1**, ledger −1, saldo 10000→9999 (D); en C: cargo 800, saldo 10000→9200 (V) |
| 5 | 15:38 | Extraer líneas de cálculo de importe en `app.php:97–107` y `server.mjs:90–93` | José Luis Quispe Vargas | `sed` y `nl` | EV-036 | En V: `$i['price_cents'] ?? $p['price_cents']` y `b.price_cents ?? tariff.price_cents`; en C se toma la tabla oficial |
| 6 | 17:57–17:58 | Repetir operación alterada en Chromium y capturar pedido 1008 y movimiento `AUD-CODCAP-*-001` | José Luis Quispe Vargas | Navegador Chromium | EV-038 a EV-041 | Capturas de total 1 vs 4200 (LAB-A) y cargo 1 vs 800 (LAB-B) |

**Observaciones y marcas cruzadas hacia planillas:**

| Observación verificada en el papel | Marca roja [M2 / M8] |
|---|---|
| **a) Precio del pedido fijado por el cliente (LAB-A vulnerable):** `app.php:100` toma `price_cents` de la petición; el pedido 1005 (y 1008 en captura) de un producto de 4200 se registró con total 1 y descontó existencias (EV-032, EV-038).<br>**b) Tarifa del paso fijada por el cliente (LAB-B vulnerable):** `server.mjs:92` toma `b.price_cents` de la petición; el paso de tarifa 800 cobró 1 y registró −1 en el ledger (EV-034, EV-040). Riesgo R04; incumple PL-6 C-05, R-10, ASVS v5.0.0-2.2.2 y v5.0.0-8.2.3. | [M2 → LC-COD-06/3] (H-COD-03 consolidado por causa común) |

## 3. Conclusiones del Día

Durante la jornada del 07/12/2026, se verificó que en **ambos laboratorios en modo vulnerable** el importe final de la operación es controlado por el cliente mediante el campo `price_cents` de la petición, permitiendo comprar productos de 4200 centavos o registrar pasos de 800 centavos por 1 centavo, con afectación directa al total persistido, inventario y saldo. En **modo corregido**, tanto LAB-A como LAB-B ignoran el valor enviado por el cliente y calculan los importes exclusivamente con los precios y tarifas oficiales de base de datos.

Se identificó la necesidad de establecer en el Manual de Desarrollo Seguro una regla obligatoria general para calcular todos los importes y tarifas en el servidor, consolidando ambos hallazgos por causa común en la planilla **LC-COD-06/3** (H-COD-03). Las correcciones serán contrastadas en **LC-COD-05** (RT-COD-03 y RT-COD-04), entregando a Jhamil (LC-4/2) los pedidos 1004–1005 y eventos `AUD-COD03-*` para conciliación detallada de saldos y existencias.

## 4. Firma de responsables

| Cargo | Nombre | Firma | Fecha |
|---|---|---|---|
| Auditor de Código y Aplicación | José Luis Quispe Vargas | [firma: J.L.Q.V.] | 07/12/2026 |
| Revisor asignado | Amílcar Quispe Santos | Pendiente de revisión | — |
