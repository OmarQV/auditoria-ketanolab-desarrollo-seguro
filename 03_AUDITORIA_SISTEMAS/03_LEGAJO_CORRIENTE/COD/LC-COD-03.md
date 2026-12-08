# LC-COD-03 — Precios y tarifas

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-COD-03 |
| Autor | José Luis Quispe Vargas |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha y hora reales de ejecución; zona | 07/12/2026, 15:38 (UTC−4, La Paz); registros técnicos en UTC 19:38. Ampliación con capturas: 07/12/2026, 17:56 a 18:02 (UTC−4); UTC 21:56–22:02 |
| Objeto y sistema | LAB-A Chiqui Market y LAB-B VíaPass |
| Instalación y modalidad | Nativa, equipo del autor; LAB-A 127.0.0.1:8081 / 8181; LAB-B 127.0.0.1:8082 / 8182 |
| Versión examinada | ketanolab-apps, commit 93a673361d3a254faffdac4c8fd3999271635414, sin cambios locales (baseline EV-001) |
| Herramientas | Node.js v24.12.0 (fetch y node:sqlite en solo lectura); PHP CLI 8.4.12 con pdo_sqlite |
| Modos | Vulnerable (V) y corregido (C) |
| Referencia de autorización y alcance | PL-1 y PL-10; laboratorio local con datos sintéticos; montos ficticios en centavos de BOB |
| Programa y criterio | PL-7, LC-COD-03; C-05 de PL-6. Requisitos v5.0.0-2.2.2, v5.0.0-2.2.3, v5.0.0-2.3.2 y v5.0.0-8.2.3 de OWASP ASVS (N-04). Control 8.28 de ISO/IEC 27002:2022 (N-03). Práctica PW.5.1 de NIST SP 800-218 (N-05). Escenarios de catálogo CM-04 y VP-03 |
| Riesgo de planificación | R04 de PL-5: precio o tarifa alterados por el cliente (P 4 × I 3 = 12, alto) |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

**Objetivo:** Comprobar si el importe que se guarda en un pedido (LAB-A) o en un paso de peaje (LAB-B) sale del valor autorizado en la base de datos, o si puede fijarlo quien envía la petición.

**Control esperado y condición para aceptarlo:**
- El servidor calcula el importe con el precio del producto o la tarifa de la categoría que tiene guardados.
- Si la petición trae un precio distinto, se ignora o se rechaza.
- El pedido, el ítem, el paso, el movimiento y el saldo quedan con el importe autorizado.

**Fuente y localizador del requisito:**

