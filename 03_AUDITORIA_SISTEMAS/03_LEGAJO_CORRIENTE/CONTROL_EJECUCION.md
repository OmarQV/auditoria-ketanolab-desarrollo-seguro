# Control de ejecución de la fase 3

Este registro comienza con los treinta procedimientos **Por iniciar**; no acredita pruebas realizadas. El responsable actualiza su dominio con hechos y referencias existentes. Al crear una cédula, escribir su ruta o enlace y una conclusión por sistema aplicable. No enlazar archivos aún inexistentes.

Estados: Por iniciar → En ejecución → En revisión → Con observaciones / Revisado. Cuando una limitación impide completar, registrar **Limitado**, su causa y cobertura alcanzada. El estado operativo es distinto de la conclusión técnica (conforme, deficiencia, no aplicable o no evaluado).

| Papel | Responsable | Revisor | Estado | Cobertura efectiva / limitación | Cédula y evidencia existentes | Conclusión por objeto | Horas efectivas | Fecha de actualización real |
|---|---|---|---|---|---|---|---|---|
| LC-1/1 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-1/2 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-1/3 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-1/4 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-1/5 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-COD-01 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | 12 casos (6 entradas × 2 modos) en LAB-A y LAB-B; login LAB-A y precios/tarifas quedan en LC-1/1 y LC-COD-03. Ampliación: captura visual de A-01 en ambos modos | [LC-COD-01](COD/LC-COD-01.md); [EV-001 a EV-020](COD/evidencias/INDICE.md) | LAB-A V: deficiencia comprobada (búsqueda concatenada). LAB-A C y LAB-B V/C: conforme en la muestra | | 07/12/2026 |
| LC-COD-02 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | LAB-A, 3 reseñas × 2 modos y lectura del DOM; LAB-B no aplica (sin reseñas). Ampliación: captura visual del marcador ejecutado y del texto escapado | [LC-COD-02](COD/LC-COD-02.md); [EV-021 a EV-030](COD/evidencias/INDICE.md) | LAB-A V: deficiencia comprobada (XSS almacenado, se ejecutó el marcador). LAB-A C: conforme en la muestra | | 07/12/2026 |
| LC-COD-03 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | LAB-A producto 4 y LAB-B vehículo 201; operación legítima y alterada (1 centavo) × 2 modos. Ampliación: captura visual del importe persistido en ambos sistemas | [LC-COD-03](COD/LC-COD-03.md); [EV-031 a EV-041](COD/evidencias/INDICE.md) | LAB-A V y LAB-B V: deficiencia comprobada (importe fijado por el cliente). LAB-A C y LAB-B C: conforme en la muestra | | 07/12/2026 |
| LC-COD-04 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | CSV solo LAB-B (LAB-A no exporta CSV); 3 errores por sistema × 2 modos; CSV leído como texto, sin abrir en hoja de cálculo. Ampliación: captura visual del CSV y de los errores en ambos sistemas | [LC-COD-04](COD/LC-COD-04.md); [EV-042 a EV-061](COD/evidencias/INDICE.md) | LAB-B V: deficiencia (CSV sin neutralizar). LAB-A V y LAB-B V: deficiencia (mensaje interno de error). Modo C: conforme en la muestra | | 07/12/2026 |
| LC-COD-05 | José Luis Quispe Vargas | Amílcar Quispe Santos | En ejecución | Parcial: 6 diferencias D1–D6 de LC-COD-01 a LC-COD-04 con nueva prueba en V y C; faltan los demás dominios y los códigos H/RT | [LC-COD-05](COD/LC-COD-05.md); [EV-062 a EV-064](COD/evidencias/INDICE.md) | Modo C: D1–D6 corregidas en la cobertura. Manual: 3 reglas con respaldo, 2 nuevas y 1 ampliación propuestas | | 07/12/2026 |
| LC-3/1 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-3/2 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-3/3 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-3/4 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-3/5 | Amílcar Quispe Santos | José Luis Quispe Vargas | Por iniciar | | | | | |
| LC-4/1 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-4/2 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-4/3 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-4/4 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-4/5 | Jhamil Calixto Mamani Quea | José Luis Gutiérrez Morales | Por iniciar | | | | | |
| LC-5/1 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-5/2 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-5/3 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-5/4 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-5/5 | Alex David Tola Julián | Omar Quispe Vargas | Por iniciar | | | | | |
| LC-6/1 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-6/2 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-6/3 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-6/4 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |
| LC-6/5 | José Luis Gutiérrez Morales | Jhamil Calixto Mamani Quea | Por iniciar | | | | | |

## Registro de coordinación

| Fecha real | Autor | Decisión / bloqueo / cambio de alcance | Afectados | Soporte o acción y responsable |
|---|---|---|---|---|
| | | | | |

Omar asigna correlativos de hallazgos y nuevas pruebas en la tabla siguiente al existir soporte. La reserva de un código no acredita validación ni cierre.

| Tipo y código H / RT | Objeto | Cédulas de origen | Autor | Archivo existente | Estado y revisor real |
|---|---|---|---|---|---|
| | | | | | |

[Guía de ejecución](00_GUIA_FASE_3.md) · [Equipo](../../02_EQUIPO/README.md)
