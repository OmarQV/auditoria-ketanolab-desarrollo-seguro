# Baseline y condiciones del laboratorio

## Entrega de referencia

| Información | Identificación |
|---|---|
| Repositorio | Alex-David-Tola-Julian/ketanolab-apps |
| Commit de referencia | 93a6733 |
| LAB-A | PHP nativo y PDO_SQLite |
| LAB-B | Node.js 24 y node:sqlite |
| Datos | Usuarios y operaciones sintéticos; bases separadas por modo |
| Modo vulnerable | Puertos locales 8081 y 8082; activación explícita |
| Modo corregido | Puertos locales 8181 y 8182; conjunto independiente |
| Demostración | Build estático separado; sin API vulnerable |

## Preparación de cada prueba

Identificar instalación, versiones y configuración; comprobar acceso local y estado de datos; conservar el baseline y seleccionar el caso y el rol. La planificación usa los dieciséis escenarios preparados como catálogo técnico; la ejecución define su evidencia y conclusión.

## Criterios de recepción

1. Arranque reproducible de ambas aplicaciones.
2. Login y cierre con perfiles distintos del conjunto de prueba.
3. Compra ficticia con pedido, detalle e inventario trazables.
4. Vehículo, recarga, paso y movimiento de saldo identificables.
5. Esquemas, configuración y registros disponibles para inspección.
6. Copia consistente y restauración en destino de práctica.
7. Separación de datos y verificación de los modos de comparación.

## Límites técnicos

El inventario observado se registra en LP-05. La instalación es local y no incluye PostgreSQL, Supabase, Laravel, Next ni infraestructura de nube administrada. Si se construyen contenedores, se incorpora la imagen y el digest efectivamente utilizado como otra instalación verificable.

La validación del desarrollador comprueba la entrega técnica; no sustituye las pruebas ni la revisión del equipo auditor.
