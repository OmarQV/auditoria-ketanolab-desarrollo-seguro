# EV-GOB-03-003 — Registro de revision independiente

**Cédula:** LC-GOB-03  
**Corte documental:** 07/12/2026 (America/La_Paz)  
**Objeto:** LAB-A y LAB-B; baseline `93a673361d3a254faffdac4c8fd3999271635414`  
**Tipo:** Registro derivado de revisión documental

## Matriz de aprobación

| Objeto | Autor/cuenta visible | Revisión esperada | Evidencia de aprobación observada | Evaluación |
|---|---|---|---|---|
| Baseline LAB-A y LAB-B `93a6733` | OmarQV | Identidad de revisor distinto, decisión y SHA revisado | No localizada en las páginas públicas examinadas | No evaluado por limitación en aprobación efectiva |
| Antecedentes `1e6380b`, `57940d7` | Alex-David-Tola-Julian | Registro independiente si forma parte del proceso histórico | No localizado; fuera de la muestra de funcionamiento de los dos laboratorios | Contexto histórico |
| PR técnico #1, tres commits DAT | JHAMILCALI | Revisión de un tercero antes de integrar | PR abierto; apartado de revisores sin revisiones | D: revisión no registrada al corte; no equivale a integración indebida |
| CI del baseline | Configuración incorporada al baseline | Resultados asociados al SHA más aprobación humana | Definición de CI en F13; no se inspeccionaron ejecuciones ni reglas de protección | V: diseño automatizado; aprobación humana no acreditada |

El PR DAT declara pruebas y verificación de evidencias realizadas por su autor, y que la revisión independiente aún no ocurrió. Dichas declaraciones no son una decisión de aprobación de GOB. El mensaje del bot de Vercel concierne a autorización de despliegue, no a aprobación de cambios.

## Independencia

La guía F01 asigna a Jose Luis Gutierrez Morales revisar DAT y a Jhamil Calixto Mamani Quea revisar GOB. Antes de aprobar debe confirmarse que el revisor no preparó el componente o papel específico. No hay evidencia de autoaprobación en la muestra consultada; tampoco hay evidencia suficiente para certificar que el mecanismo la impide. Si existe conflicto por revisar evidencia de su propia contribución, corresponde a Omar reasignar esa parte de la revisión.

## Datos exigibles para cerrar una revisión

SHA completo y alcance; identidad del autor; identidad del revisor distinto; fecha efectiva; decisión; observaciones; resolución; comprobaciones asociadas al mismo SHA. La confirmación de un revisor debe provenir de un registro real, no de este papel de trabajo.

Fuentes: F01, F07, F11, F12, F13.
