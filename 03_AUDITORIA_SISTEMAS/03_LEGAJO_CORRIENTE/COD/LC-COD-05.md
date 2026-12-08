# LC-COD-05 — Correcciones y manual

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-COD-05 |
| Autor | José Luis Quispe Vargas |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 15:45 (UTC−4, La Paz); registros técnicos en UTC 19:45 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; LAB-A 127.0.0.1:8081 / 8181; LAB-B 127.0.0.1:8082 / 8182 |
| Versión examinada | ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414, sin cambios locales (baseline EV-001). La versión «corregida» es el mismo commit ejecutado con `LAB_MODE=secure`, no un commit posterior |
| Herramientas | Node.js v24.12.0 (fetch y node:sqlite en solo lectura); PHP CLI 8.4.12 |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | PL-1 y PL-10 |
| Programa y criterio | PL-7, LC-COD-05; C-12 de PL-6. Prácticas PW.7.2 y PW.8.2 de NIST SP 800-218 (N-05). Controles 8.28, 8.29 y 8.32 de ISO/IEC 27002:2022 (N-03). Cláusula 6.7 de ISO 19011:2018 (N-11) |
| Riesgo de planificación | R12 de PL-5: resultado sin fuente, criterio o revisión trazable |
| Estado de revisión | Revisado |
| Estado de ejecución consignado | Ejecutado en el dominio COD (diferencias D1 a D6 vinculadas a H-001 y H-008 a H-011; pruebas RT-001 y RT-008 a RT-011) e integrado con los demás dominios en LR-05 y LR-07 |

## 2. Objetivo y criterio de aceptación

**Objetivo:**
1. Para cada deficiencia comprobada, identificar la corrección concreta en el código.
2. Volver a probar el caso que mostró la diferencia, junto con una operación legítima y con datos equivalentes en los dos modos.
3. Relacionar cada corrección con una regla del Manual de Desarrollo Seguro, para que cada regla quede respaldada por una prueba.

**Control esperado y condición para aceptarlo:**
- Cada diferencia tiene archivo y línea de la corrección.
- La nueva prueba muestra el caso resuelto sin romper la operación legítima.
- Existe una regla del manual que cubre la corrección, o se propone una nueva.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-6 C-12 | El trabajo conserva versión, autor, revisión y trazabilidad: cambio, papel, evidencia, conclusión y acción | Legajo de planificación |
| N-05 NIST SP 800-218, **PW.7.2** | «Perform the code review and/or code analysis based on the organization's secure coding standards, and record and triage all discovered issues and recommended remediations» | Grupo PW.7 |
| N-05 NIST SP 800-218, **PW.8.2** | Definir el alcance de las pruebas, diseñarlas, ejecutarlas y documentar los resultados y las correcciones recomendadas | Grupo PW.8 |
| N-03 ISO/IEC 27002:2022, **8.28, 8.29 y 8.32** | Codificación segura; pruebas de seguridad durante y después del desarrollo; gestión de cambios | Capítulo 8 |
| N-11 ISO 19011:2018, **6.7** | Las acciones derivadas de los hallazgos se verifican en el seguimiento | Cláusula 6.7 |
| Plantilla de nueva prueba (REPRUEBAS) | Repetir el caso que mostró la diferencia y una operación legítima con datos comparables; la existencia del modo corregido o de un commit no acredita cierre | Legajo corriente |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | Deficiencias comprobadas en las cédulas de todos los dominios. En esta etapa: las seis diferencias D1–D6 de LC-COD-01 a LC-COD-04 |
| Muestra y selección por riesgo | Las seis, completas: son todas las deficiencias de este dominio |
| Roles y cuentas sintéticas | mateo@example.test (LAB-A y LAB-B) y operador@example.test (LAB-B) |
| Estado inicial y punto de recuperación | Bases con los datos de LC-COD-01 a LC-COD-04, sin reiniciar. La nueva prueba usa otros datos para no repetir identificadores: producto 6 (precio 2800) y eventos `RT-COD05-*` |
| Exclusiones y limitaciones | Esta cédula ejecuta directamente las seis diferencias D1 a D6 del dominio COD (correlativos consolidados H-001 y H-008 a H-011; nuevas pruebas RT-001 y RT-008 a RT-011). Los resultados revisados de ACC, SUM, DAT, INF y GOB se integran de forma colegiada en LR-05 y LR-07. La CSP del modo corregido se verificó en LC-INF-03 |
| Datos equivalentes entre modos | Misma operación legítima y mismo contraste en V y C para cada diferencia |

