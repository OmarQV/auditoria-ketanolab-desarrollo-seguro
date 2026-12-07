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
| LC-GOB-01 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-02 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-03 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-04 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-GOB-05 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |

## Registro de coordinación

| Fecha real | Autor | Decisión / bloqueo / cambio de alcance | Afectados | Soporte o acción y responsable |
|---|---|---|---|---|
| | | | | |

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
