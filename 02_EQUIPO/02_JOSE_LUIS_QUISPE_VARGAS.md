# José Luis Quispe Vargas — Instrucciones de fase 3

| Asignación | Detalle |
|---|---|
| Función | Código y aplicación |
| Programa | COD; cinco procedimientos LC-COD-01 a LC-COD-05 |
| Revisor asignado | Amílcar Quispe Santos |
| Presupuesto del encargo | 36 horas previstas; registrar aparte las horas efectivas |
| Carpeta de trabajo | `03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/COD/` |

## Antes de empezar

Leer la [guía común de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md), [PL-07](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) y los [criterios PL-06](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-06_CONTROL_INTERNO.md). Confirmar alcance/autorización, commit real, instalación, cuentas sintéticas, muestra y punto de datos. Este archivo asigna trabajo; no acredita pruebas realizadas.

Comenzar por COD-01/02. Para COD-05 recibir cédulas de los dominios; la comparación técnica puede comenzar con los propios resultados.

## Procedimientos individuales

### 1. LC-COD-01 — Entradas y persistencia

Elegir una entrada que llegue a persistencia en cada aplicación. Seguir ruta, función, validación y consulta hasta la base; anotar commit y localizadores. Comparar un dato legítimo con uno inválido y comprobar el resultado persistido, coordinando su lectura con Jhamil.

**Criterio y cobertura de PL-07:** A y B; C-01, C-05. Seguir una entrada desde API hasta consulta y dato persistido; revisar parametrización y validaciones con un caso controlado.

**Soporte mínimo:** Archivo, función, commit, entrada y respuesta. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 2. LC-COD-02 — Representación de reseñas

En LAB-A guardar una reseña de texto y otra con marca HTML inofensiva. Comparar almacenamiento, respuesta y representación DOM, y recargar para comprobar persistencia. Repetir en modo corregido; una etiqueta interpretada demuestra HTML no escapado, pero no atribuir ejecución de JavaScript sin comprobarla.

**Criterio y cobertura de PL-07:** A; C-06. Publicar una reseña de texto y otra con marca HTML inofensiva; recargar, observar el DOM y repetir en modo corregido.

**Soporte mínimo:** CM-03, texto guardado, captura y resultado de representación. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 3. LC-COD-03 — Precios y tarifas

Completar primero una compra y un paso legítimos. Alterar únicamente el precio o tarifa enviados por el cliente, conservando producto o categoría y demás condiciones; comparar importe autorizado, respuesta, pedido o movimiento. Repetir con datos equivalentes en modo corregido y coordinar la conciliación con Jhamil.

**Criterio y cobertura de PL-07:** A y B; C-05. Cambiar precio del carrito y tarifa de paso en la petición; comparar con el valor autorizado y su total persistido.

**Soporte mínimo:** CM-04/VP-03, petición y conciliación del importe. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 4. LC-COD-04 — CSV y errores

En LAB-B utilizar un nombre sintético con =1+1 y examinar el CSV exportado sin ejecutar fórmulas no controladas. Probar entradas inválidas pertinentes en ambas aplicaciones y registrar información técnica expuesta. No atribuir exportación CSV a LAB-A si esa función no existe.

**Criterio y cobertura de PL-07:** A y B; C-07, C-10. Exportar el nombre de prueba =1+1 y revisar su neutralización; provocar una entrada inválida y examinar el mensaje.

**Soporte mínimo:** VP-06, CSV identificado y respuestas de error. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 5. LC-COD-05 — Correcciones y manual

Una vez recibidos los resultados de los dominios, identificar la corrección concreta de cada caso que se use para el manual y contrastarla con evidencia. Reunir regla, criterio, archivo/función, papel y resultado de nueva prueba. Empezar por los propios casos, sin presentar el manual consolidado o su aprobación como terminados.

**Criterio y cobertura de PL-07:** A y B; C-12. Comparar la rama vulnerable con el control corregido; relacionar cada regla del manual con una prueba y su resultado.

**Soporte mínimo:** Diferencia de código, nueva prueba y regla trazable. Añadir versión, fecha real, caso/sistema/modo y código EV.

## Qué crear y dónde entregarlo

1. Copiar la [plantilla de cédula](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) al iniciar cada procedimiento en [tu dominio](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/COD/README.md), con nombre `LC-COD-01.md` y correlativos hasta 05. Una cédula puede contener varios casos por sistema y modo, con conclusiones separadas.
2. Guardar soportes publicables en `COD/evidencias/` y completar su `INDICE.md` con la [plantilla de evidencias](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_INDICE_EVIDENCIAS.md). Identificar evidencia como `EV-COD-01-001`, calcular SHA-256 y conservar originales restringidos bajo custodia.
3. Actualizar tus cinco filas del [control de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md): estado real, cobertura, limitación, referencia y horas efectivas. No marcar revisión antes de recibirla.
4. Proponer una [ficha de hallazgo](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/PLANTILLA_HALLAZGO.md) solo con deficiencia sustentada; pedir a Omar correlativo H. Si comparas una corrección, documentar [nueva prueba](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/REPRUEBAS/PLANTILLA_REPRUEBA.md) con datos equivalentes y una operación legítima.
5. Entregar tu rama o cambio documental a **Amílcar Quispe Santos**. Resolver observaciones y conservar registro de quién revisó, cuándo y qué comprobó.

## Coordinación y revisión que te corresponde

Consolidar los aportes técnicos del Manual de Desarrollo Seguro con referencias a resultados revisados. Revisar el dominio SUM de Amílcar. Si implementaste el componente o preparaste el papel a revisar, informar a Omar para reasignar la revisión. No autoaprobarse.

## Cómo defender tu trabajo

Explicar en este orden: objetivo y riesgo; criterio concreto; muestra y selección; pasos ejecutados; evidencia que sustenta el resultado; conclusión por objeto; límite y corrección contrastada cuando exista. Cinco procedimientos no significan cinco hallazgos. Un control satisfactorio también se documenta; una prueba que no pudo realizarse conserva su limitación.

Antes de entregar, comprobar que otro integrante puede seguir tus pasos, abrir el soporte identificado y entender por qué concluiste. Para impresión usar Word/PDF carta con referencias rojas según la regla del cartapacio; este Markdown es la instrucción operativa.
