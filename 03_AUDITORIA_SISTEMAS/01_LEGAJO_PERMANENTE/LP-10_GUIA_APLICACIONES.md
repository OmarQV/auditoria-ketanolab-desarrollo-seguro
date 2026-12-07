# Guía de uso de las aplicaciones

## Acceso al laboratorio

El arranque local habilita Chiqui Market y VíaPass. Se utiliza una cuenta del conjunto ficticio y se identifica el modo de ejecución. Una sesión de un sistema no concede acceso al otro. Los datos de práctica pueden restablecerse a su estado inicial.

## Recorrido de Chiqui Market

1. Explorar el catálogo y filtrar por categoría o nombre.
2. Añadir un producto a la bolsa y revisar cantidad e importe.
3. Iniciar sesión con una cuenta compradora del laboratorio.
4. Confirmar la compra ficticia y registrar el identificador del pedido.
5. Consultar el detalle de pedidos propios y su estado.
6. Publicar una reseña o actualizar el perfil para los casos de prueba seleccionados.
7. Cerrar sesión y comprobar el acceso posterior al recurso protegido.

La compra produce pedido, detalle e inventario. El laboratorio no solicita tarjeta ni realiza un cobro bancario. Los reportes y la bitácora corresponden al perfil de administración y a las reglas de autorización del modo examinado.

## Recorrido de VíaPass

1. Ingresar con un titular y consultar saldo y vehículos propios.
2. Vincular una placa ficticia con prefijo LAB-.
3. Generar una recarga de práctica y verificar el movimiento.
4. Ingresar con el perfil operador para registrar un paso.
5. Identificar vehículo, estación y código único del evento.
6. Comprobar tarifa, cargo y movimiento del titular.
7. Consultar o exportar el historial para su conciliación.

En la prueba de cargo duplicado se repite el mismo evento y se compara el saldo y la cantidad de registros. Los escenarios se realizan en las bases sintéticas del modo correspondiente.

## Copia y recuperación

La administración permite una copia consistente de cada SQLite. La restauración se realiza con los servidores detenidos y sobre el modo seleccionado. Su validación contrasta integridad, conteos, operaciones y saldos con el punto de copia.

## Evidencia de utilización

El papel de trabajo relaciona usuario, rol, operación, fecha, identificador del recurso y resultado. Las capturas deben permitir reconstruir el recorrido, sin mostrar tokens o cookies. La versión corregida se utiliza para repetir el mismo procedimiento y comparar su efecto.
