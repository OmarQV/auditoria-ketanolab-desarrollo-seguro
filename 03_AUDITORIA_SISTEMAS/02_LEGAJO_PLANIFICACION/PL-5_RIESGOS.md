# Matriz de riesgos de planificación

## Método de valoración

Probabilidad e impacto se califican de 1 a 5. La probabilidad considera exposición y condiciones del escenario; el impacto considera el proceso, datos y operaciones del alcance. El nivel es P × I: 1–4 bajo, 5–9 medio, 10–16 alto y 17–25 crítico.

La valoración previa orienta la cobertura y el esfuerzo. No constituye una conclusión sobre la efectividad de controles ni una estimación de pérdidas reales de la empresa.

| ID | Objeto | Escenario de riesgo | P | I | Nivel |
|---|---|---|---|---|---|
| R01 | A | Manipulación de consulta para eludir autenticación | 4 | 4 | 16 Alto |
| R02 | A y B | Consulta de pedidos o vehículos de otro titular | 4 | 4 | 16 Alto |
| R03 | B | Elevación de privilegio y operación de rol ajeno | 3 | 5 | 15 Alto |
| R04 | A y B | Precio o tarifa alterados por el cliente | 4 | 3 | 12 Alto |
| R05 | A | Ejecución de contenido no confiable en una reseña | 3 | 4 | 12 Alto |
| R06 | B | Repetición de evento con cargo duplicado | 4 | 3 | 12 Alto |
| R07 | A y B | Cambio de datos sin verificar la solicitud del usuario | 3 | 3 | 9 Medio |
| R08 | A y B | Exposición de reportes o información técnica | 3 | 3 | 9 Medio |
| R09 | B | Interpretación de una entrada como fórmula CSV | 3 | 2 | 6 Medio |
| R10 | A y B | Recuperación con datos inconsistentes o incompletos | 3 | 4 | 12 Alto |
| R11 | A y B | Ambiente o componente sin identificación verificable | 3 | 3 | 9 Medio |
| R12 | ENT y LAB | Resultado sin fuente, criterio o revisión trazable | 3 | 3 | 9 Medio |

## Respuesta de auditoría

| Riesgos | Control y cobertura | Programa |
|---|---|---|
| R01–R03 | Parametrización, pertenencia y privilegios | ACC-01/02/03 y LC-COD-01 |
| R04–R06 | Cálculo del servidor, salida segura y evento único | COD-02/03 y DAT-02/03 |
| R07–R09 | CSRF, reportes, depuración, cabeceras y exportación | ACC-04/05, LC-COD-04 e LC-5/3 |
| R10 | Copia consistente y restauración conciliada | DAT-04/05 |
| R11 | Inventario y configuración identificados | LC-3/1 a LC-3/5 e LC-5/1 a LC-5/5 |
| R12 | Alcance, referencias, cambios, custodia y comunicación | LC-6/1 a LC-6/5 |

El riesgo residual se valora después de examinar el control o de comprobar la corrección. Una regla escrita no reduce por sí sola el riesgo observado.
