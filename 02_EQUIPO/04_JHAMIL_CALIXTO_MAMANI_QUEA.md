# Jhamil Calixto Mamani Quea — Instrucciones de fase 3

| Asignación | Detalle |
|---|---|
| Función | Datos y recuperación |
| Programa | DAT; cinco procedimientos LC-DAT-01 a LC-DAT-05 |
| Revisor asignado | José Luis Gutiérrez Morales |
| Presupuesto del encargo | 32 horas previstas; registrar aparte las horas efectivas |
| Carpeta de trabajo | `03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/DAT/` |

## Antes de empezar

Leer la [guía común de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md), [PL-07](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) y los [criterios PL-06](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-06_CONTROL_INTERNO.md). Confirmar alcance/autorización, commit real, instalación, cuentas sintéticas, muestra y punto de datos. Este archivo asigna trabajo; no acredita pruebas realizadas.

Comenzar por DAT-01/02; programar DAT-04/05 en instalación personal o ventana de restauración acordada.

## Procedimientos individuales

### 1. LC-DAT-01 — Esquemas e integridad

Identificar las dos bases de cada modo y sus esquemas. Relacionar tablas, claves, restricciones y representación de importes; seleccionar registros y operaciones inválidas controladas para comprobar integridad. Registrar consultas de lectura y estado inicial/final; no usar datos empresariales.

**Criterio y cobertura de PL-07:** A y B; C-09. Relacionar tablas, claves, restricciones y tipos de importe; contrastar registros de muestra y rechazos de valores inválidos.

**Soporte mínimo:** Esquema y comprobación de relaciones. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 2. LC-DAT-02 — Conciliación de operaciones

Seguir una compra de LAB-A desde petición hasta pedido, detalle y existencias. Seguir una recarga ficticia de LAB-B hasta saldo y movimiento; calcular los totales esperados y conciliar antes/después. Usar identificadores únicos por caso para no mezclar pruebas de Omar o José Luis Quispe.

**Criterio y cobertura de PL-07:** A y B; C-05, C-09. Seguir un pedido y una recarga desde solicitud hasta detalle, existencias, saldo y movimiento.

**Soporte mínimo:** Conciliación antes/después e identificadores. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 3. LC-DAT-03 — Cargo único de paso

En LAB-B seleccionar un vehículo y registrar un paso legítimo con operador. Repetir el mismo event_id y comprobar conteos, movimientos e importe; luego contrastar un evento conflictivo según la regla implementada. Repetir en modo corregido y demostrar el efecto real, no solo el código HTTP.

**Criterio y cobertura de PL-07:** B; C-08. Enviar dos veces el mismo evento con operador; comparar número de pasos, movimientos e importe; probar evento conflictivo.

**Soporte mínimo:** VP-04, saldo inicial/final y conteos por event_id. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 4. LC-DAT-04 — Copia consistente

Identificar modo y estado del punto de copia. Utilizar el procedimiento de respaldo de la modalidad elegida, guardar manifiesto/huellas y comprobar integridad, conteos y totales. En ejecución nativa, el comando documentado es npm run backup -- --mode=vulnerable; las bases Docker requieren su propio procedimiento.

**Criterio y cobertura de PL-07:** A y B; C-09. Generar copia identificada; conservar hash e integridad; registrar conteos y totales en el punto de copia.

**Soporte mínimo:** Copia, manifiesto, integridad y totales. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 5. LC-DAT-05 — Restauración y aceptación

En instalación personal o ventana acordada, preservar el estado de trabajo y detener los procesos del destino. Restaurar una copia identificada del mismo modo siguiendo la operación técnica; medir duración y comprobar integridad, conteos, saldos y operaciones. La apertura del login sola no acredita recuperación; no restablecer una base compartida durante capturas ajenas.

**Criterio y cobertura de PL-07:** A y B; C-09. Restaurar en destino de práctica con procesos detenidos; comprobar datos y operaciones; medir tiempo y diferencias.

**Soporte mínimo:** Prueba cronometrada, comparación y conclusión. Añadir versión, fecha real, caso/sistema/modo y código EV.

## Qué crear y dónde entregarlo

1. Copiar la [plantilla de cédula](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) al iniciar cada procedimiento en [tu dominio](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/DAT/README.md), con nombre `LC-DAT-01.md` y correlativos hasta 05. Una cédula puede contener varios casos por sistema y modo, con conclusiones separadas.
2. Guardar soportes publicables en `DAT/evidencias/` y completar su `INDICE.md` con la [plantilla de evidencias](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_INDICE_EVIDENCIAS.md). Identificar evidencia como `EV-DAT-01-001`, calcular SHA-256 y conservar originales restringidos bajo custodia.
3. Actualizar tus cinco filas del [control de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md): estado real, cobertura, limitación, referencia y horas efectivas. No marcar revisión antes de recibirla.
4. Proponer una [ficha de hallazgo](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/PLANTILLA_HALLAZGO.md) solo con deficiencia sustentada; pedir a Omar correlativo H. Si comparas una corrección, documentar [nueva prueba](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/REPRUEBAS/PLANTILLA_REPRUEBA.md) con datos equivalentes y una operación legítima.
5. Entregar tu rama o cambio documental a **José Luis Gutiérrez Morales**. Resolver observaciones y conservar registro de quién revisó, cuándo y qué comprobó.

## Coordinación y revisión que te corresponde

Entregar a los demás los identificadores y puntos de datos usados en cada prueba. Revisar el dominio GOB de José Luis Gutiérrez. Si implementaste el componente o preparaste el papel a revisar, informar a Omar para reasignar la revisión. No autoaprobarse.

## Cómo defender tu trabajo

Explicar en este orden: objetivo y riesgo; criterio concreto; muestra y selección; pasos ejecutados; evidencia que sustenta el resultado; conclusión por objeto; límite y corrección contrastada cuando exista. Cinco procedimientos no significan cinco hallazgos. Un control satisfactorio también se documenta; una prueba que no pudo realizarse conserva su limitación.

Antes de entregar, comprobar que otro integrante puede seguir tus pasos, abrir el soporte identificado y entender por qué concluiste. Para impresión usar Word/PDF carta con referencias rojas según la regla del cartapacio; este Markdown es la instrucción operativa.