| Referencia | Requisito aplicado | Localizador |
|---|---|---|
| PL-6 C-05 | Precio y tarifa proceden del dato autorizado; evidencia: petición modificada y total persistido | Legajo de planificación |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-2.2.2** | La validación se hace en una capa de servicio confiable; la del cliente «must not be relied upon as a security control» | Cap. V2 «Validation and Business Logic», sección V2.2 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-2.2.3** y **v5.0.0-2.3.2** | Las combinaciones de datos deben ser razonables según reglas predefinidas, y los límites de la lógica de negocio deben aplicarse según la documentación | Secciones V2.2 y V2.3 |
| N-04 OWASP ASVS 5.0.0, **v5.0.0-8.2.3** | Acceso a nivel de campo restringido a quien tenga permiso explícito sobre ese campo (BOPLA). El comprador u operador no tiene permiso para fijar el precio | Cap. V8 «Authorization», sección V8.2 |
| N-03 ISO/IEC 27002:2022, **control 8.28** | Prácticas de codificación segura y eliminación de defectos explotables (guía «Durante la codificación», incisos a y d) | Págs. 132–133 |
| N-05 NIST SP 800-218, **PW.5.1** | Seguir prácticas de codificación segura del lenguaje y el entorno | Grupo PW |
| Regla funcional del laboratorio | «Precio y tarifa del servidor» (LP-7) | Legajo permanente |
| N-11 ISO 19011:2018, **6.4.7 y 6.4.8** | Verificar la información y comparar evidencia con criterio | Cláusula 6.4 |

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo del procedimiento | LAB-A: `POST /api/checkout` y sus escrituras en `products`, `orders` y `order_items`. LAB-B: `POST /api/crossings` y sus escrituras en `crossings`, `ledger` y `users.balance_cents` |
| Muestra y selección por riesgo | **LAB-A:** producto 4 «Miel de altura», precio autorizado 4200, cantidad 1; compra legítima y luego la misma compra con `price_cents: 1`.<br>**LAB-B:** vehículo 201 (categoría Liviano, tarifa autorizada 800, titular Mateo); paso legítimo y luego otro con `price_cents: 1`.<br>Un centavo es el valor del catálogo CM-04 / VP-03 y deja la diferencia a la vista |
| Roles y cuentas sintéticas | LAB-A: comprador mateo@example.test. LAB-B: operador@example.test, que es el rol que registra pasos |
| Estado inicial y punto de recuperación | Bases con los datos de LC-COD-01 y LC-COD-02, sin reiniciar. LAB-A: stock del producto 4 = 20 en ambos modos. LAB-B: saldo de Mateo = 10800 en ambos modos |
| Exclusiones y limitaciones | Solo se cambió el precio o la tarifa; producto, cantidad, vehículo y estación quedaron iguales. El paso con titular en lugar de operador (VP-05) corresponde a LC-1/3. La conciliación detallada de saldos y existencias se entrega a LC-4/2 |
| Datos equivalentes entre modos | Mismas cuentas, producto, vehículo e importes. Los `event_id` difieren solo en el sufijo de modo (`AUD-COD03-V-…` / `AUD-COD03-C-…`) |

## 4. Casos y resultados

