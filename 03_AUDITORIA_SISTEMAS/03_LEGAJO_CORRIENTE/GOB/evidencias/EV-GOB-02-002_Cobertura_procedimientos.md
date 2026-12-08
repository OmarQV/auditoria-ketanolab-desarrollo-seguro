# Cobertura de los 30 procedimientos

**Cédula:** LC-GOB-02 · **Corte documental:** 07/12/2026 (Bolivia, UTC−4) · **Responsable asignado:** Jose Luis Gutierrez Morales.

**Método:** cruce de PL-07 con CONTROL_EJECUCION de main y la entrega DAT del PR #1. La columna de selección describe la muestra reportada donde existe soporte y, en los demás casos, el objeto previsto. A/B = LAB-A/LAB-B; ENT = institucional. Los enlaces a las cédulas e índices se encuentran en EV-GOB-02-005.

| Papel | Materia | Objeto | Control PL-06 | Riesgo relacionado | Responsable | Estado en main | Disponibilidad | Muestra / objeto | Soporte declarado | Resultado o límite |
|---|---|---|---|---|---|---|---|---|---|---|
| LC-ACC-01 | Login y consultas | A/B | C-01, C-04 | R01, R07 | Omar Quispe Vargas | Revisado | main | 20 casos; CM-01 y sesión | EV-ACC-01-001 a 008 | A vulnerable: falla de autenticación; A corregido y B ambos modos: conforme en muestra |
| LC-ACC-02 | Pertenencia | A/B | C-02 | R02, R08 (relación complementaria) | Omar Quispe Vargas | Revisado | main | 38 casos de pertenencia | EV-ACC-02-001 a 007 | A/B vulnerable: acceso ajeno; corregido: conforme |
| LC-ACC-03 | Privilegios | A/B | C-03 | R03 | Omar Quispe Vargas | Revisado | main | 8 casos; VP-02 y VP-05 | EV-ACC-03-001 a 006 | B vulnerable: dos desviaciones; B corregido y A ambos modos: conforme |
| LC-ACC-04 | CSRF y logout | A/B | C-04 | R07 | Omar Quispe Vargas | Revisado | main | 14 casos; CM-05, mutaciones y cierre | EV-ACC-04-001 a 007 | A/B vulnerable: mutaciones sin token; A también GET; corregido: conforme |
| LC-ACC-05 | Reportes y bitácora | A/B | C-02, C-10 | R08 | Omar Quispe Vargas | Revisado | main | 16 casos de sesión y roles | EV-ACC-05-001 a 007 | A vulnerable: reportes sin sesión; resto conforme en muestra |
| LC-COD-01 | Entradas y persistencia | A/B | C-01, C-05 | R01, R04 (complementaria) | José Luis Quispe Vargas | En revisión | main | 12 casos; login y precio remitidos a ACC-01/COD-03 | EV-COD-01-001 a 018 | A vulnerable: búsqueda concatenada; restantes conformes en muestra |
| LC-COD-02 | Reseñas | A | C-06 | R05 | José Luis Quispe Vargas | En revisión | main | 3 reseñas por modo; DOM | EV-COD-02-001 a 006 | A vulnerable: ejecución de contenido; corregido: conforme; B no aplica |
| LC-COD-03 | Precios y tarifas | A/B | C-05 | R04 | José Luis Quispe Vargas | En revisión | main | Producto 4 y vehículo 201; operación normal/alterada por modo | EV-COD-03-001 a 007 | A/B vulnerable: importe del cliente; corregido: conforme |
| LC-COD-04 | CSV y errores | A/B | C-07, C-10 | R08, R09 | José Luis Quispe Vargas | En revisión | main | CSV B; errores A/B | EV-COD-04-001 a 011 | B vulnerable: CSV sin neutralizar; A/B vulnerable: error interno; corregido conforme |
| LC-COD-05 | Correcciones y manual | A/B | C-12 | R12 (complementaria) | José Luis Quispe Vargas | En ejecución | main | 6 diferencias de COD-01 a 04 | EV-COD-05-001 a 003 | Cobertura parcial; faltan otros dominios y H/RT |
| LC-SUM-01 | Inventario técnico | A/B | C-11 | R11 | Amílcar Quispe Santos | Por iniciar | Sin soporte de ejecución localizado | Versiones y componentes | — | Sin resultado publicado en main |
| LC-SUM-02 | Dependencias y origen | A/B | C-11 | R11 | Amílcar Quispe Santos | Por iniciar | Sin soporte de ejecución localizado | Lockfile y procedencia | — | Sin resultado publicado en main |
| LC-SUM-03 | Avisos aplicables | A/B | C-11 | R11 | Amílcar Quispe Santos | Por iniciar | Sin soporte de ejecución localizado | Versiones frente a avisos | — | Sin resultado publicado en main |
| LC-SUM-04 | Datos y configuración | A/B | C-10, C-11 | R11 | Amílcar Quispe Santos | Por iniciar | Sin soporte de ejecución localizado | Exclusiones y separación | — | Sin resultado publicado en main |
| LC-SUM-05 | Reproducibilidad | A/B | C-12 | R11 | Amílcar Quispe Santos | Por iniciar | Sin soporte de ejecución localizado | Instalación limpia y manifiesto | — | Sin resultado publicado en main |
| LC-DAT-01 | Esquema e integridad | A/B | C-09 | R10 (complementaria) | Jhamil Calixto Mamani Quea | Por iniciar | PR #1; sin revisión independiente | 4 bases; 24 tablas; pruebas de restricciones | LC-DAT-01_REGISTRO_EVIDENCIA.csv | Estructura examinada; falta unicidad en B vulnerable; alcance estructural |
| LC-DAT-02 | Conciliación | A/B | C-05, C-09 | R04, R10 (complementaria) | Jhamil Calixto Mamani Quea | Por iniciar | PR #1; sin revisión independiente | 20 casos dirigidos por modo en conjunto | LC-DAT-02_REGISTRO_EVIDENCIA.csv | Conciliación reportada; CM-04 se remite a COD-03; sin concurrencia |
| LC-DAT-03 | Cargo único | B | C-08 | R06 | Jhamil Calixto Mamani Quea | Por iniciar | PR #1; sin revisión independiente | 6 solicitudes HTTP por modo y pruebas SQL | LC-DAT-03_REGISTRO_EVIDENCIA.csv | B vulnerable: cargos repetidos; corregido: sin extras en ensayo secuencial |
| LC-DAT-04 | Copia consistente | A/B | C-09 | R10 | Jhamil Calixto Mamani Quea | Por iniciar | PR #1; sin revisión independiente | 4 copias; 24 conteos; 16 totales | LC-DAT-04_REGISTRO_EVIDENCIA.csv | Coincidencia reportada; copia local con servicios detenidos |
| LC-DAT-05 | Restauración | A/B | C-09 | R10 | Jhamil Calixto Mamani Quea | Por iniciar | PR #1; sin revisión independiente | 25 registros; conciliación en tres estados | LC-DAT-05_REGISTRO_EVIDENCIA.csv | Recuperación reportada; sin objetivo RTO/RPO acordado |
| LC-INF-01 | Escucha y exposición | A/B | C-10 | R11 | Alex David Tola Julián | Por iniciar | Sin soporte de ejecución localizado | Procesos, interfaces y puertos | — | Sin resultado publicado en main |
| LC-INF-02 | Raíces y privados | A/B | C-10 | R11 | Alex David Tola Julián | Por iniciar | Sin soporte de ejecución localizado | Raíz estática y rutas | — | Sin resultado publicado en main |
| LC-INF-03 | Depuración y cabeceras | A/B | C-10 | R08, R11 | Alex David Tola Julián | Por iniciar | Sin soporte de ejecución localizado | Debug y cabeceras | — | Sin resultado publicado en main |
| LC-INF-04 | Configuración | A/B | C-10, C-11 | R11 | Alex David Tola Julián | Por iniciar | Sin soporte de ejecución localizado | Variables y separación | — | Sin resultado publicado en main |
| LC-INF-05 | Demostración pública | Demo estática | C-10 | R11 | Alex David Tola Julián | Por iniciar | Sin soporte de ejecución localizado | Build y exclusiones | — | Sin resultado publicado en main |
| LC-GOB-01 | Encargo y límites | ENT/LAB | C-12 | R12 | Jose Luis Gutierrez Morales | Por iniciar | Paquete local no integrado | Alcance, fuentes y acuerdo | EV-GOB-01-001 a 007 (paquete local) | Cédula local; respaldo efectivo no acreditado |
| LC-GOB-02 | Riesgos y cobertura | ENT/LAB | C-12 | R12 | Jose Luis Gutierrez Morales | Por iniciar | Paquete local no integrado | 12 riesgos, 12 controles, 30 procedimientos | EV-GOB-02-001 a 005 (este paquete) | Planificación trazada; ejecución parcial |
| LC-GOB-03 | Cambios y revisión | A/B | C-12 | R12 | Jose Luis Gutierrez Morales | Por iniciar | Sin soporte de ejecución localizado | Historial y revisión independiente | — | Sin resultado publicado en main |
| LC-GOB-04 | Custodia | ENT/LAB | C-12 | R12 | Jose Luis Gutierrez Morales | Por iniciar | Sin soporte de ejecución localizado | Índice, huellas y custodia | — | Sin resultado publicado en main |
| LC-GOB-05 | Comunicación | ENT/LAB | C-12 | R12 | Jose Luis Gutierrez Morales | Por iniciar | Sin soporte de ejecución localizado | Hallazgos, responsables y acciones | — | Sin resultado publicado en main |

## Recuento sin doble contabilización

| Estado en main | Cantidad | % |
|---|---|---|
| Revisado | 5 | 16,67 |
| En revisión | 4 | 13,33 |
| En ejecución | 1 | 3,33 |
| Por iniciar | 20 | 66,67 |
| Total | 30 | 100,00 |

- 10/30 con resultados registrados en main (33,33 %), de los cuales uno es parcial.
- 5/30 adicionales con entrega DAT en PR #1 (16,67 %), no integrados ni aprobados.
- 15/30 con resultados reportados en main o PR (50 %); no equivale a 15 procedimientos concluidos. Los dos papeles GOB locales se registran aparte, sin alterar el corte publicado.
- 5/30 revisados según main (16,67 %); esta revisión documental no certifica esa revisión ajena.
- 15/30 sin resultados reportados en main/PR DAT; dos cuentan con elaboración local GOB-01/02.

Fuente: PL-07, CONTROL_EJECUCION (main y rama DAT), REVISION_COBERTURA de DAT. La rama DAT no sustituye el registro de main para ACC/COD.
