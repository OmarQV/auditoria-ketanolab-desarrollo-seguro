# EV-GOB-03-004 — Propuesta control de cambios

**Cédula:** LC-GOB-03  
**Corte documental:** 07/12/2026 (America/La_Paz)  
**Objeto:** LAB-A y LAB-B; baseline `93a673361d3a254faffdac4c8fd3999271635414`  
**Tipo:** Registro derivado de revisión documental

## PC-GOB-01 — Propuesta de regla para el Manual de Desarrollo Seguro

**Naturaleza:** diseño de mejora para el caso académico. Responsable propuesto de implementación: administrador del repositorio, con coordinación de Omar. No se presenta como política histórica vigente.

1. Registrar el cambio con objetivo, requisito, riesgo, sistemas afectados y responsable.
2. Desarrollarlo en rama de trabajo y referenciar el commit base. Mantener el modo vulnerable aislado del despliegue público.
3. Abrir un pull request con descripción, lista de archivos, pruebas reproducibles y efectos de seguridad.
4. Solicitar revisión a una persona que no sea autora del cambio. Si hay conflicto, reasignar el revisor.
5. Configurar, cuando sea viable, reglas de rama que requieran revisión y comprobaciones exitosas antes de integrar. Verificar que los permisos y excepciones no permitan eludir el control sin registro.
6. Invalidar aprobaciones cuando cambie el contenido revisado, o exigir nueva revisión del SHA resultante.
7. Preservar resultados CI, resolución de observaciones, decisión, fecha e identificador del merge. Separar evidencia de revisión y evidencia de funcionamiento.
8. Para una corrección de seguridad, vincular riesgo, control, cédula, hallazgo y prueba posterior cuando existan; comparar datos equivalentes y una operación legítima.

## Comprobación propuesta de eficacia

Seleccionar un futuro cambio autorizado; verificar autor distinto del aprobador y aprobación correspondiente al SHA integrado; examinar ejecución CI y reglas efectivas; comprobar que una nueva modificación requiere reevaluación según la política adoptada. No se realiza ningún cambio ni intento de integración durante esta revisión documental.

Referencias: PL-06 C-12, PL-07 GOB-03, guía GOB y, como orientación complementaria de diseño, ISO/IEC 27002:2022 controles 8.32 (gestión de cambios) y 8.29 (pruebas de seguridad en desarrollo y aceptación).
