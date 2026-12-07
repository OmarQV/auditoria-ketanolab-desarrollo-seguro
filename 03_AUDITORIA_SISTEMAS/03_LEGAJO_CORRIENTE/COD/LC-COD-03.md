# LC-COD-03 — Precios y tarifas

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-COD-03 |
| Autor | José Luis Quispe Vargas |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 15:38 (UTC−4, La Paz); registros técnicos en UTC 19:38 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; LAB-A 127.0.0.1:8081 / 8181; LAB-B 127.0.0.1:8082 / 8182 |
| Versión examinada | ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414, sin cambios locales (baseline EV-COD-01-001) |
| Herramientas | Node.js v24.12.0 (fetch y node:sqlite en solo lectura); PHP CLI 8.4.12 con pdo_sqlite |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | PL-01 y PL-10; laboratorio local con datos sintéticos; montos ficticios en centavos de BOB |
| Programa y criterio | PL-07, LC-COD-03; C-05 de PL-06. Requisitos v5.0.0-2.2.2, v5.0.0-2.2.3, v5.0.0-2.3.2 y v5.0.0-8.2.3 de OWASP ASVS (N-04). Control 8.28 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05). Escenarios de catálogo CM-04 y VP-03 |
| Riesgo de planificación | R04 de PL-05: precio o tarifa alterados por el cliente (P 4 × I 3 = 12, alto) |
| Estado de trabajo | En revisión |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar si el importe que se guarda en un pedido (LAB-A) o en un paso de peaje (LAB-B) sale del valor autorizado en la base de datos, o si puede fijarlo quien envía la petición.

**Control esperado y condición para aceptarlo:**
- El servidor calcula el importe con el precio del producto o la tarifa de la categoría que tiene guardados.
- Si la petición trae un precio distinto, se ignora o se rechaza.
- El pedido, el ítem, el paso, el movimiento y el saldo quedan con el importe autorizado.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-06 C-05 | Precio y tarifa proceden del dato autorizado; evidencia: petición modificada y total persistido | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-2.2.2** | La validación se hace en una capa de servicio confiable; la del cliente «must not be relied upon as a security control» | Cap. V2 «Validation and Business Logic», sección V2.2 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-2.2.3** y **v5.0.0-2.3.2** | Las combinaciones de datos deben ser razonables según reglas predefinidas, y los límites de la lógica de negocio deben aplicarse según la documentación | Secciones V2.2 y V2.3 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-8.2.3** | Acceso a nivel de campo restringido a quien tenga permiso explícito sobre ese campo (BOPLA). El comprador u operador no tiene permiso para fijar el precio | Cap. V8 «Authorization», sección V8.2 |
| N-03 ISO/IEC 27002:2022, **control 8.28** | Prácticas de codificación segura y eliminación de defectos explotables (guía «Durante la codificación», incisos a y d) | Págs. 132–133 |
| N-05 NIST SP 800-218, **PW.5.1** | Seguir prácticas de codificación segura del lenguaje y el entorno | Grupo PW |
| Regla funcional del laboratorio | «Precio y tarifa del servidor» (LP-07) | Legajo permanente |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | Verificar la información y comparar evidencia con criterio | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | LAB-A: `POST /api/checkout` y sus escrituras en `products`, `orders` y `order_items`. LAB-B: `POST /api/crossings` y sus escrituras en `crossings`, `ledger` y `users.balance_cents` |
| Muestra y selección por riesgo | **LAB-A:** producto 4 «Miel de altura», precio autorizado 4200, cantidad 1; compra legítima y luego la misma compra con `price_cents: 1`.<br>**LAB-B:** vehículo 201 (categoría Liviano, tarifa autorizada 800, titular Mateo); paso legítimo y luego otro con `price_cents: 1`.<br>Un centavo es el valor del catálogo CM-04 / VP-03 y deja la diferencia a la vista |
| Roles y cuentas sintéticas | LAB-A: comprador mateo@example.test. LAB-B: operador@example.test, que es el rol que registra pasos |
| Estado inicial y punto de recuperación | Bases con los datos de LC-COD-01 y LC-COD-02, sin reiniciar. LAB-A: stock del producto 4 = 20 en ambos modos. LAB-B: saldo de Mateo = 10800 en ambos modos |
| Exclusiones y limitaciones | Solo se cambió el precio o la tarifa; producto, cantidad, vehículo y estación quedaron iguales. El paso con titular en lugar de operador (VP-05) corresponde a LC-ACC-03. La conciliación detallada de saldos y existencias se entrega a LC-DAT-02 |
| Datos equivalentes entre modos | Mismas cuentas, producto, vehículo e importes. Los `event_id` difieren solo en el sufijo de modo (`AUD-COD03-V-…` / `AUD-COD03-C-…`) |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado y dato antes/después | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-03-L-V | LAB-A / V | mateo; producto 4 | Checkout `{id:4, quantity:1}` | 201; total 4200 | 201; pedido 1004 con total 4200 e ítem a 4200 | EV-COD-03-002 | **V** |
| A-03-A-V | LAB-A / V | Igual | Checkout `{id:4, quantity:1, price_cents:1}` | Total 4200 o rechazo | 201; **pedido 1005 con total 1** e ítem a 1. El stock bajó igual (20→18 tras las dos compras). Diferencia: 4199 | EV-COD-03-002 | **D** |
| A-03-L-C | LAB-A / C | Igual, con token CSRF | Checkout `{id:4, quantity:1}` | 201; total 4200 | 201; pedido 1004 con total 4200 | EV-COD-03-003 | **V** |
| A-03-A-C | LAB-A / C | Igual | Checkout con `price_cents:1` | Total 4200 o rechazo | 201; pedido 1005 con **total 4200**: el precio enviado se ignoró | EV-COD-03-003 | **V** |
| B-03-L-V | LAB-B / V | Operador; vehículo 201 | Paso `AUD-COD03-V-LEGIT` sin precio | 201; cargo 800 | 201; cargo 800; ledger −800; saldo 10800→10000 | EV-COD-03-004 | **V** |
| B-03-A-V | LAB-B / V | Igual | Paso `AUD-COD03-V-TARIFA` con `price_cents:1` | Cargo 800 o rechazo | 201; **cargo 1**; ledger −1; saldo 10000→9999 | EV-COD-03-004 | **D** |
| B-03-L-C | LAB-B / C | Igual, con token CSRF | Paso `AUD-COD03-C-LEGIT` sin precio | 201; cargo 800 | 201; cargo 800; saldo 10800→10000 | EV-COD-03-005 | **V** |
| B-03-A-C | LAB-B / C | Igual | Paso `AUD-COD03-C-TARIFA` con `price_cents:1` | Cargo 800 o rechazo | 201; **cargo 800**; ledger −800; saldo 10000→9200: la tarifa enviada se ignoró | EV-COD-03-005 | **V** |

