# CONCLUSIONES DEL DOMINIO COD (`LC-COD-07`)

| Firma / Fecha | |
|---|---|
| Preparado por: | [firma: J.L.Q.V.] / 07/12/2026 |
| Revisado por: | Pendiente de revisión / — |

**ENTIDAD:** KETANOLAB S.R.L.
**PERIODO:** AL 07 DE DICIEMBRE DE 2026

## CONCLUSIONES

Durante el proceso de auditoría realizado en los laboratorios académicos de Ketanolab S.R.L. (LAB-A Chiqui Market y LAB-B VíaPass, commit `93a6733`) el 07/12/2026, se desarrollaron los papeles de trabajo `LC-COD-01` a `LC-COD-05` que permitieron documentar y analizar las principales debilidades de control interno en el código fuente, validaciones y reglas de negocio.

Los hallazgos detectados abarcan aspectos críticos de la seguridad de aplicaciones y desarrollo seguro:
- **H-COD-01:** Inyección SQL en la búsqueda de catálogo de LAB-A modo vulnerable (`LC-COD-01`, `LC-COD-06/1`).
- **H-COD-02:** Ejecución de código en reseñas almacenadas (XSS) en LAB-A modo vulnerable (`LC-COD-02`, `LC-COD-06/2`).
- **H-COD-03:** Importe de la operación (precio en LAB-A y tarifa en LAB-B) fijado por el cliente (`LC-COD-03`, `LC-COD-06/3`).
- **H-COD-04:** Fórmula inyectada en la exportación CSV de LAB-B modo vulnerable (`LC-COD-04`, `LC-COD-06/4`).
- **H-COD-05:** Exposición de mensajes internos de error SQLite en LAB-A y LAB-B modo vulnerable (`LC-COD-04`, `LC-COD-06/5`).
- **H-COD-06 (Observación):** Validación de unicidad ausente ante correo y placa duplicados (`LC-COD-04`, `LC-COD-06/6`).

Cada hallazgo fue analizado bajo el esquema **Condición – Criterio – Causa – Efecto – Recomendación**, lo que permitió vincular las deficiencias observadas con las normas aplicables:
- **PL-6 y Manual KL-MDS-01:** Criterios operacionales C-01, C-05, C-06, C-07, C-10, C-12 y reglas R-10, R-13, R-14, R-15 y R-18, más dos reglas nuevas propuestas (cálculo exclusivo de importes en servidor y neutralización CSV).
- **OWASP ASVS 5.0.0 (N-04):** Prevención de inyección (1.2.4, 1.2.10), validación y lógica de negocio (2.2.1, 2.2.2, 2.3.2), renderizado seguro en frontend (3.2.2), autorización a nivel de propiedad (8.2.3) y manejo seguro de errores (16.5.1).
- **ISO/IEC 27002:2022 (N-03):** Principios de codificación segura, pruebas de seguridad y gestión de cambios (controles 8.28, 8.29 y 8.32).
- **NIST SP 800-218 SSDF (N-05) e ISO 19011:2018 (N-11):** Prácticas PW.5.1, PW.7.2, PW.8.2 y trazabilidad de evidencia, hallazgos y seguimiento (cláusulas 6.4 y 6.7).

Las correcciones verificadas en `LC-COD-05` sobre el modo corregido (`LAB_MODE=secure`) del mismo commit demuestran la viabilidad técnica de los controles, pero no acreditan el cierre de los hallazgos ni su aceptación por Ketanolab S.R.L. Quedan pendientes la revisión cruzada por Amílcar Quispe Santos, la asignación de correlativos H y RT por Omar Quispe Vargas, el registro de horas efectivas y la recepción de aportes de los demás dominios.
