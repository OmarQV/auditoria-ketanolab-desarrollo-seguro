# Control de ejecución de la fase 3

Este registro comienza con los treinta procedimientos **Por iniciar**; no acredita pruebas realizadas. El responsable actualiza su dominio con hechos y referencias existentes. Al crear una cédula, escribir su ruta o enlace y una conclusión por sistema aplicable. No enlazar archivos aún inexistentes.

Estados: Por iniciar → En ejecución → En revisión → Con observaciones / Revisado. Cuando una limitación impide completar, registrar **Limitado**, su causa y cobertura alcanzada. El estado operativo es distinto de la conclusión técnica (conforme, deficiencia, no aplicable o no evaluado).

| Papel | Responsable | Revisor | Estado | Cobertura efectiva / limitación | Cédula y evidencia existentes | Conclusión por objeto | Horas efectivas | Fecha de actualización real |
|---|---|---|---|---|---|---|---|---|
| LC-ACC-01 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-ACC-02 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-ACC-03 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-ACC-04 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-ACC-05 | Omar Quispe Vargas | Alex David Tola Julián | Por iniciar | | | | | |
| LC-COD-01 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | 12 casos (6 entradas × 2 modos) en LAB-A y LAB-B; login LAB-A y precios/tarifas quedan en ACC-01 y COD-03 | [LC-COD-01](COD/LC-COD-01.md); [EV-COD-01-001 a 018](COD/evidencias/INDICE.md) | LAB-A V: deficiencia comprobada (búsqueda concatenada). LAB-A C y LAB-B V/C: conforme en la muestra | | 07/12/2026 |
| LC-COD-02 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | LAB-A, 3 reseñas × 2 modos y lectura del DOM; LAB-B no aplica (sin reseñas) | [LC-COD-02](COD/LC-COD-02.md); [EV-COD-02-001 a 006](COD/evidencias/INDICE.md) | LAB-A V: deficiencia comprobada (XSS almacenado, se ejecutó el marcador). LAB-A C: conforme en la muestra | | 07/12/2026 |
| LC-COD-03 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | LAB-A producto 4 y LAB-B vehículo 201; operación legítima y alterada (1 centavo) × 2 modos | [LC-COD-03](COD/LC-COD-03.md); [EV-COD-03-001 a 007](COD/evidencias/INDICE.md) | LAB-A V y LAB-B V: deficiencia comprobada (importe fijado por el cliente). LAB-A C y LAB-B C: conforme en la muestra | | 07/12/2026 |
| LC-COD-04 | José Luis Quispe Vargas | Amílcar Quispe Santos | En revisión | CSV solo LAB-B (LAB-A no exporta CSV); 3 errores por sistema × 2 modos; CSV leído como texto, sin abrir en hoja de cálculo | [LC-COD-04](COD/LC-COD-04.md); [EV-COD-04-001 a 011](COD/evidencias/INDICE.md) | LAB-B V: deficiencia (CSV sin neutralizar). LAB-A V y LAB-B V: deficiencia (mensaje interno de error). Modo C: conforme en la muestra | | 07/12/2026 |
| LC-COD-05 | José Luis Quispe Vargas | Amílcar Quispe Santos | En ejecución | Parcial: 6 diferencias D1–D6 de COD-01 a 04 con nueva prueba en V y C; faltan los demás dominios y los códigos H/RT | [LC-COD-05](COD/LC-COD-05.md); [EV-COD-05-001 a 003](COD/evidencias/INDICE.md) | Modo C: D1–D6 corregidas en la cobertura. Manual: 3 reglas con respaldo, 2 nuevas y 1 ampliación propuestas | | 07/12/2026 |
| LC-SUM-01 | Amílcar Quispe Santos | José Luis Quispe Vargas | En ejecución | LAB-A/B nativo: runtimes y SQLite identificados; Docker sin acceso al motor; no se iniciaron servidores | [LC-SUM-01](SUM/LC-SUM-01.md); [EV-SUM-01-001 a 002](SUM/evidencias/INDICE.md) | Nativo: conforme en la muestra; Docker/CI ejecutada: no evaluado por limitación | | 07/12/2026 |
| LC-SUM-02 | Amílcar Quispe Santos | José Luis Quispe Vargas | En ejecución | LAB-A/B: manifiestos, lockfile y rutas de carga revisados; sin paquetes npm/Composer de aplicación; CI/Docker solo declarativos | [LC-SUM-02](SUM/LC-SUM-02.md); [EV-SUM-02-001 a 003](SUM/evidencias/INDICE.md) | Nativo: conforme en la muestra; versiones transitivas de CI/Docker: no evaluadas | | 07/12/2026 |
| LC-SUM-03 | Amílcar Quispe Santos | José Luis Quispe Vargas | En ejecución | LAB-A/B nativo: avisos seleccionados contrastados con versiones y condiciones; no se probó explotabilidad | [LC-SUM-03](SUM/LC-SUM-03.md); [EV-SUM-03-001](SUM/evidencias/INDICE.md) | CVE-2026-126714 aplicable al componente PHP; explotabilidad de la aplicación sin determinar; otros avisos no aplicables a rutas observadas | 0.18 | 07/12/2026 |
| LC-SUM-04 | Amílcar Quispe Santos | José Luis Quispe Vargas | En ejecución | LAB-A/B: exclusiones, configuración, datos y sesiones revisados; sin build, copia, restore ni despliegue ejecutados | [LC-SUM-04](SUM/LC-SUM-04.md); [EV-SUM-04-001](SUM/evidencias/INDICE.md) | Conforme en muestra para exclusiones/datos sintéticos; mejora pendiente de minimización de entorno; copias no evaluadas operativamente | 0.12 | 07/12/2026 |
| LC-SUM-05 | Amílcar Quispe Santos | José Luis Quispe Vargas | En ejecución | LAB-A/B: instalación desde clon limpio; check correcto; 44/44 pruebas aprobadas; preview de 28 archivos estáticos | [LC-SUM-05](SUM/LC-SUM-05.md); [EV-SUM-05-001](SUM/evidencias/INDICE.md) | Reproducible en el host examinado; runtimes nativos no fijados por npm y Docker/despliegue no evaluados | 0.08 | 07/12/2026 |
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
|---|---|---|---|---|---|
| | | | | | |

[Guía de ejecución](00_GUIA_FASE_3.md) · [Equipo](../../02_EQUIPO/README.md)
