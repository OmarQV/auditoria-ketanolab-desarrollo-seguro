# Roles y permisos de las aplicaciones

## Chiqui Market

| Perfil | Operaciones de referencia | Restricción de control |
|---|---|---|
| Visitante | Explorar catálogo y consultar contenido público | Sin acceso a pedidos ni funciones administrativas |
| Comprador | Comprar, consultar pedidos propios, escribir reseñas y actualizar perfil | No consultar pedidos ajenos ni definir precios autorizados |
| Vendedor | Identidad funcional de tienda en el conjunto de pruebas | Sin atribuir un panel comercial no implementado |
| Administrador | Consultar reportes y bitácora | Operaciones sujetas a identidad y autorización de servidor |

## VíaPass

| Perfil | Operaciones de referencia | Restricción de control |
|---|---|---|
| Titular | Vehículos propios, saldo, recarga ficticia, movimientos y exportación | No consultar recursos de otro titular ni concederse roles |
| Operador | Registrar eventos de paso sobre vehículos identificados | No aceptar del navegador una tarifa arbitraria |
| Administrador | Consulta de usuarios y bitácora | Permiso asignado por el servidor |

## Prueba de pertenencia y privilegio

La evaluación utiliza al menos dos titulares de recursos distintos. Para cada operación se conserva una prueba permitida y otra que deba denegarse. Se revisa tanto la interfaz como la petición al servidor; ocultar un botón no acredita por sí mismo el control de autorización.

Los permisos de esta matriz son el comportamiento esperado de control. Su presencia y funcionamiento en cada modo se determinan en los programas ACC y COD, sin asumirlos a partir de la descripción.
