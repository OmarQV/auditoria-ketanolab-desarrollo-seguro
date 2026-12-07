# VíaPass

Especificación de construcción de un sistema de cuentas vehiculares y cobro simulado de peaje. Código LAB-B. Aplicación complementaria del ejercicio académico de Ketanolab. Fecha de decisión: 26/11/2026.

| Información | Definición |
|---|---|
| Producto | Registro de vehículos, saldo sintético y pasos de peaje |
| Construcción | Encargado que designará Omar; aún no existe instalación acreditada en este expediente |
| Código | Crear la aplicación Next.js en src/ y versionar allí las migraciones de Supabase |
| Usuarios | Titular, operador y administrador |
| Despliegue | Vercel para aplicación; Supabase para datos y autenticación |
| Entorno auditado | Laboratorio propio; no es el sistema productivo de peaje mencionado en antecedentes |

## Objetivo y producto mínimo

Un titular registra un vehículo y recibe una recarga ficticia. Un operador registra un paso con un identificador de evento. El servidor obtiene la tarifa vigente, descuenta el saldo una sola vez y genera un comprobante que el titular puede consultar.

No incluye barreras, cámaras, matrículas reales, pagos bancarios ni integración con carreteras. Se conserva un único proceso de peaje para limitar construcción y auditoría.

| Módulo | Funciones |
|---|---|
| Cuentas y vehículos | Inicio/cierre de sesión, pertenencia de vehículos y consulta propia |
| Tarifas y pasos | Categorías, tarifa administrada, evento único y cargo atómico |
| Saldo y evidencia | Recarga de prueba, movimientos, comprobante y registro de cambios |

## Línea tecnológica de diseño

| Componente | Versión o línea objetivo | Cómo fijar la instalación real |
|---|---|---|
| Node.js | 24.x LTS | .node-version y configuración del host |
| Next.js | 16.x mantenido | Versión exacta y package-lock.json |
| React | 19.x compatible con Next seleccionado | Dependencias exactas del proyecto |
| TypeScript | 5.x compatible | package-lock.json |
| npm | 11.x compatible con Node | npm --version |
| supabase-js | 2.x compatible con la API usada | Versión exacta en lockfile |
| Supabase Auth y Data API | Servicios gestionados; no se les inventa un número de versión del proyecto | Fecha de configuración y opciones exportables |
| PostgreSQL de Supabase | Versión que efectivamente provea el proyecto | SELECT version(); no asumir que coincide con el PostgreSQL de Chiqui Market |
| Supabase CLI | Versión estable compatible con el entorno | supabase --version y configuración generada por esa versión |
| Vercel | Servicio gestionado | Identificador de despliegue y runtime configurado |

Las líneas son objetivos de construcción. Antes de auditar, el encargado registra parches exactos, configuración y compatibilidad probada. Las rutas de servidor elegidas ejecutarán Node.js; no se confunden con las Edge Functions de Supabase.

Fuentes: [Node](https://nodejs.org/en/about/previous-releases), [Next](https://nextjs.org/support-policy), [React](https://react.dev/versions), [Supabase](https://supabase.com/docs/guides/local-development/database-migrations), [Vercel](https://vercel.com/docs/functions/runtimes).

## Arquitectura

```mermaid
flowchart LR
  U[Titular u operador] --> W[Next.js en Vercel]
  U --> A[Supabase Auth]
  W -->|Identidad verificada| D[(PostgreSQL y políticas RLS)]
  W --> L[Registros de la aplicación]
  D --> M[Movimientos y comprobantes]
```

Se propone que las lecturas ordinarias conserven el contexto del usuario. Las operaciones de cobro se implementan mediante una transacción o función de base con autorización explícita. Cualquier uso de un rol que evada RLS se justifica y prueba por separado; no sustituye las pruebas de acceso del usuario.

## Modelo de datos

Tablas propuestas: profiles, accounts, account_members, vehicles, tariffs, topups, crossings, ledger_entries, audit_events. Importes enteros en centavos de BOB. Cada evento de paso tiene un identificador único. La tarifa aplicada queda almacenada en la transacción para permitir conciliación histórica.

Un cargo verifica operador, vehículo, tarifa y saldo dentro de una operación atómica. Dos solicitudes con el mismo evento generan un único cargo. Dos eventos simultáneos no pueden dejar saldo negativo si la regla funcional lo prohíbe. El navegador no determina el precio definitivo ni asigna roles privilegiados.

## Controles de datos a implementar y comprobar

- Privilegios de tabla y políticas RLS sobre esquemas expuestos, según permisos requeridos.
- Políticas por cuenta/titular; autenticarse no concede acceso a todas las filas.
- Autorización basada en datos o atributos administrados por el servidor, nunca en metadatos editables por el usuario.
- Claves secretas y service_role solo en contexto de servidor autorizado, fuera del cliente y del repositorio.
- Restricciones de campos modificables y pruebas de funciones/vistas si se utilizan.
- Pruebas con dos titulares distintos, operador y usuario sin sesión.

[Documentación de RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

## Entrega y aceptación

El encargado entrega código, lockfile, migraciones creadas con la CLI compatible, seed de datos sintéticos, configuración de ejemplo y pasos de arranque. ENTREGA_TECNICA.md identifica commit, versiones, proyecto de prueba, despliegue y funciones privilegiadas.

El recorrido aceptado incluye vehículo, recarga ficticia, paso, cargo único y comprobante. La auditoría debe poder restablecer datos, observar registros y restaurar una copia en un destino de prueba. Se comprobará qué respaldo está disponible según el plan contratado, sin prometer restauración administrada que el plan no incluya.

La revisión de infraestructura se limita a la configuración observable del cliente. No incluye sistema operativo interno de Vercel/Supabase ni un Nginx que el equipo no administra. [Responsabilidad compartida](https://supabase.com/docs/guides/deployment/shared-responsibility-model).

[Programas](../../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) · [Chiqui Market](../01_CHIQUI_MARKET/README.md)