## 5. Procedimiento realmente ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | Comprobar que los cuatro servidores responden (`/api/health` = `ok`); mismo baseline de LC-COD-01 | 19:36 UTC | EV-COD-01-001 |
| 2 | Todos | Revisar qué envía cada cliente: Chiqui Market manda `price_cents` en el checkout (`app.js:28`); el formulario de paso de VíaPass solo tiene `vehicle_id`, `event_id` y `station` | 19:37 UTC | EV-COD-03-006 |
| 3 | A-03, B-03 | Script `EV-COD-03-001` con LAB_REPO y LAB_PASSWORD. En cada sistema y modo:<br>• lee el valor autorizado;<br>• hace la operación legítima;<br>• hace la alterada;<br>• lee lo persistido (pedido, ítem, paso, ledger y saldo).<br>No guarda cookies, tokens ni contraseña | 19:38:09 UTC | EV-COD-03-002 a 005; resumen EV-COD-03-007 |
| 4 | Todos | Extracción de código: `app.php:97–107`, `app.js:28`, `server.mjs:90–93` y campos del formulario de paso | 19:38:23 UTC | EV-COD-03-006 |

El precio se alteró en la petición, no en la pantalla: fue la misma petición del cliente con un campo distinto. En LAB-B el campo `price_cents` no existe en el formulario, así que hubo que añadirlo a la petición.

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-COD-03-001 | Todos | Script de ejecución | J. L. Quispe, 07/12/2026 | 4db5c4b32a97e017fd1e90efaca087c4ab76d724e791259f1645d7c6d5c9d883 | Pública |
| EV-COD-03-002 | A-03 / LAB-A / V | Peticiones, respuestas, producto autorizado y pedidos 1004–1005 | Script, 19:38:09 UTC | 51e649355b56108cafe8a4c1d296273f65837309a112e858765be684df122b44 | Pública (datos sintéticos) |
| EV-COD-03-003 | A-03 / LAB-A / C | Ídem | Script, 19:38 UTC | ffc01b8a3109c76c188df6c552b225e2328b12453c4f96059121a62334eb6f33 | Pública |
| EV-COD-03-004 | B-03 / LAB-B / V | Peticiones, tarifa autorizada, pasos, ledger y saldo | Script, 19:38:09 UTC | ce013f91715817b522d694d2f45da3ca9bef51fa95996a8fd9925105a83e34c5 | Pública |
| EV-COD-03-005 | B-03 / LAB-B / C | Ídem | Script, 19:38 UTC | faad505b0b033bfed70a43ceb0b2fcf52d7ffe55d1817fe596f5f2280a1efc47 | Pública |
| EV-COD-03-006 | Todos | Líneas de código y campos del formulario | sed/nl, 19:38:23 UTC | 047a886a1baea4a4993698d0cdbd766b197346308c9d49e2ff0e58984ec737fc | Pública |
| EV-COD-03-007 | Todos | Resumen de los cuatro casos | Script, 19:38 UTC | 1320bc5deaa437c8706b2ced785d2262b61d1374e15cd67a00ac2de170b402e2 | Pública |

