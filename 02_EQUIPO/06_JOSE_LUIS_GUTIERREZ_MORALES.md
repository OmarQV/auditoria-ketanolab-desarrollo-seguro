# José Luis Gutiérrez Morales — Instrucciones de fase 3

| Asignación | Detalle |
|---|---|
| Función | Gobierno y documentación |
| Programa | GOB; cinco procedimientos LC-GOB-01 a LC-GOB-05 |
| Revisor asignado | Jhamil Calixto Mamani Quea |
| Presupuesto del encargo | 28 horas previstas; registrar aparte las horas efectivas |
| Carpeta de trabajo | `03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/GOB/` |

## Antes de empezar

Leer la [guía común de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md), [PL-07](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) y los [criterios PL-06](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-06_CONTROL_INTERNO.md). Confirmar alcance/autorización, commit real, instalación, cuentas sintéticas, muestra y punto de datos. Este archivo asigna trabajo; no acredita pruebas realizadas.

Comenzar por GOB-01/02; revisar cambios y custodia conforme lleguen evidencias. GOB-05 se completa con resultados y comunicaciones reales.

## Procedimientos individuales

### 1. LC-GOB-01 — Encargo y límites

Revisar PL-01/PL-11 y obtener de Omar el soporte efectivo del acuerdo. Conciliar objeto, autorización, exclusiones, responsables y commit con lo que cada integrante ejecutará. Registrar ausencia de soporte como limitación o diferencia documental, sin fabricar firmas ni extender permisos a producción.

**Criterio y cobertura de PL-07:** ENT y LAB; C-12. Relacionar objetivo, autorización, objetos, criterios y exclusiones con el trabajo asignado y el baseline.

**Soporte mínimo:** Alcance, fuentes y acuerdo recibido. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 2. LC-GOB-02 — Riesgos y cobertura

Construir una matriz con cada riesgo R01–R12, control C, procedimiento, responsable, cédula y evidencia recibida. Detectar vacíos y repeticiones y solicitar ampliación al responsable; distinguir cobertura prevista de ejecutada. Actualizar la matriz durante el trabajo, no marcar treinta pruebas realizadas por estar listadas.

**Criterio y cobertura de PL-07:** ENT y LAB; C-12. Vincular cada riesgo con control, prueba, responsable y evidencia; comprobar cobertura y justificación de selección.

**Soporte mínimo:** Matriz riesgo/control/programa. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 3. LC-GOB-03 — Cambios y revisión

Examinar el historial y los cambios de los casos seleccionados, autor y revisión documentada. Distinguir modo vulnerable/corregido del baseline de un cambio posterior, y comprobar independencia de revisión. No considerar un commit prueba de aprobación si no existe registro del revisor.

**Criterio y cobertura de PL-07:** A y B; C-12. Examinar commits, autoría y revisión; identificar versión anterior/corregida y evitar autoaprobación.

**Soporte mínimo:** Historial y registro del revisor. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 4. LC-GOB-04 — Custodia de evidencia

Revisar índices EV de los dominios, acceso al original y correspondencia entre huella, archivo y cédula. Seleccionar soportes de distintos autores y verificar referencias y saneamiento antes de publicación. No copiar certificados completos o cookies al repositorio para demostrar una falla de custodia.

**Criterio y cobertura de PL-07:** ENT y LAB; C-12. Revisar identificadores, hashes, acceso y conservación; comprobar que datos sensibles no se publican con el expediente.

**Soporte mínimo:** Índice, manifiesto y comprobación de custodia. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 5. LC-GOB-05 — Comunicación y acciones

Cuando existan resultados revisados, vincular hallazgo, respuesta recibida, acción, responsable/plazo acordados y regla del manual. Preparar la matriz de insumos para el informe y registrar entregas efectivas. Si aún no existen hallazgos o comentarios, conservar el estado parcial y completar el procedimiento al recibirlos.

**Criterio y cobertura de PL-07:** ENT y LAB; C-12. Relacionar hallazgos validados, comentarios y acciones con el informe y reglas del manual; revisar responsables y plazos.

**Soporte mínimo:** Matriz de entrega y referencias de resultados. Añadir versión, fecha real, caso/sistema/modo y código EV.

## Qué crear y dónde entregarlo

1. Copiar la [plantilla de cédula](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) al iniciar cada procedimiento en [tu dominio](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/GOB/README.md), con nombre `LC-GOB-01.md` y correlativos hasta 05. Una cédula puede contener varios casos por sistema y modo, con conclusiones separadas.
2. Guardar soportes publicables en `GOB/evidencias/` y completar su `INDICE.md` con la [plantilla de evidencias](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_INDICE_EVIDENCIAS.md). Identificar evidencia como `EV-GOB-01-001`, calcular SHA-256 y conservar originales restringidos bajo custodia.
3. Actualizar tus cinco filas del [control de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md): estado real, cobertura, limitación, referencia y horas efectivas. No marcar revisión antes de recibirla.
4. Proponer una [ficha de hallazgo](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/PLANTILLA_HALLAZGO.md) solo con deficiencia sustentada; pedir a Omar correlativo H. Si comparas una corrección, documentar [nueva prueba](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/REPRUEBAS/PLANTILLA_REPRUEBA.md) con datos equivalentes y una operación legítima.
5. Entregar tu rama o cambio documental a **Jhamil Calixto Mamani Quea**. Resolver observaciones y conservar registro de quién revisó, cuándo y qué comprobó.

## Coordinación y revisión que te corresponde

Mantener la matriz de cobertura y custodia con soportes aportados por los autores. Revisar el dominio DAT de Jhamil. Si implementaste el componente o preparaste el papel a revisar, informar a Omar para reasignar la revisión. No autoaprobarse.

## Cómo defender tu trabajo

Explicar en este orden: objetivo y riesgo; criterio concreto; muestra y selección; pasos ejecutados; evidencia que sustenta el resultado; conclusión por objeto; límite y corrección contrastada cuando exista. Cinco procedimientos no significan cinco hallazgos. Un control satisfactorio también se documenta; una prueba que no pudo realizarse conserva su limitación.

Antes de entregar, comprobar que otro integrante puede seguir tus pasos, abrir el soporte identificado y entender por qué concluiste. Para impresión usar Word/PDF carta con referencias rojas según la regla del cartapacio; este Markdown es la instrucción operativa.
