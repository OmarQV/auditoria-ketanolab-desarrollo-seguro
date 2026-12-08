# PAPEL DE TRABAJO N° 05 — CORRECCIONES Y MANUAL

**Auditoría de Código y Aplicación – Ketanolab S.R.L.**
**Fecha:** 07/12/2026 (15:45 UTC−4 / 19:45 UTC)
**Software:** LAB-A Chiqui Market (PHP/PDO_SQLite) y LAB-B VíaPass (Node.js/node:sqlite) · Commit 93a673361d3a254faffdac4c8fd3999271635414 (`LAB_MODE=secure` como rama de comparación)
**Equipo auditor:**
- Auditor de Código y Aplicación: José Luis Quispe Vargas
- Revisor asignado: Amílcar Quispe Santos

## 1. Objetivo del día

Identificar en el código fuente la corrección concreta correspondiente a cada deficiencia comprobada del dominio COD, ejecutar una nueva prueba comparativa con datos equivalentes y operaciones legítimas entre modo vulnerable y corregido, y vincular cada corrección con las reglas del Manual de Desarrollo Seguro KL-MDS-01, garantizando la trazabilidad documental exigida por PL-6 C-12.

**Muestra y criterios:** Se evaluaron las seis diferencias D1–D6 identificadas en LC-COD-01 a LC-COD-04 usando producto 6 (precio 2800) y eventos `RT-COD05-*` para no colisionar con las pruebas previas. Criterios: PL-6 C-12; Manual KL-MDS-01 (R-10, R-13, R-14, R-15, R-18); NIST SP 800-218 prácticas PW.7.2 y PW.8.2; ISO/IEC 27002:2022 controles 8.28, 8.29 y 8.32; ISO 19011:2018 cláusula 6.7. Estado: en ejecución parcial hasta recibir cédulas revisadas de ACC, SUM, DAT, INF y GOB y asignación de códigos definitivos H y RT por Omar Quispe Vargas.

## 2. Actividades realizadas

| N° | Hora | Actividad | Responsable | Técnica aplicada | Evidencia obtenida | Observaciones / Resultados |
|---|---|---|---|---|---|---|
| 1 | 15:45 | Comparar la rama vulnerable y el control corregido (`LAB_MODE=secure`) para D1–D6 | José Luis Quispe Vargas | Extracción comparativa (`sed`) | EV-062 | Localizadas las 6 correcciones exactas en `app.php`, `app.js`, `router.php` y `server.mjs` |
| 2 | 15:45 | Ejecutar 14 comprobaciones comparativas (legítima + contraste en V y C) para D1–D6 | José Luis Quispe Vargas | Script EV-063 (`fetch` y SQLite) | EV-063, EV-064 | D1 (12→0), D2 (`render_html` true→false), D3 (total 1→2800), D4 (cargo 1→800), D5 (`"=1+1 RT"`→`"'=1+1 RT"`), D6 (SQLite→genérico) resueltas en C sin romper operaciones legítimas (V) |
| 3 | 15:45 | Relacionar cada corrección D1–D6 y la observación de duplicados con KL-MDS-01 | José Luis Quispe Vargas | Mapeo normativo | Tabla siguiente | R-14, R-15 y R-18 cubren D1, D2 y D6; se proponen 2 reglas nuevas (importes en servidor y CSV) y ampliación de R-13 (unicidad) |

**Relación de correcciones con el Manual de Desarrollo Seguro (KL-MDS-01) y marcas cruzadas:**

| Dif. (Ref. RT) | Corrección en modo C (EV-062) | Regla KL-MDS-01 / Propuesta | Marca roja [M2] |
|---|---|---|---|
| D1 (RT-COD-01) | `query('... LIKE ? ...')` (`app.php:80`) | **R-14** respaldada por LC-COD-01 y ASVS 1.2.4 | [M2 → LC-COD-06/1] |
| D2 (RT-COD-02) | `render_html: false` y `textContent` (`app.php:112`, `app.js:22`) | **R-15** respaldada por LC-COD-02 y ASVS 3.2.2 | [M2 → LC-COD-06/2] |
| D3, D4 (RT-COD-03, RT-COD-04) | `$p['price_cents']` (`app.php:100`) y `tariff.price_cents` (`server.mjs:92`) | **R-10** + **Regla nueva [M]**: cálculo exclusivo de importes y tarifas en servidor | [M2 → LC-COD-06/3] |
| D5 (RT-COD-05) | `csvCell` antepone `'` (`server.mjs:16`; pendiente `\0`) | **Regla nueva [M]**: neutralización obligatoria de prefijos de fórmula en exportaciones CSV | [M2 → LC-COD-06/4] |
| D6 (RT-COD-06) y Obs. | Mensaje genérico (`router.php:26`, `server.mjs:118`) | **R-18** respaldada por LC-COD-04 + ampliar **R-13** para validar unicidad antes de escribir | [M2 → LC-COD-06/5 y 06/6] |

## 3. Conclusiones del Día

Durante la jornada del 07/12/2026, se verificó que las seis deficiencias del dominio COD (D1–D6) cuentan con una corrección técnica puntual en el modo corregido del commit `93a6733` y que las catorce comprobaciones de la nueva prueba (EV-064) resuelven cada contraste sin afectar la funcionalidad legítima. No obstante, dado que `LAB_MODE=secure` es una rama de comparación del laboratorio y no un cambio aprobado ni desplegado en producción, esta prueba no acredita por sí sola el cierre de los hallazgos ni la aceptación de la entidad.

Se identificó la necesidad de incorporar dos nuevas reglas obligatorias en el Manual de Desarrollo Seguro KL-MDS-01 (importes calculados exclusivamente en el servidor y neutralización CSV incluyendo `\0`) y ampliar R-13 para validar unicidad previa ante duplicados. El procedimiento permanece en estado parcial hasta recibir las cédulas revisadas de los demás dominios (ACC, SUM, DAT, INF, GOB) y la asignación de códigos definitivos H y RT por Omar Quispe Vargas.

## 4. Firma de responsables

| Cargo | Nombre | Firma | Fecha |
|---|---|---|---|
| Auditor de Código y Aplicación | José Luis Quispe Vargas | [firma: J.L.Q.V.] | 07/12/2026 |
| Revisor asignado | Amílcar Quispe Santos | Pendiente de revisión | — |
