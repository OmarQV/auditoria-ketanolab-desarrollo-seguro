# Justificación de selección y alcance

**Cédula:** LC-GOB-02 · **Corte documental:** 07/12/2026 (Bolivia, UTC−4) · **Responsable asignado:** Jose Luis Gutierrez Morales.

## Selección GOB

Se aplica revisión censal a los 12 riesgos, 12 controles y 30 procedimientos porque su tamaño permite revisar toda la planificación y detectar relaciones ausentes. La comprobación de ejecución se circunscribe a los registros de control, referencias EV publicadas y resumen DAT disponibles al corte. No es muestreo estadístico ni repetición técnica.

| Dominio | Selección reportada / prevista | Fundamento y límite |
|---|---|---|
| ACC | Cuentas válidas e inválidas; titulares propios/ajenos; roles; sesión; reportes. Ambos modos. | Selección dirigida por R01/R02/R03/R07/R08. Los números de casos proceden del registro de ejecución; no se replicaron. |
| COD | Entradas, reseñas de A, producto y vehículo, CSV de B, errores y diferencias de código. | Pertinencia por R01/R04/R05/R08/R09. No extender una función ausente al otro sistema. COD-05 parcial. |
| DAT | Esquemas de 4 bases, operaciones dirigidas, eventos repetidos, copias y restauraciones. | R04/R06/R10. Ensayo secuencial y local; no mide concurrencia, interrupciones internas ni objetivos de recuperación. |
| SUM | Inventario, procedencia, avisos, exclusiones y reproducción. | Selección prevista para R11; no hay soporte de ejecución localizado. |
| INF | Puertos, archivos, cabeceras, variables, build estático. | Selección prevista para R08/R11; no hay soporte de ejecución localizado. |
| GOB | Todos los riesgos y procedimientos; referencias de ACC/COD/DAT y documentos locales GOB. | Selección censal de planificación; sin prueba local de software ni aprobación independiente. |

## Reglas de interpretación

- Una referencia EV existente acredita localización documental, no autenticidad o integridad verificada por GOB.
- Un resultado de modo corregido se limita a la muestra reportada y no acredita corrección en producción.
- La justificación específica de cada caso se contrasta con el papel de origen; cuando solo se dispone del resumen, no se certifica suficiencia de la selección.
- Los originales DAT permanecen fuera de Git según su índice. Su validación se realizará mediante revisión cruzada, no mediante esta matriz.
