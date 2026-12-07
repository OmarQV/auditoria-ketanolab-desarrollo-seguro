# Chiqui Market

Especificación de construcción de un comercio electrónico de emprendimientos. Código LAB-A. Aplicación principal del ejercicio académico de Ketanolab. Fecha de decisión: 26/11/2026.

| Información | Definición |
|---|---|
| Producto | Marketplace con varias tiendas y checkout simulado |
| Construcción | Encargado que designará Omar; esta carpeta contiene la especificación, todavía no una instalación |
| Código | Crear el proyecto Laravel completo dentro de `src/` |
| Usuarios | Visitante, comprador, vendedor y administrador |
| Datos | Tiendas, productos, pedidos y personas totalmente sintéticos |
| Despliegue | Host con PHP-FPM y Nginx o contenedores; proveedor concreto al entregar |
| Nombre | Nombre académico elegido por el equipo; no acredita un proyecto oficial de la UMSA |

## Objetivo y producto mínimo

Un visitante explora productos de emprendimientos; un comprador añade productos al carrito y confirma un pedido; cada vendedor gestiona sus productos y la parte del pedido de su tienda; el administrador supervisa cuentas y reportes. El sistema registra movimientos de stock y eventos relevantes.

No incluye cobros bancarios, facturación fiscal, logística externa, integración con la UMSA ni documentos reales de emprendedores.

| Módulo | Operaciones mínimas |
|---|---|
| Identidades y tiendas | Registro de prueba, ingreso/salida, perfiles y asignación de tienda |
| Catálogo | Productos, precios en centavos de BOB, stock, imágenes y consulta pública |
| Carrito y pedidos | Cantidades, cálculo en servidor, checkout simulado e identificador único |
| Panel vendedor | Gestión limitada a su tienda, pedidos y estados autorizados |
| Inventario y entrega | Reserva/descuento de stock en transacción y movimientos identificables |
| Evidencia y reportes | Historial de acciones, reporte de pedidos y exportación autorizada |

## Línea tecnológica de diseño

| Componente | Versión o línea objetivo | Registro de versión efectiva |
|---|---|---|
| Laravel | 13.x con parche mantenido compatible | composer.lock y php artisan --version |
| PHP | 8.4.x con parches de seguridad | php --version e imagen con digest |
| Composer | 2.x | composer --version y composer.lock |
| Interfaz | Blade y CSS; Vite compatible con el proyecto Laravel | package-lock.json |
| Node para recursos | 24.x LTS | node --version |
| npm | 11.x compatible con Node seleccionado | npm --version |
| PostgreSQL | 17.x mantenido | SELECT version() y digest de imagen |
| Nginx | 1.30.x estable, parche vigente | nginx -v y digest |
| Docker | Engine y Compose v2 estables compatibles con el host | docker version y docker compose version |

Son objetivos de construcción, no versiones instaladas comprobadas. El encargado fijará versiones exactas en lockfiles y manifiesto de imágenes al entregar; si cambia una línea, documentará compatibilidad y motivo antes del baseline de auditoría.

Fuentes: [Laravel](https://laravel.com/docs/13.x/releases), [PHP](https://www.php.net/supported-versions.php), [Node](https://nodejs.org/en/about/previous-releases), [PostgreSQL](https://www.postgresql.org/support/versioning/), [Nginx](https://nginx.org/en/download.html).

## Arquitectura de referencia

```mermaid
flowchart LR
  U[Navegador] -->|HTTPS| N[Nginx]
  N --> L[Laravel y PHP FPM]
  L --> D[(PostgreSQL)]
  L --> S[Archivos privados y públicos separados]
  L --> E[Bitácora de aplicación]
```

La base y PHP-FPM no se publican directamente a Internet. Nginx sirve el directorio público del proyecto. Los adjuntos privados requieren autorización de aplicación; las imágenes públicas del catálogo tienen otra política. El laboratorio y la demostración utilizan datos y credenciales separados.

## Modelo de datos propuesto

Tablas: users, stores, store_members, products, orders, order_items, inventory_movements, attachments, audit_events. Los pedidos conservan el precio aplicado al comprar. Las relaciones y restricciones impiden registros huérfanos y cantidades inválidas. El acceso del vendedor depende de la pertenencia a la tienda y del recurso consultado.

El checkout valida existencias y precios en servidor, opera en una transacción y usa una clave de idempotencia para evitar compras duplicadas por reintentos. Un pedido de varias tiendas no concede a un vendedor acceso a los datos de otras tiendas.

## Datos de demostración

Dos tiendas, dos vendedores de tiendas distintas, dos compradores y un administrador; al menos doce productos y pedidos en distintos estados. Los datos permiten probar recurso propio y ajeno. No usar nombres, correos o documentos de personas reales.

## Contrato de entrega técnica

1. Proyecto en src/, sin repositorio Git anidado y con origen/licencias identificados.
2. composer.lock, package-lock.json, migraciones y seeders de prueba.
3. .env.example sin secretos, requisitos del host y pasos de arranque/restablecimiento probados.
4. Configuración de Nginx y contenedores cuando se usen; inventario de puertos y volúmenes.
5. Recorrido de compra completo con stock conciliado y evento trazable.
6. Pruebas funcionales de permisos y compra; registro de errores sin datos secretos.
7. Archivo ENTREGA_TECNICA.md con versiones exactas, commit, URL cuando exista, fecha, limitaciones y mecanismo de copia/restauración.
8. Baseline identificado antes de las pruebas y versión corregida separada para las nuevas pruebas.

Los usuarios de prueba se suministran por canal del equipo con acceso revocable. Los escenarios deliberadamente inseguros, si se incorporan para entrenamiento, deben identificarse y ejecutarse solo en un laboratorio aislado; la demostración pública usa la versión revisada.

## Aceptación para comenzar auditoría

- Instalación reproducible desde el repositorio.
- Compra de un producto con cálculo en servidor y descuento único de stock.
- Vendedor de tienda A sin acceso a pedidos/adjuntos privados de tienda B.
- Copia y restauración de prueba con verificación de registros.
- Configuración y registros disponibles para los programas COD, ACC, SUM, DAT e INF.

[Programas](../../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) · [VíaPass](../02_VIAPASS/README.md)