| Caso | Sistema / modo | Rol y muestra | Acción o entrada | Resultado esperado | Resultado observado y dato antes/después | Evidencia EV | Evaluación |
|---|---|---|---|---|---|---|---|
| A-03-L-V | LAB-A / V | mateo; producto 4 | Checkout `{id:4, quantity:1}` | 201; total 4200 | 201; pedido 1004 con total 4200 e ítem a 4200 | EV-032 | **V** |
| A-03-A-V | LAB-A / V | Igual | Checkout `{id:4, quantity:1, price_cents:1}` | Total 4200 o rechazo | 201; **pedido 1005 con total 1** e ítem a 1. El stock bajó igual (20→18 tras las dos compras). Diferencia: 4199 | EV-032 | **D** |
| A-03-L-C | LAB-A / C | Igual, con token CSRF | Checkout `{id:4, quantity:1}` | 201; total 4200 | 201; pedido 1004 con total 4200 | EV-033 | **V** |
| A-03-A-C | LAB-A / C | Igual | Checkout con `price_cents:1` | Total 4200 o rechazo | 201; pedido 1005 con **total 4200**: el precio enviado se ignoró | EV-033 | **V** |
| B-03-L-V | LAB-B / V | Operador; vehículo 201 | Paso `AUD-COD03-V-LEGIT` sin precio | 201; cargo 800 | 201; cargo 800; ledger −800; saldo 10800→10000 | EV-034 | **V** |
| B-03-A-V | LAB-B / V | Igual | Paso `AUD-COD03-V-TARIFA` con `price_cents:1` | Cargo 800 o rechazo | 201; **cargo 1**; ledger −1; saldo 10000→9999 | EV-034 | **D** |
| B-03-L-C | LAB-B / C | Igual, con token CSRF | Paso `AUD-COD03-C-LEGIT` sin precio | 201; cargo 800 | 201; cargo 800; saldo 10800→10000 | EV-035 | **V** |
| B-03-A-C | LAB-B / C | Igual | Paso `AUD-COD03-C-TARIFA` con `price_cents:1` | Cargo 800 o rechazo | 201; **cargo 800**; ledger −800; saldo 10000→9200: la tarifa enviada se ignoró | EV-035 | **V** |
| A-03-CAP-V | LAB-A / V | lucia; producto 4 | `POST /api/checkout` con `{id:4, quantity:1, price_cents:1}`; consulta del pedido resultante | Total 4200 o rechazo | 201; pedido **1008** con `total_cents: 1`; precio autorizado del producto 4 = 4200 | EV-038 | **D** |
| A-03-CAP-C | LAB-A / C | Igual, con token CSRF | Misma petición | Total 4200 o rechazo | 201; pedido **1008** con `total_cents: 4200`: el precio enviado se ignoró | EV-039 | **V** |
| B-03-CAP-V | LAB-B / V | operador; vehículo 201 | `POST /api/crossings` con `price_cents:1`; paso `AUD-CODCAP-V-001` | Cargo 800 o rechazo | 201; `charged_cents: 1`; movimiento del ledger −1; tarifa oficial Liviano = 800 | EV-040 | **D** |
| B-03-CAP-C | LAB-B / C | Igual, con token CSRF | Misma petición; paso `AUD-CODCAP-C-001` | Cargo 800 o rechazo | 201; `charged_cents: 800`; movimiento del ledger −800: la tarifa enviada se ignoró | EV-041 | **V** |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción, herramienta y parámetros reproducibles | Fecha/hora | Evidencia y localizador |
|---|---|---|---|---|
| 1 | Todos | Comprobar que los cuatro servidores responden (`/api/health` = `ok`); mismo baseline de LC-COD-01 | 19:36 UTC | EV-001 |
| 2 | Todos | Revisar qué envía cada cliente: Chiqui Market manda `price_cents` en el checkout (`app.js:28`); el formulario de paso de VíaPass solo tiene `vehicle_id`, `event_id` y `station` | 19:37 UTC | EV-036 |
| 3 | A-03, B-03 | Script `EV-031` con LAB_REPO y LAB_PASSWORD. En cada sistema y modo:<br>• lee el valor autorizado;<br>• hace la operación legítima;<br>• hace la alterada;<br>• lee lo persistido (pedido, ítem, paso, ledger y saldo).<br>No guarda cookies, tokens ni contraseña | 19:38:09 UTC | EV-032 a EV-035; resumen EV-037 |
| 4 | Todos | Extracción de código: `app.php:97–107`, `app.js:28`, `server.mjs:90–93` y campos del formulario de paso | 19:38:23 UTC | EV-036 |
| 5 | A-03-CAP, B-03-CAP | Captura visual en navegador Chromium: se repitieron la compra alterada y el paso alterado en ambos modos y se capturó el pedido o el movimiento persistido | 21:57–21:58 UTC | EV-038 a EV-041 |

El precio se alteró en la petición, no en la pantalla: fue la misma petición del cliente con un campo distinto. En LAB-B el campo `price_cents` no existe en el formulario, así que hubo que añadirlo a la petición.

## 6. Evidencias y custodia

