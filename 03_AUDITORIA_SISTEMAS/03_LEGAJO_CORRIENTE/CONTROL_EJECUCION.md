# Control de ejecución de la fase 3

Este registro comienza con los treinta procedimientos **Por iniciar**; no acredita pruebas realizadas. El responsable actualiza su dominio con hechos y referencias existentes. Al crear una cédula, escribir su ruta o enlace y una conclusión por sistema aplicable. No enlazar archivos aún inexistentes.

Estados: Por iniciar → En ejecución → En revisión → Con observaciones / Revisado. Cuando una limitación impide completar, registrar **Limitado**, su causa y cobertura alcanzada. El estado operativo es distinto de la conclusión técnica (conforme, deficiencia, no aplicable o no evaluado).

| Papel | Responsable | Revisor | Estado | Cobertura efectiva / limitación | Cédula y evidencia existentes | Conclusión por objeto | Horas efectivas | Fecha de actualización real |
|---|---|---|---|---|---|---|---|---|
| LC-ACC-01 | Omar Quispe Vargas | Alex David Tola Julián | Revisado | 20 casos (5 condiciones × 2 sistemas × 2 modos): credencial válida/inválida/inexistente, CM-01 y rotación de sesión en LAB-A y LAB-B | [LC-ACC-01](ACC/LC-ACC-01.md); [EV-ACC-01-001 a 008](ACC/evidencias/INDICE.md) | LAB-A V: deficiencia comprobada (elusión del login por inyección SQL, CM-01). LAB-A C y LAB-B V/C: conforme en la muestra | | 07/12/2026 |
| LC-ACC-02 | Omar Quispe Vargas | Alex David Tola Julián | Revisado | 38 casos (9 LAB-A + 10 LAB-B × 2 modos): pertenencia propio/ajeno, anónimo, inexistente, listas y excepciones | [LC-ACC-02](ACC/LC-ACC-02.md); [EV-ACC-02-001 a 007](ACC/evidencias/INDICE.md) | LAB-A V y LAB-B V: deficiencia comprobada (IDOR/BOLA, CM-02/VP-01). Modos C: conforme en la muestra | | 07/12/2026 |
| LC-ACC-03 | Omar Quispe Vargas | Alex David Tola Julián | Revisado | 8 casos: VP-02 (asignación de rol), VP-05 (paso con titular) y operación legítima del operador en LAB-B; perfil LAB-A × 2 modos | [LC-ACC-03](ACC/LC-ACC-03.md); [EV-ACC-03-001 a 006](ACC/evidencias/INDICE.md) | LAB-B V: deficiencia comprobada (VP-02 elevación de privilegio y VP-05 rol ajeno). LAB-B C y LAB-A V/C: conforme en la muestra | | 07/12/2026 |
| LC-ACC-04 | Omar Quispe Vargas | Alex David Tola Julián | Revisado | 14 casos: CSRF (token ausente/inválido/válido), GET cambia correo (CM-05) y logout × 2 sistemas × 2 modos | [LC-ACC-04](ACC/LC-ACC-04.md); [EV-ACC-04-001 a 007](ACC/evidencias/INDICE.md) | LAB-A V y LAB-B V: deficiencia comprobada (mutación sin token CSRF; GET modifica correo en LAB-A). Cierre de sesión conforme. Modos C: conforme en la muestra | | 07/12/2026 |
| LC-ACC-05 | Omar Quispe Vargas | Alex David Tola Julián | Revisado | 16 casos: reportes, administración y eventos sin sesión, con rol no autorizado y con administrador × 2 sistemas × 2 modos | [LC-ACC-05](ACC/LC-ACC-05.md); [EV-ACC-05-001 a 007](ACC/evidencias/INDICE.md) | LAB-A V: deficiencia comprobada (reportes sin sesión, CM-07). Bitácora/administración y LAB-B: conforme en la muestra | | 07/12/2026 |
| LC-COD-01 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | 12 casos (6 entradas × 2 modos) en LAB-A y LAB-B; login LAB-A y precios/tarifas quedan en ACC-01 y COD-03 | [LC-COD-01](COD/LC-COD-01.md); [EV-COD-01-001 a 018](COD/evidencias/INDICE.md) | LAB-A V: deficiencia comprobada (búsqueda concatenada). LAB-A C y LAB-B V/C: conforme en la muestra | | 07/12/2026 |
| LC-COD-02 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | LAB-A, 3 reseñas × 2 modos y lectura del DOM; LAB-B no aplica (sin reseñas) | [LC-COD-02](COD/LC-COD-02.md); [EV-COD-02-001 a 006](COD/evidencias/INDICE.md) | LAB-A V: deficiencia comprobada (XSS almacenado, se ejecutó el marcador). LAB-A C: conforme en la muestra | | 07/12/2026 |
| LC-COD-03 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | LAB-A producto 4 y LAB-B vehículo 201; operación legítima y alterada (1 centavo) × 2 modos | [LC-COD-03](COD/LC-COD-03.md); [EV-COD-03-001 a 007](COD/evidencias/INDICE.md) | LAB-A V y LAB-B V: deficiencia comprobada (importe fijado por el cliente). LAB-A C y LAB-B C: conforme en la muestra | | 07/12/2026 |
| LC-COD-04 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | CSV solo LAB-B (LAB-A no exporta CSV); 3 errores por sistema × 2 modos; CSV leído como texto, sin abrir en hoja de cálculo | [LC-COD-04](COD/LC-COD-04.md); [EV-COD-04-001 a 011](COD/evidencias/INDICE.md) | LAB-B V: deficiencia (CSV sin neutralizar). LAB-A V y LAB-B V: deficiencia (mensaje interno de error). Modo C: conforme en la muestra | | 07/12/2026 |
| LC-COD-05 | José Luis Quispe Vargas | Amílcar Quispe Santos | En ejecución | Parcial: 6 diferencias D1–D6 de COD-01 a 04 con nueva prueba en V y C; faltan los demás dominios y los códigos H/RT | [LC-COD-05](COD/LC-COD-05.md); [EV-COD-05-001 a 003](COD/evidencias/INDICE.md) | Modo C: D1–D6 corregidas en la cobertura. Manual: 3 reglas con respaldo, 2 nuevas y 1 ampliación propuestas | | 07/12/2026 |
| LC-SUM-01 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-SUM-02 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-SUM-03 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-SUM-04 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-SUM-05 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
<<<<<<< HEAD
| LC-DAT-01 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-A y LAB-B, ambos modos; 4 bases, 24 tablas, 18 FK, 43 ensayos por base | Cédula Word/PDF y evidencias del dominio DAT | Sin hallazgo; ausencia de unicidad de event_id en vulnerable es intencional (VP-04) | | 07/12/2026 |
| LC-DAT-02 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-A y LAB-B, ambos modos; 20 casos dirigidos | Cédula Word/PDF y evidencias del dominio DAT | 20 resultados coinciden con lo previsto; desviación CM-04 en vulnerable, referida a LC-COD-03 | | 07/12/2026 |
| LC-DAT-03 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-B, ambos modos; 6 solicitudes HTTP y 2 ensayos SQL por modo | Cédula Word/PDF y evidencias del dominio DAT | Vulnerable: 4 cargos adicionales sobre E1; corregido: sin cargos adicionales. Propuesta DAT-H01 sin validar. No se probó concurrencia | | 07/12/2026 |
| LC-DAT-04 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-A y LAB-B, ambos modos; 4 copias con integridad ok | Cédula Word/PDF y evidencias del dominio DAT | 24 conteos y 16 totales iguales al original; copias en destino aislado | | 07/12/2026 |
| LC-DAT-05 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-A y LAB-B, ambos modos; 25 registros de la prueba | Cédula Word/PDF y evidencias del dominio DAT | Restauración conciliada en tres estados; tiempos medidos en destino aislado | | 07/12/2026 |
| LC-INF-01 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-02 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-03 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-04 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-05 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
=======
| LC-DAT-01 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-DAT-02 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-DAT-03 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-DAT-04 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-DAT-05 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-INF-01 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 4 procesos × 5 vías de acceso (20 casos) + 4 casos de activación; instalación nativa. Compose no ejecutado (Docker detenido) | [LC-INF-01](INF/LC-INF-01.md); EV-INF-01-001 a 003 en [INDICE](INF/evidencias/INDICE.md) | LAB-A V/C y LAB-B V/C: conforme en la muestra (solo 127.0.0.1; Host ajeno 403; modo vulnerable exige activación) | | 07/12/2026 |
| LC-INF-02 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 98 GET (LAB-A 27 y LAB-B 23 rutas por modo, incluye `../`, codificadas y byte nulo) + contraste con código; solo GET | [LC-INF-02](INF/LC-INF-02.md); EV-INF-02-001 a 003 en [INDICE](INF/evidencias/INDICE.md) | LAB-A V/C y LAB-B V/C: conforme en la muestra (0 contenido privado servido). Sesiones de LAB-B en memoria: no aplica | | 07/12/2026 |
| LC-INF-03 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 8 respuestas de cabeceras, 4 `/api/debug`, 4 errores, 4 versión/TRACE, 2 flujos UI con CSP. CSRF de VP-08 en LC-ACC-04 | [LC-INF-03](INF/LC-INF-03.md); EV-INF-03-001 a 007 en [INDICE](INF/evidencias/INDICE.md); original en custodia restringida | LAB-A V: deficiencia comprobada (CM-06, CM-08). LAB-B V: deficiencia comprobada (VP-07, VP-08 cabeceras). LAB-A C y LAB-B C: conforme en la muestra (LAB-A C con `X-Powered-By`, propuesta P-INF-03) | | 07/12/2026 |
| LC-INF-04 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 4 instancias; versiones, proceso, modo efectivo, ACL de `runtime/`, 1 escritura por sistema en V con contraste en C. Compose solo revisión estática | [LC-INF-04](INF/LC-INF-04.md); EV-INF-04-001 a 004 en [INDICE](INF/evidencias/INDICE.md) | LAB-A y LAB-B V/C: conforme en la muestra (separación efectiva). Diferencia documentada de versiones Node/PHP. Compose: no evaluado por limitación | | 07/12/2026 |
| LC-INF-05 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 28 archivos de `dist/` contra lo publicado; 18 rutas privadas; cabeceras en vivo de ketanolab.vercel.app | [LC-INF-05](INF/LC-INF-05.md); EV-INF-05-001 a 003 en [INDICE](INF/evidencias/INDICE.md) | Demostración Vercel: conforme en la muestra (28/28 coinciden; sin backend). Modos V/C: no aplicable justificado (no se publican). Observación: Node 26.x en Vercel vs. 24 declarado | | 07/12/2026 |
>>>>>>> omar/main
| LC-GOB-01 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-02 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-03 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-04 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-05 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |

