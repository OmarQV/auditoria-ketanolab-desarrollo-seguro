# Arquitectura de las aplicaciones

## Componentes y fronteras de confianza

[[ARQUITECTURA]]

Cada laboratorio dispone de interfaz web, servidor de aplicación, almacenamiento SQLite y registro de eventos. La solicitud del navegador es una entrada no confiable; el servidor aplica las reglas del recurso y de la operación. Las bases quedan fuera de la raíz pública.

## Componentes funcionales

| Componente | Chiqui Market | VíaPass |
|---|---|---|
| Interfaz | Catálogo, bolsa, login, pedidos, perfil y reseñas | Saldo, vehículos, recargas ficticias, movimientos y pasos |
| Servidor | PHP y PDO: sesión, consulta, permisos y compra | Node.js: sesión, permisos, tarifa, cargo y exportación |
| Datos | users, products, orders, order_items, reviews y audit_events | users, vehicles, tariffs, crossings, ledger y audit_events |
| Operación crítica | Pedido, precio y descuento de existencias | Evento único, tarifa, cargo y movimiento |
| Perfiles | Comprador, vendedor y administrador | Titular, operador y administrador |

## Ambientes y acceso

| Ambiente | Chiqui Market | VíaPass | Datos |
|---|---|---|---|
| Vulnerable | 127.0.0.1:8081 | 127.0.0.1:8082 | Conjunto independiente para escenarios |
| Corregido | 127.0.0.1:8181 | 127.0.0.1:8182 | Conjunto independiente para nuevas pruebas |
| Demostración | Vista estática | Vista estática | Objetos ficticios en memoria del navegador |

El modo se establece mediante configuración del proceso, no desde una entrada del usuario. Las operaciones vulnerables se practican exclusivamente en el equipo local. La demostración preparada para Vercel contiene archivos estáticos y no comunica con las bases ni las API de los laboratorios.

Fuente: repositorio ketanolab-apps, commit 93a6733. La instalación no incluye Laravel, Next, PostgreSQL o Supabase.
