# Omar Quispe Vargas — Instrucciones de fase 3

| Asignación | Detalle |
|---|---|
| Función | Identidades y accesos |
| Programa | ACC; cinco procedimientos LC-ACC-01 a LC-ACC-05 |
| Revisor asignado | Alex David Tola Julián |
| Presupuesto del encargo | 30 horas previstas; registrar aparte las horas efectivas |
| Carpeta de trabajo | `03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/` |

## Antes de empezar

Leer la [guía común de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md), [PL-07](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) y los [criterios PL-06](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-06_CONTROL_INTERNO.md). Confirmar alcance/autorización, commit real, instalación, cuentas sintéticas, muestra y punto de datos. Este archivo asigna trabajo; no acredita pruebas realizadas.

Comenzar por ACC-01/02 y preparar matriz de perfiles. Coordinar operaciones de datos con Jhamil y rutas/errores con Alex.

## Procedimientos individuales

### 1. LC-ACC-01 — Login y consultas

Ingresar con una cuenta válida y otra combinación inválida en cada sistema. Conservar método, respuesta y estado de sesión sin guardar su secreto. Examinar la consulta del login de LAB-A y realizar el caso CM-01 únicamente en el laboratorio; repetir la comparación pertinente en modo corregido.

**Criterio y cobertura de PL-07:** A y B; C-01, C-04. Contrastar credenciales correctas e incorrectas; revisar sesión y consulta; ensayar CM-01 sobre el login local.

**Soporte mínimo:** Solicitud, respuesta, sesión y referencia al código. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 2. LC-ACC-02 — Pertenencia de recursos

Usar las dos cuentas de titulares en sesiones separadas. Consultar primero un pedido o vehículo propio y luego el identificador de otro titular; verificar los identificadores efectivos del seed antes de usar 1001/1002 y 101/201. Registrar cuenta, pertenencia, respuesta y dato devuelto por cada modo.

**Criterio y cobertura de PL-07:** A y B; C-02. Usar dos titulares. Consultar pedido 1001/1002 y vehículos 101/201; comparar recurso propio y ajeno en ambos modos.

**Soporte mínimo:** Matriz cuenta/recurso y respuestas de CM-02/VP-01. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 3. LC-ACC-03 — Privilegios y operación

Preparar una matriz de permisos esperados para los roles realmente implementados. Probar la asignación de rol y el registro de un paso con titular frente a operador/administrador; contrastar la autorización en el servidor y el cambio persistido. No concluir solo por la visibilidad de un botón.

**Criterio y cobertura de PL-07:** A y B; C-03. Comparar comprador, titular, operador y administrador; intentar asignar un rol y registrar un paso desde un titular.

**Soporte mínimo:** Permisos esperados, VP-02/VP-05 y registro del cambio. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 4. LC-ACC-04 — CSRF y cierre de sesión

Registrar la operación legítima de modificación de perfil; comparar la misma operación con token válido, ausente o inválido cuando corresponda. Observar si un GET modifica datos; después cerrar sesión y repetir una consulta protegida. Anotar el estado antes/después y la invalidación real.

**Criterio y cobertura de PL-07:** A y B; C-04. Comparar mutaciones con/sin token; probar el cambio de correo por GET; cerrar sesión y repetir acceso protegido.

**Soporte mínimo:** CM-05, VP-08, estado inicial/final y respuesta posterior. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 5. LC-ACC-05 — Reportes y bitácora

Consultar reportes, administración y eventos con usuario sin sesión, titular/comprador y perfil autorizado. Guardar una matriz de acceso permitido/denegado y contenido observado por sistema. Contrastar el control de la ruta y los registros; compartir la evidencia de exposición con Alex para no duplicar el hallazgo.

**Criterio y cobertura de PL-07:** A y B; C-02, C-10. Consultar reportes, administración y eventos sin sesión y con cada rol pertinente; verificar denegación y contenido.

**Soporte mínimo:** CM-07, matriz de perfiles y consultas permitidas/denegadas. Añadir versión, fecha real, caso/sistema/modo y código EV.

## Qué crear y dónde entregarlo

1. Copiar la [plantilla de cédula](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) al iniciar cada procedimiento en [tu dominio](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/README.md), con nombre `LC-ACC-01.md` y correlativos hasta 05. Una cédula puede contener varios casos por sistema y modo, con conclusiones separadas.
2. Guardar soportes publicables en `ACC/evidencias/` y completar su `INDICE.md` con la [plantilla de evidencias](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_INDICE_EVIDENCIAS.md). Identificar evidencia como `EV-ACC-01-001`, calcular SHA-256 y conservar originales restringidos bajo custodia.
3. Actualizar tus cinco filas del [control de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md): estado real, cobertura, limitación, referencia y horas efectivas. No marcar revisión antes de recibirla.
4. Proponer una [ficha de hallazgo](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/PLANTILLA_HALLAZGO.md) solo con deficiencia sustentada; pedir a Omar correlativo H. Si comparas una corrección, documentar [nueva prueba](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/REPRUEBAS/PLANTILLA_REPRUEBA.md) con datos equivalentes y una operación legítima.
5. Entregar tu rama o cambio documental a **Alex David Tola Julián**. Resolver observaciones y conservar registro de quién revisó, cuándo y qué comprobó.

## Coordinación y revisión que te corresponde

Coordinar alcance y arranque del equipo; asignar correlativos H/RT compartidos y resolver duplicidades. Revisar el dominio INF de Alex, sin sustituir su autoría. Si implementaste el componente o preparaste el papel a revisar, informar a Omar para reasignar la revisión. No autoaprobarse.

## Cómo defender tu trabajo

Explicar en este orden: objetivo y riesgo; criterio concreto; muestra y selección; pasos ejecutados; evidencia que sustenta el resultado; conclusión por objeto; límite y corrección contrastada cuando exista. Cinco procedimientos no significan cinco hallazgos. Un control satisfactorio también se documenta; una prueba que no pudo realizarse conserva su limitación.

Antes de entregar, comprobar que otro integrante puede seguir tus pasos, abrir el soporte identificado y entender por qué concluiste. Para impresión usar Word/PDF carta con referencias rojas según la regla del cartapacio; este Markdown es la instrucción operativa.