## 4. Casos y resultados

### Diferencias, corrección y nueva prueba

| Dif. | Cédula de origen | Defecto en modo vulnerable | Corrección observada (modo corregido) | Nueva prueba: legítima | Nueva prueba: contraste V → C | Evaluación |
|---|---|---|---|---|---|---|
| D1 | LC-COD-01 | Búsqueda concatenada en SQL (`app.php:80`) | `query('… LIKE ? …', ['%'.$term.'%'])`: consulta parametrizada | `Miel` → 1 fila en ambos modos | `zz%' OR 1=1 --`: **12 → 0 filas** | **V** corregido en la cobertura |
| D2 | LC-COD-02 | Reseña insertada con `innerHTML` (`app.php:112`, `app.js:22`) | El servidor envía `render_html: false` y el cliente usa `textContent` | Publicar texto → 201 en ambos | `render_html`: **true → false**. La lectura del DOM de C está en EV-024 | **V** corregido en la cobertura |
| D3 | LC-COD-03 | Precio tomado de la petición (`app.php:100`) | Usa siempre `$p['price_cents']` de `products` | Compra del producto 6 → total 2800 en ambos | `price_cents: 1`: **total 1 → 2800** | **V** corregido en la cobertura |
| D4 | LC-COD-03 | Tarifa tomada de la petición (`server.mjs:92`) | Usa siempre `tariff.price_cents` de la categoría | Paso → cargo 800 en ambos | `price_cents: 1`: **cargo 1 → 800** | **V** corregido en la cobertura |
| D5 | LC-COD-04 | CSV sin neutralizar (`server.mjs:16`) | Antepone `'` a valores que empiezan por `= + @ -`, tabulación o retorno de carro | Exportación → 200 en ambos | Celda **`"=1+1 RT"` → `"'=1+1 RT"`** | **V** corregido en la cobertura. Falta el carácter nulo `\0` (ver LC-COD-04) |
| D6 | LC-COD-04 | Mensaje interno de error (`router.php:26`, `server.mjs:118`) | Mensaje genérico «No se pudo completar la operación.» | Pedido y vehículo inexistentes → 404 funcional en ambos | Correo y placa duplicados: **mensaje SQLite → genérico** | **V** corregido respecto de la exposición. Sigue el error 500 por duplicado no validado (observación de LC-COD-04) |

Evidencias: diferencias de código EV-062; nueva prueba EV-063 (script) y EV-064 (resultados, 19:45:34 UTC). Las capturas EV-019/EV-020, EV-027/EV-028, EV-038 a EV-041 y EV-054 a EV-061 muestran el mismo contraste en la interfaz; complementan la nueva prueba, no la sustituyen.

## 5. Procedimiento ejecutado

### Relación con el Manual de Desarrollo Seguro

| Dif. | Regla existente del manual (borrador KL-MDS-01) | ¿Cubre la corrección? | Propuesta para la versión revisada |
|---|---|---|---|
| D1 | **R-14** «Usar consultas parametrizadas u ORM; nunca concatenar texto del usuario en SQL…» | Sí | Citar como respaldo LC-COD-01 y ASVS v5.0.0-1.2.4. En la guía de PHP, indicar `PDO::prepare` y que `PDO::query` con variables no es aceptable |
| D2 | **R-15** «Codificar la salida según el contexto (HTML, JavaScript, URL) para evitar XSS» | Sí, en parte | Agregar: «En el navegador, el contenido de usuarios se inserta con `textContent` o equivalente; `innerHTML` solo con HTML sanitizado». Respaldo: LC-COD-02 y ASVS v5.0.0-3.2.2 |
| D3, D4 | **R-10** (autorización en el servidor) y la guía 8.5 «validar en el servidor el monto…» | Parcialmente: la guía 8.5 trata los pagos, pero no hay una regla general obligatoria | **Regla nueva [M]:** «Precios, tarifas, descuentos y totales se calculan en el servidor con los valores autorizados de la base; los importes enviados por el cliente se ignoran». Respaldo: LC-COD-03 y ASVS v5.0.0-2.2.2 y 8.2.3 |
| D5 | Ninguna | No | **Regla nueva [M]:** «Toda exportación a CSV u hoja de cálculo antepone una comilla simple a los valores que empiezan por `=`, `+`, `-`, `@`, tabulación o carácter nulo». Respaldo: LC-COD-04 y ASVS v5.0.0-1.2.10 |
| D6 | **R-18** «Los mensajes de error al usuario son genéricos; el detalle técnico va solo al registro interno» | Sí | Citar como respaldo LC-COD-04 y ASVS v5.0.0-16.5.1 |
| Obs. | **R-13** «Validar toda entrada en el servidor…» | En parte | Agregar: «Comprobar unicidad (correo, placa, identificadores) antes de escribir y responder con un error de validación, no con un error interno» |

