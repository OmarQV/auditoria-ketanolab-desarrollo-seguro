# PAPEL DE TRABAJO N° 04 — CSV Y ERRORES

**Auditoría de Código y Aplicación – Ketanolab S.R.L.**
**Fecha:** 07/12/2026 (15:41–15:42 UTC−4; capturas 17:58–18:02 UTC−4)
**Software:** LAB-A Chiqui Market (PHP/PDO_SQLite) y LAB-B VíaPass (Node.js/node:sqlite) · Commit 93a673361d3a254faffdac4c8fd3999271635414
**Equipo auditor:**
- Auditor de Código y Aplicación: José Luis Quispe Vargas
- Revisor asignado: Amílcar Quispe Santos

## 1. Objetivo del día

Comprobar si la exportación CSV de LAB-B VíaPass (`GET /api/report.csv`, única aplicación con exportación CSV) neutraliza con comilla simple los valores iniciados por `=`, y verificar si los errores inesperados en LAB-A y LAB-B exponen información técnica interna al usuario, garantizando la trazabilidad de las evidencias obtenidas.

**Muestra y criterios:** Para CSV (VP-06): cambio temporal del nombre de `mateo@example.test` a `=1+1 COD04` (y estación `=1+1`), exportación y lectura estrictamente como texto plano sin abrir en hoja de cálculo, restituyendo «Mateo Demo» al finalizar. Para errores en ambos sistemas y modos: JSON malformado, dato duplicado que colisiona con restricción `UNIQUE` (correo de lucia en LAB-A; placa `LAB-101` en LAB-B) e ID inexistente `999999`, más `q='` en captura visual. Criterios: PL-6 C-07 y C-10; Manual KL-MDS-01 reglas R-13 y R-18; OWASP ASVS 5.0.0 v5.0.0-1.2.10, v5.0.0-2.2.1, v5.0.0-16.5.1 y v5.0.0-16.5.3; ISO/IEC 27002:2022 8.28; NIST SP 800-218 PW.5.1.

## 2. Actividades realizadas

| N° | Hora | Actividad | Responsable | Técnica aplicada | Evidencia obtenida | Observaciones / Resultados |
|---|---|---|---|---|---|---|
| 1 | 15:41 | Comprobar salud de los cuatro servidores locales (`/api/health`) | José Luis Quispe Vargas | Consulta HTTP | EV-001 | Todos responden `ok` |
| 2 | 15:41 | Cambiar nombre a `=1+1 COD04`, exportar `/api/report.csv` en LAB-B V y C, leer como texto y restituir nombre | José Luis Quispe Vargas | Script EV-042 (`fetch`) | EV-043 a EV-046 | En **V: 3 filas con `"=1+1 COD04"` sin neutralizar (D)**; en C: `"'=1+1 COD04"` neutralizado (V) |
| 3 | 15:41 | Provocar 3 errores (JSON inválido, duplicado UNIQUE, ID 999999) en LAB-A y LAB-B V y C | José Luis Quispe Vargas | Script EV-042 y resumen EV-052 | EV-047 a EV-050, EV-052 | Previstos: 400/404 funcionales (V). Duplicados en **V: 500 exponiendo SQLSTATE y `UNIQUE constraint failed` (D)**; en C: 500 genérico (V en exposición) |
| 4 | 15:42 | Extraer código de exportación CSV (`server.mjs:16`) y manejadores de error (`router.php:25–26`, `server.mjs:118`, `app.php:128`) | José Luis Quispe Vargas | `sed` y `nl` | EV-051 | `csvCell` no escapa en V y omite `\0` en C; `router.php` y `server.mjs` devuelven mensaje de excepción en V; falta chequeo previo de duplicados |
| 5 | 17:58–18:02 | Capturar en Chromium el CSV con estación `=1+1` (como texto), `q='` en LAB-A y placa duplicada en LAB-B | José Luis Quispe Vargas | Script EV-053 y Chromium | EV-054 a EV-061 | Capturas de `"=1+1"` vs `"'=1+1"`, `SQLSTATE[HY000]` en LAB-A y `UNIQUE constraint failed` en LAB-B vs respuestas en C |

**Observaciones y marcas cruzadas hacia planillas:**

| Observación verificada en el papel | Marca roja [M2 / M8] |
|---|---|
| **a) Fórmula inyectada en exportación CSV (LAB-B vulnerable):** `server.mjs:16` exporta `"=1+1 COD04"` sin comilla simple en V (EV-044, EV-054, EV-056). Riesgo R09; incumple PL-6 C-07 y ASVS v5.0.0-1.2.10. | [M2 → LC-COD-06/4] (H-COD-04) |
| **b) Exposición de mensajes internos de error (LAB-A y LAB-B vulnerable):** `router.php:26` y `server.mjs:118` exponen `SQLSTATE`, fragmentos SQL, `users.email` y `vehicles.plate` (EV-047, EV-049, EV-058, EV-060). Riesgo R08; incumple PL-6 C-10, R-18 y ASVS v5.0.0-16.5.1. | [M2 → LC-COD-06/5] (H-COD-05) |
| **c) Validación de unicidad ausente ante duplicados (LAB-A y LAB-B V y C):** Correo y placa duplicados devuelven HTTP 500 interno en lugar de error funcional por faltar verificación previa (EV-047 a EV-050). Incumple ASVS v5.0.0-2.2.1 y R-13. | [M2 → LC-COD-06/6] (H-COD-06 Obs.) |

## 3. Conclusiones del Día

Durante la jornada del 07/12/2026, se verificó que en **modo vulnerable** la exportación CSV de LAB-B VíaPass no neutraliza entradas iniciadas por `=`, y ambos laboratorios exponen mensajes técnicos internos de SQLite (nombres de tablas, columnas y consultas) ante excepciones no controladas. En **modo corregido**, el CSV incorpora comilla simple para `=`, `+`, `-`, `@`, tabulación y retorno (quedando únicamente `\0` fuera de la expresión regular) y los errores imprevistos responden un mensaje genérico, aunque los duplicados de correo y placa siguen devolviendo HTTP 500 por ausencia de validación previa de unicidad.

Se identificó la necesidad de registrar los hallazgos en las planillas **LC-COD-06/4** (H-COD-04), **LC-COD-06/5** (H-COD-05) y la observación **LC-COD-06/6** (H-COD-06), remitir las respuestas de error a LC-5/3 para consolidación y proponer en KL-MDS-01 la nueva regla CSV junto con la ampliación de R-13 para unicidad. Las correcciones serán contrastadas en **LC-COD-05** (RT-COD-05 y RT-COD-06).

## 4. Firma de responsables

| Cargo | Nombre | Firma | Fecha |
|---|---|---|---|
| Auditor de Código y Aplicación | José Luis Quispe Vargas | [firma: J.L.Q.V.] | 07/12/2026 |
| Revisor asignado | Amílcar Quispe Santos | Pendiente de revisión | — |