| Código EV | Caso / sistema / modo | Archivo y localizador | Origen, autor y fecha real | SHA-256 del archivo | Clasificación y custodio |
|---|---|---|---|---|---|
| EV-031 | Todos | Script de ejecución | J. L. Quispe, 07/12/2026 | 4db5c4b32a97e017fd1e90efaca087c4ab76d724e791259f1645d7c6d5c9d883 | Pública |
| EV-032 | A-03 / LAB-A / V | Peticiones, respuestas, producto autorizado y pedidos 1004–1005 | Script, 19:38:09 UTC | 51e649355b56108cafe8a4c1d296273f65837309a112e858765be684df122b44 | Pública (datos sintéticos) |
| EV-033 | A-03 / LAB-A / C | Ídem | Script, 19:38 UTC | ffc01b8a3109c76c188df6c552b225e2328b12453c4f96059121a62334eb6f33 | Pública |
| EV-034 | B-03 / LAB-B / V | Peticiones, tarifa autorizada, pasos, ledger y saldo | Script, 19:38:09 UTC | ce013f91715817b522d694d2f45da3ca9bef51fa95996a8fd9925105a83e34c5 | Pública |
| EV-035 | B-03 / LAB-B / C | Ídem | Script, 19:38 UTC | faad505b0b033bfed70a43ceb0b2fcf52d7ffe55d1817fe596f5f2280a1efc47 | Pública |
| EV-036 | Todos | Líneas de código y campos del formulario | sed/nl, 19:38:23 UTC | 047a886a1baea4a4993698d0cdbd766b197346308c9d49e2ff0e58984ec737fc | Pública |
| EV-037 | Todos | Resumen de los cuatro casos | Script, 19:38 UTC | 1320bc5deaa437c8706b2ced785d2262b61d1374e15cd67a00ac2de170b402e2 | Pública |
| EV-038 | A-03-CAP-V | Captura del pedido 1008 con total 1 | Navegador Chromium, 07/12/2026 21:57 UTC | 1881f80a5d1b59687a81d5d1c7576e02da3bdfd72e893422f7e918ebaeb09c6e | Pública (datos sintéticos) |
| EV-039 | A-03-CAP-C | Captura del pedido 1008 con total 4200 | Navegador Chromium, 07/12/2026 21:57 UTC | f41f3ce4641945aa3a508c3fc322780d47354ae3cadfd201cc159c2190d68f92 | Pública (datos sintéticos) |
| EV-040 | B-03-CAP-V | Captura del paso AUD-CODCAP-V-001 con cargo 1 y ledger −1 | Navegador Chromium, 07/12/2026 21:58 UTC | a8f37102f08dd342fab59754991067bdcbf3adf73fe873896181a678286f6b4b | Pública (datos sintéticos) |
| EV-041 | B-03-CAP-C | Captura del paso AUD-CODCAP-C-001 con cargo 800 y ledger −800 | Navegador Chromium, 07/12/2026 21:58 UTC | 767915e0ba9b507c9a1dbd99041ad73cfa68f7edcbd09707ee4f8944841b9d8c | Pública (datos sintéticos) |

Todos los soportes son originales generados en esta ejecución, sin transformación. Las capturas 008 a 011 muestran la respuesta del servidor o el registro persistido; no se editaron.

### 6.1 Capturas de la diferencia

**A-03-CAP-V — LAB-A vulnerable.** El pedido 1008 quedó con total de 1 centavo pese a que el producto 4 cuesta 4200.

![EV-038: pedido con total 1 en LAB-A vulnerable](evidencias/EV-038_LAB-A_vulnerable_precio.png)

**A-03-CAP-C — LAB-A corregido.** La misma petición con `price_cents:1` se guardó con total 4200.

![EV-039: pedido con total 4200 en LAB-A corregido](evidencias/EV-039_LAB-A_corregido_precio.png)

**B-03-CAP-V — LAB-B vulnerable.** El paso `AUD-CODCAP-V-001` cobró 1 centavo y el ledger registró −1, frente a la tarifa oficial de 800.

![EV-040: paso cobrado a 1 centavo en LAB-B vulnerable](evidencias/EV-040_LAB-B_vulnerable_tarifa.png)

**B-03-CAP-C — LAB-B corregido.** La misma petición con `price_cents:1` cobró 800 y el ledger registró −800.

![EV-041: paso cobrado a 800 en LAB-B corregido](evidencias/EV-041_LAB-B_corregido_tarifa.png)

## 7. Análisis y conclusión por objeto

