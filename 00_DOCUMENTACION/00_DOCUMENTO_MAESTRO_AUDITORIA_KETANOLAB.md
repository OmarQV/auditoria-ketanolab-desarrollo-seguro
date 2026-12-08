
# Documento maestro de auditoría de sistemas

| Información principal | Definición |
|---|---|
| Entidad destinataria | Ketanolab S.R.L. |
| Identificación tributaria | 250832024, consignada en la certificación RNC del SIN |
| Matrícula | 250832024, registro SEPREC |
| Interlocutor | Roger Dante Prado Lafuente |
| Coordinación | Omar Quispe Vargas |
| Objeto técnico | Chiqui Market y VíaPass, laboratorios sintéticos |
| Código de referencia | ketanolab-apps, commit 93a6733 |
| Tecnología | PHP/PDO_SQLite y Node/node:sqlite |
| Entrega actual | Legajos permanente y de planificación en Word/PDF. Legajo corriente con treinta cédulas revisadas y legajo de resumen con nueve documentos revisados en Markdown |
| Equipo | Seis auditores, treinta procedimientos y revisión cruzada |
| Presupuesto de trabajo | 190 horas previstas; cronograma relativo de cinco semanas |

## Propósito

Evaluar controles de seguridad de la información vinculados al desarrollo y operación de software y entregar recomendaciones verificables. La información institucional se sustenta en los documentos recibidos. La evaluación técnica identifica los laboratorios y versiones examinados.

## Secuencia del encargo

```mermaid
flowchart LR
 A[1 Conocer: permanente] --> B[2 Planificar: alcance y programas]
 B --> C[3 Ejecutar: cédulas y evidencia]
 C --> D[4 Informar: resultados y manual]
 D --> E[5 Seguimiento: correcciones verificadas]
```

El permanente contiene identificación, registro institucional, organización funcional, servicios, inventario, arquitectura, criterios, titularidad, antecedentes, guía y roles. La planificación contiene alcance, responsabilidades, memorándum, relevamiento, riesgos, controles, programa, cronograma, evidencia, baseline y supervisión.

## Delimitación

Chiqui Market comprende catálogo, login, compra ficticia, pedidos, reseñas, perfiles y reportes. VíaPass comprende cuentas vehiculares, recargas ficticias, tarifas, pasos, movimientos y exportación. El código está en un repositorio separado. La demostración es estática; el laboratorio vulnerable se ejecuta localmente.

Los documentos SEPREC y SIAT se conservan íntegros bajo custodia local y se publican sus síntesis institucionales. El correlativo LP-02-NIT reserva la copia NIT. El organigrama es una representación funcional de referencia, diferenciada del equipo auditor.

## Equipo y productos

| Integrante                  | Dominio                               | Horas |
| --------------------------- | ------------------------------------- | ----- |
| Omar Quispe Vargas          | ACC — Identidades y accesos           | 30    |
| José Luis Quispe Vargas     | COD — Código y aplicación             | 36    |
| Amílcar Quispe Santos       | SUM — Componentes y riesgos           | 32    |
| Jhamil Calixto Mamani Quea  | DAT — Datos y recuperación            | 32    |
| Alex David Tola Julian      | INF — Infraestructura y configuración | 32    |
| José Luis Gutiérrez Morales | GOB — Gobierno y documentación        | 28    |

Cada responsable prepara cinco procedimientos, con evidencia y conclusión. Los revisores están en PL-02 y en las guías individuales. La cantidad de hallazgos depende de los resultados y las causas se consolidan.

## Legajo corriente

Las [treinta cédulas](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/INDICE_CEDULAS.md) siguen una estructura común de identificación, criterio, muestra, resultados, procedimiento, evidencia, conclusión, revisión y esfuerzo. El [control de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md) incorpora la revisión confirmada por la coordinación y conserva las observaciones y limitaciones técnicas de cada procedimiento.

## Productos de cierre planificados

Informe, matriz de hallazgos y riesgos, comentarios recibidos, Manual de Desarrollo Seguro, acciones con responsable y plazo, nuevas pruebas y acta de entrega. Las fases de ejecución e informe no se presentan como realizadas por la emisión de LP/PL.

## Navegación

[Legajo permanente](../03_AUDITORIA_SISTEMAS/01_LEGAJO_PERMANENTE/README.md) · [Planificación](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/README.md) · [Equipo](../02_EQUIPO/README.md) · [Sistemas](../01_SOFTWARES/README.md) · [Origen documental](../03_AUDITORIA_SISTEMAS/00_CONTROL/ORIGEN_DOCUMENTAL.md)
