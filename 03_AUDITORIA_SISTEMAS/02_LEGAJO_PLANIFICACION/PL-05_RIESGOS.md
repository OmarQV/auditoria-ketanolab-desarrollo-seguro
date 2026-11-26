# Matriz inicial de riesgos

| Control del documento | Información |
|---|---|
| Referencia | PL-05 |
| Encargo | Ketanolab y aplicaciones de referencia Chiqui Market y VíaPass |
| Preparación | Amílcar Quispe Santos |
| Emisión documental | 26/11/2026 |
| Versión | 1.0 |
| Estado | Matriz de planificación con valoraciones provisionales |

## Método de valoración

La matriz es una hipótesis de planificación; los escenarios no son hallazgos. Se adopta una escala de probabilidad de 1 a 5 (rara, poco probable, posible, probable y muy probable) e impacto de 1 a 5 (limitado, menor, moderado, mayor y grave). El riesgo es P × I.

Prioridades: 1–4 bajo; 5–9 medio; 10–16 alto; 17–25 crítico. Es una escala interna del ejercicio, no una fórmula exigida por ISO ni equivalente a CVSS. El impacto toma la consecuencia del proceso y los datos realmente incluidos.

| ID | Objeto | Escenario | P | I | Nivel |
| --- | --- | --- | --- | --- | --- |
| R01 | A y B | Lectura o modificación de recursos de otro titular | 4 | 4 | 16 Alto |
| R02 | A y B | Cambios de privilegios por una cuenta ordinaria | 3 | 5 | 15 Alto |
| R03 | A | Pedido con precio alterado o stock inconsistente | 4 | 4 | 16 Alto |
| R04 | B | Cargo duplicado o saldo inconsistente por concurrencia | 4 | 4 | 16 Alto |
| R05 | A | Exposición de adjuntos privados o carga insegura | 3 | 4 | 12 Alto |
| R06 | A y B | Componente con aviso aplicable sin tratamiento | 3 | 4 | 12 Alto |
| R07 | A y B | Secretos accesibles en cliente o repositorio | 3 | 5 | 15 Alto |
| R08 | A y B | Pérdida de información sin recuperación comprobada | 3 | 4 | 12 Alto |
| R09 | A y B | Operaciones sin registros suficientes | 3 | 3 | 9 Medio |
| R10 | ENT | Funciones y reglas de seguridad no formalizadas | 3 | 3 | 9 Medio |
| R11 | ENT y LAB | Titularidad o licencias de código sin sustento | 3 | 3 | 9 Medio |
| R12 | A y B | Configuración pública de prueba usada en demostración | 3 | 4 | 12 Alto |

## Controles y procedimientos

| ID | Control a comprobar | Programa |
| --- | --- | --- |
| R01 | Autorización por recurso y pertenencia | ACC-03, DAT-02 |
| R02 | Roles administrados y permisos mínimos | ACC-01, ACC-04 |
| R03 | Cálculo y transacción en servidor | COD-01, COD-05, DAT-03 |
| R04 | Evento único e integridad transaccional | COD-05, DAT-03 |
| R05 | Validación y autorización de archivos | COD-03, INF-02 |
| R06 | Inventario y revisión de dependencias | SUM-01, SUM-02 |
| R07 | Custodia y separación de variables | SUM-03, INF-04 |
| R08 | Copia y prueba de restauración | DAT-04 |
| R09 | Bitácoras y seguimiento por identificador | ACC-05, INF-05 |
| R10 | Responsabilidades y documentos aplicables | GOB-01, GOB-02 |
| R11 | Registro de origen y acuerdos | GOB-03 |
| R12 | Separación de ambientes y revisión de entrega | INF-03, INF-04, SUM-05 |

## Actualización y riesgo residual

Cada resultado validado incorpora evidencia, causa, tratamiento, responsable y prioridad revisada. El estado y eficacia del control son inicialmente no evaluados. El riesgo residual se valora al comprobar los controles existentes o la corrección, sin reducirlo por la sola redacción del manual.