## Registro de coordinación

| Fecha real | Autor | Decisión / bloqueo / cambio de alcance | Afectados | Soporte o acción y responsable |
|---|---|---|---|---|
| 07/12/2026 | Alex David Tola Julián | INF entregado a revisión con 3 propuestas de hallazgo sin correlativo (P-INF-01 depuración, P-INF-02 cabeceras, P-INF-03 versión PHP). Limitación: Docker detenido, Compose no evaluado. Independencia: el autor es titular de ketanolab-apps/Vercel y responsable de PA-001 a 007 | INF; HALLAZGOS | [Propuestas](INF/PROPUESTAS_HALLAZGO_INF.md). Omar: asignar H, responsable PA y revisor de RT |

Omar asigna correlativos de hallazgos y nuevas pruebas en la tabla siguiente al existir soporte. La reserva de un código no acredita validación ni cierre.

| Tipo y código H / RT | Objeto | Cédulas de origen | Autor | Archivo existente | Estado y revisor real |
|---|---|---|---|---|
| H-001 | LAB-A / vulnerable — elusión de login por inyección SQL (CM-01) | LC-ACC-01; relaciona LC-COD-01 (misma causa) | Omar Quispe Vargas | [H-001](HALLAZGOS/H-001.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-002 | LAB-A y LAB-B / vulnerable — ausencia de pertenencia por ID (IDOR/BOLA, CM-02/VP-01) | LC-ACC-02 | Omar Quispe Vargas | [H-002](HALLAZGOS/H-002.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-003 | LAB-B / vulnerable — elevación de privilegio por asignación masiva de rol (VP-02) | LC-ACC-03 | Omar Quispe Vargas | [H-003](HALLAZGOS/H-003.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-004 | LAB-B / vulnerable — titular ejecuta operación de operador (VP-05) | LC-ACC-03 | Omar Quispe Vargas | [H-004](HALLAZGOS/H-004.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-005 | LAB-A y LAB-B / vulnerable — mutaciones sin verificación de token CSRF | LC-ACC-04 | Omar Quispe Vargas | [H-005](HALLAZGOS/H-005.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-006 | LAB-A / vulnerable — cambio de estado por GET (correo por navegación, CM-05) | LC-ACC-04 | Omar Quispe Vargas | [H-006](HALLAZGOS/H-006.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-007 | LAB-A / vulnerable — exposición de reportes sin autenticación (CM-07) | LC-ACC-05 | Omar Quispe Vargas | [H-007](HALLAZGOS/H-007.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |

[Guía de ejecución](00_GUIA_FASE_3.md) · [Equipo](../../02_EQUIPO/README.md)
| LC-DAT-01 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-A y LAB-B, ambos modos; 4 bases, 24 tablas, 18 FK, 43 ensayos por base | Cédula Word/PDF y evidencias del dominio DAT | Sin hallazgo; ausencia de unicidad de event_id en vulnerable es intencional (VP-04) | | 07/12/2026 |
| LC-DAT-02 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-A y LAB-B, ambos modos; 20 casos dirigidos | Cédula Word/PDF y evidencias del dominio DAT | 20 resultados coinciden con lo previsto; desviación CM-04 en vulnerable, referida a LC-COD-03 | | 07/12/2026 |
| LC-DAT-03 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-B, ambos modos; 6 solicitudes HTTP y 2 ensayos SQL por modo | Cédula Word/PDF y evidencias del dominio DAT | Vulnerable: 4 cargos adicionales sobre E1; corregido: sin cargos adicionales. Propuesta DAT-H01 sin validar. No se probó concurrencia | | 07/12/2026 |
| LC-DAT-04 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-A y LAB-B, ambos modos; 4 copias con integridad ok | Cédula Word/PDF y evidencias del dominio DAT | 24 conteos y 16 totales iguales al original; copias en destino aislado | | 07/12/2026 |
| LC-DAT-05 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Ejecución técnica terminada; pendiente de entrega al revisor | LAB-A y LAB-B, ambos modos; 25 registros de la prueba | Cédula Word/PDF y evidencias del dominio DAT | Restauración conciliada en tres estados; tiempos medidos en destino aislado | | 07/12/2026 |
| LC-DAT-01 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-DAT-02 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-DAT-03 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-DAT-04 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-DAT-05 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-INF-01 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-02 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-03 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-04 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-05 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-INF-01 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 4 procesos × 5 vías de acceso (20 casos) + 4 casos de activación; instalación nativa. Compose no ejecutado (Docker detenido) | [LC-INF-01](INF/LC-INF-01.md); EV-INF-01-001 a 003 en [INDICE](INF/evidencias/INDICE.md) | LAB-A V/C y LAB-B V/C: conforme en la muestra (solo 127.0.0.1; Host ajeno 403; modo vulnerable exige activación) | | 07/12/2026 |
| LC-INF-02 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 98 GET (LAB-A 27 y LAB-B 23 rutas por modo, incluye `../`, codificadas y byte nulo) + contraste con código; solo GET | [LC-INF-02](INF/LC-INF-02.md); EV-INF-02-001 a 003 en [INDICE](INF/evidencias/INDICE.md) | LAB-A V/C y LAB-B V/C: conforme en la muestra (0 contenido privado servido). Sesiones de LAB-B en memoria: no aplica | | 07/12/2026 |
| LC-INF-03 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 8 respuestas de cabeceras, 4 `/api/debug`, 4 errores, 4 versión/TRACE, 2 flujos UI con CSP. CSRF de VP-08 en LC-ACC-04 | [LC-INF-03](INF/LC-INF-03.md); EV-INF-03-001 a 007 en [INDICE](INF/evidencias/INDICE.md); original en custodia restringida | LAB-A V: deficiencia comprobada (CM-06, CM-08). LAB-B V: deficiencia comprobada (VP-07, VP-08 cabeceras). LAB-A C y LAB-B C: conforme en la muestra (LAB-A C con `X-Powered-By`, propuesta P-INF-03) | | 07/12/2026 |
| LC-INF-04 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 4 instancias; versiones, proceso, modo efectivo, ACL de `runtime/`, 1 escritura por sistema en V con contraste en C. Compose solo revisión estática | [LC-INF-04](INF/LC-INF-04.md); EV-INF-04-001 a 004 en [INDICE](INF/evidencias/INDICE.md) | LAB-A y LAB-B V/C: conforme en la muestra (separación efectiva). Diferencia documentada de versiones Node/PHP. Compose: no evaluado por limitación | | 07/12/2026 |
| LC-INF-05 | Alex David Tola Julián | Omar Quispe Vargas | En revisión | 28 archivos de `dist/` contra lo publicado; 18 rutas privadas; cabeceras en vivo de ketanolab.vercel.app | [LC-INF-05](INF/LC-INF-05.md); EV-INF-05-001 a 003 en [INDICE](INF/evidencias/INDICE.md) | Demostración Vercel: conforme en la muestra (28/28 coinciden; sin backend). Modos V/C: no aplicable justificado (no se publican). Observación: Node 26.x en Vercel vs. 24 declarado | | 07/12/2026 |
| LC-GOB-01 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-02 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-03 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-04 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-05 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |

## Registro de coordinación

| Fecha real | Autor | Decisión / bloqueo / cambio de alcance | Afectados | Soporte o acción y responsable |
|---|---|---|---|---|
| 07/12/2026 | Alex David Tola Julián | INF entregado a revisión con 3 propuestas de hallazgo sin correlativo (P-INF-01 depuración, P-INF-02 cabeceras, P-INF-03 versión PHP). Limitación: Docker detenido, Compose no evaluado. Independencia: el autor es titular de ketanolab-apps/Vercel y responsable de PA-001 a 007 | INF; HALLAZGOS | [Propuestas](INF/PROPUESTAS_HALLAZGO_INF.md). Omar: asignar H, responsable PA y revisor de RT |

Omar asigna correlativos de hallazgos y nuevas pruebas en la tabla siguiente al existir soporte. La reserva de un código no acredita validación ni cierre.

| Tipo y código H / RT | Objeto | Cédulas de origen | Autor | Archivo existente | Estado y revisor real |
|---|---|---|---|---|
| H-001 | LAB-A / vulnerable — elusión de login por inyección SQL (CM-01) | LC-ACC-01; relaciona LC-COD-01 (misma causa) | Omar Quispe Vargas | [H-001](HALLAZGOS/H-001.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-002 | LAB-A y LAB-B / vulnerable — ausencia de pertenencia por ID (IDOR/BOLA, CM-02/VP-01) | LC-ACC-02 | Omar Quispe Vargas | [H-002](HALLAZGOS/H-002.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-003 | LAB-B / vulnerable — elevación de privilegio por asignación masiva de rol (VP-02) | LC-ACC-03 | Omar Quispe Vargas | [H-003](HALLAZGOS/H-003.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-004 | LAB-B / vulnerable — titular ejecuta operación de operador (VP-05) | LC-ACC-03 | Omar Quispe Vargas | [H-004](HALLAZGOS/H-004.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-005 | LAB-A y LAB-B / vulnerable — mutaciones sin verificación de token CSRF | LC-ACC-04 | Omar Quispe Vargas | [H-005](HALLAZGOS/H-005.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-006 | LAB-A / vulnerable — cambio de estado por GET (correo por navegación, CM-05) | LC-ACC-04 | Omar Quispe Vargas | [H-006](HALLAZGOS/H-006.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |
| H-007 | LAB-A / vulnerable — exposición de reportes sin autenticación (CM-07) | LC-ACC-05 | Omar Quispe Vargas | [H-007](HALLAZGOS/H-007.md) | Validado (revisado por Alex David Tola Julián, 07/12/2026) |

[Guía de ejecución](00_GUIA_FASE_3.md) · [Equipo](../../02_EQUIPO/README.md)