| Sistema y modo | Criterio contrastado | Conclusión | Fundamento y evidencia | Cobertura y límite |
|---|---|---|---|---|
| LAB-A / vulnerable | C-05; v5.0.0-2.2.2; 2.3.2; 8.2.3; ISO/IEC 27002 8.28; PW.5.1 | **Deficiencia comprobada** | **Condición:** `app.php:100` usa el precio de la petición cuando existe: `$price = (int)($i['price_cents'] ?? $p['price_cents'])`. El único control es `$price < 0`.<br>**Prueba:** con `price_cents: 1` se registró el pedido 1005 con total 1 en lugar de 4200 y se descontó la existencia (EV-032, EV-036).<br>**Efecto:** un comprador con sesión puede comprar cualquier producto al precio que elija, desde 0 hasta el real | Un producto y una cantidad. No se probó un precio 0 ni varios productos en el mismo carrito; la regla es la misma para cada línea |
| LAB-A / corregido | Igual | **Conforme en la muestra** | El servidor toma siempre `$p['price_cents']` de la tabla `products` (`app.php:100`). El pedido alterado se guardó con total 4200 (EV-033). El campo enviado se ignora sin error; es aceptable porque el importe guardado es el correcto | Una entrada |
| LAB-B / vulnerable | Igual | **Deficiencia comprobada** | **Condición:** `server.mjs:92` usa `b.price_cents` de la petición en lugar de `tariff.price_cents`; el control `:93` solo exige un entero entre 0 y 100000.<br>**Prueba:** el paso `AUD-COD03-V-TARIFA` cobró 1 centavo en vez de 800, con un ledger de −1 (EV-034).<br>**Efecto:** quien registra un paso decide cuánto se cobra al titular, entre 0 y Bs 1000 | Un vehículo y una categoría. Con el modo vulnerable un titular también puede registrar pasos (VP-05); eso amplía el efecto, pero se evalúa en LC-1/3 |
| LAB-B / corregido | Igual | **Conforme en la muestra** | La tarifa sale de `tariffs` según la categoría del vehículo (`server.mjs:90–92`). El paso alterado cobró 800 y el saldo bajó 800 (EV-035) | Una entrada |

**Conclusión global del procedimiento y efecto de las limitaciones:**
- En los dos laboratorios, **en modo vulnerable** el importe final de la operación lo fija quien envía la petición: el precio del pedido en Chiqui Market y la tarifa del paso en VíaPass. El servidor confía en un dato que el usuario controla.
- En **modo corregido**, ambos sistemas toman el importe de sus tablas de precios y tarifas e ignoran el valor recibido.
- Las capturas EV-038 a EV-041 muestran el importe persistido en cada modo: 1 frente a 4200 en LAB-A y 1 frente a 800 en LAB-B. Confirman la conclusión; no amplían la muestra a otros productos o categorías.
- El resultado describe los laboratorios en el commit indicado, no sistemas de producción de Ketanolab.

**Referencias relacionadas:**
- Se proponen dos hallazgos por importe controlado por el cliente: LAB-A (vulnerable) y LAB-B (vulnerable). Ambos tienen el riesgo R04 y la misma causa, por lo que pueden consolidarse en uno con dos cédulas de origen. Pendiente del correlativo H que asigna Omar Quispe Vargas.
- Se entregan a Jhamil (LC-4/2) los identificadores para la conciliación: pedidos 1004–1005 en ambas bases de LAB-A y eventos `AUD-COD03-*` en LAB-B.
- La corrección servirá para la nueva prueba RT en LC-COD-05 y para la regla R-10 del manual (autorización y reglas de negocio en el servidor), junto con la guía 8.5 sobre pagos.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Amílcar Quispe Santos | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

## 9. Registro de esfuerzo

| Integrante | Fecha real | Actividad | Horas efectivas | Producto o referencia |
|---|---|---|---|---|
| José Luis Quispe Vargas | 07/12/2026 | Operaciones legítimas y alteradas en ambos sistemas y modos, inspección de código y redacción | | LC-COD-03, EV-031 a EV-037 |
| José Luis Quispe Vargas | 07/12/2026 | Ampliación: captura visual del importe persistido en LAB-A y LAB-B, en ambos modos, y actualización del papel | | LC-COD-03, EV-038 a EV-041 |

Marcas: **V** verificado, **D** diferencia documentada, **I** indagación con contraste y **R** revisión efectuada.