Estas propuestas fueron integradas por José Luis Quispe Vargas y el equipo en la versión revisada del manual KL-MDS-01 (LR-05, reglas R-13, R-14, R-15, R-18, R-51 y R-52), conservando sin alterar el borrador histórico inicial de documentación.

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-062 | D1–D6 | Líneas de código con la rama vulnerable y la corregida | sed, 07/12/2026 19:45:00 UTC | b2b8489035bf2d26f328a3fad0dd80763574c405cbb9edd4d4242ee43e07b0ca | Pública |
| EV-063 | D1–D6 | Script de nueva prueba | J. L. Quispe, 07/12/2026 | 529d557fc9c0607bfbb831f57a557ec0cbab41228bd66c1a386296eb40715fe1 | Pública |
| EV-064 | D1–D6 / V y C | Resultados de la nueva prueba (14 comprobaciones) | Script, 19:45:34 UTC | 086e91ed45282215becbc0d724218dd566898612abacaf1561c7d9b044455dfc | Pública (datos sintéticos) |

Se usan además, como evidencia de origen, las de LC-COD-01 a LC-COD-04 (EV-001 a EV-061).

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / corregido | C-12; PW.7.2; PW.8.2 | **Conforme en la muestra** | D1, D2, D3 y D6 tienen una corrección identificada en el código (EV-062). La nueva prueba muestra el contraste resuelto y la operación legítima intacta (EV-064) | Seis diferencias del dominio COD. La CSP no se aisló |
| LAB-B / corregido | Igual | **Conforme en la muestra** | D4, D5 y D6 tienen corrección identificada y nueva prueba resuelta (EV-062, EV-064) | Igual. Persisten dos observaciones menores: `\0` en CSV y error 500 por duplicados |
| LAB-A y LAB-B / vulnerable | Igual | Deficiencias **abiertas** en la rama vulnerable | La nueva prueba repite las seis deficiencias con los mismos resultados (EV-064) | Es lo esperado: la rama vulnerable se mantiene a propósito para la práctica |
| Manual | Trazabilidad regla–prueba | **Integrado en LR-05** | Tres diferencias cuentan con regla previa ampliada (R-14, R-15, R-18), D3/D4 y D5 originaron las reglas R-51 y R-52, y la observación de unicidad amplió R-13 | Consolidado con los aportes de los seis programas en LR-05 |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- Las seis deficiencias del dominio COD tienen una corrección concreta en el modo corregido del mismo commit. La nueva prueba, con datos equivalentes, las muestra resueltas sin afectar la operación legítima.
- El modo corregido es una rama de comparación del laboratorio, no un cambio aprobado ni desplegado. Por eso esta comparación **no acredita el cierre de hallazgos ni su aceptación por la entidad**; eso corresponde al seguimiento formal (LR-07).
- El procedimiento del dominio COD quedó completado con la asignación de correlativos (D1 en H-001 / RT-001; D2 en H-008 / RT-008; D3 y D4 en H-009 / RT-009; D5 en H-010 / RT-010; D6 en H-011 / RT-011) y su integración junto con los demás programas en LR-05 y LR-07.

**Referencias relacionadas:** hallazgos validados H-001 (LC-ACC-01 y LC-COD-01), H-008 (LC-COD-02), H-009 (LC-COD-03 y LC-DAT-02), H-010 y H-011 (LC-COD-04), y nuevas pruebas RT-001 y RT-008 a RT-011 en LR-07.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Amílcar Quispe Santos | 07/12/2026 | Revisión cruzada de la cédula y verificación de D1 a D6 | Sin observaciones pendientes | Confirmación de la coordinación e integración en LR-05 y LR-07 | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| José Luis Quispe Vargas | 07/12/2026 | Comparación de código, nueva prueba de D1–D6, relación con el manual y redacción | | LC-COD-05, EV-062 a EV-064 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