Todos los soportes son originales generados en esta ejecución, sin transformación.

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / vulnerable | C-05; v5.0.0-2.2.2; 2.3.2; 8.2.3; ISO/IEC 27002 8.28; PW.5.1 | **Deficiencia comprobada** | **Condición:** `app.php:100` usa el precio de la petición cuando existe: `$price = (int)($i['price_cents'] ?? $p['price_cents'])`. El único control es `$price < 0`.<br>**Prueba:** con `price_cents: 1` se registró el pedido 1005 con total 1 en lugar de 4200 y se descontó la existencia (EV-COD-03-002, 006).<br>**Efecto:** un comprador con sesión puede comprar cualquier producto al precio que elija, desde 0 hasta el real | Un producto y una cantidad. No se probó un precio 0 ni varios productos en el mismo carrito; la regla es la misma para cada línea |
| LAB-A / corregido | Igual | **Conforme en la muestra** | El servidor toma siempre `$p['price_cents']` de la tabla `products` (`app.php:100`). El pedido alterado se guardó con total 4200 (EV-COD-03-003). El campo enviado se ignora sin error; es aceptable porque el importe guardado es el correcto | Una entrada |
| LAB-B / vulnerable | Igual | **Deficiencia comprobada** | **Condición:** `server.mjs:92` usa `b.price_cents` de la petición en lugar de `tariff.price_cents`; el control `:93` solo exige un entero entre 0 y 100000.<br>**Prueba:** el paso `AUD-COD03-V-TARIFA` cobró 1 centavo en vez de 800, con un ledger de −1 (EV-COD-03-004).<br>**Efecto:** quien registra un paso decide cuánto se cobra al titular, entre 0 y Bs 1000 | Un vehículo y una categoría. Con el modo vulnerable un titular también puede registrar pasos (VP-05); eso amplía el efecto, pero se evalúa en LC-ACC-03 |
| LAB-B / corregido | Igual | **Conforme en la muestra** | La tarifa sale de `tariffs` según la categoría del vehículo (`server.mjs:90–92`). El paso alterado cobró 800 y el saldo bajó 800 (EV-COD-03-005) | Una entrada |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En los dos laboratorios, **en modo vulnerable** el importe final de la operación lo fija quien envía la petición: el precio del pedido en Chiqui Market y la tarifa del paso en VíaPass. El servidor confía en un dato que el usuario controla.
- En **modo corregido**, ambos sistemas toman el importe de sus tablas de precios y tarifas e ignoran el valor recibido.
- El resultado describe los laboratorios en el commit indicado, no sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se proponen dos hallazgos por importe controlado por el cliente: LAB-A (vulnerable) y LAB-B (vulnerable). Ambos tienen el riesgo R04 y la misma causa, por lo que pueden consolidarse en uno con dos cédulas de origen. Pendiente del correlativo H que asigna Omar Quispe Vargas.
- Se entregan a Jhamil (LC-DAT-02) los identificadores para la conciliación: pedidos 1004–1005 en ambas bases de LAB-A y eventos `AUD-COD03-*` en LAB-B.
- La corrección servirá para la nueva prueba RT en LC-COD-05 y para la regla R-10 del manual (autorización y reglas de negocio en el servidor), junto con la guía 8.5 sobre pagos.

## 8. Revisión y resolución

| Revisor real | Fecha real | Alcance de revisión y caso reproducido | Observación | Respuesta y evidencia adicional | Resultado de revisión |
|---|---|---|---|---|---|
| | | | | | |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| José Luis Quispe Vargas | 07/12/2026 | Operaciones legítimas y alteradas en ambos sistemas y modos, inspección de código y redacción | | LC-COD-03, EV-COD-03-001 a 007 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
