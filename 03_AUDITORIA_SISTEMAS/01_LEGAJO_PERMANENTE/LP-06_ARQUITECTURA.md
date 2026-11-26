# Arquitectura de las aplicaciones

## Chiqui Market

Navegador → HTTPS y Nginx → Laravel y PHP-FPM → PostgreSQL.

La aplicación administra catálogo, pedidos, inventario, archivos y bitácoras. El contenido público del catálogo se separa de los documentos privados. La base de datos y los servicios internos se aíslan del acceso directo de visitantes.

## VíaPass

Navegador → Next.js y Node.js → Supabase Auth y PostgreSQL.

Las consultas se autorizan según el titular y los permisos del operador. El cobro conserva la tarifa aplicada, el identificador del evento y el movimiento de saldo. La operación debe ser atómica y evitar duplicados.

| Frontera | Control |
|---|---|
| Usuario y aplicación | Identidad, validación y autorización |
| Aplicación y datos | Privilegios, restricciones y contexto de usuario |
| Usuario y archivos | Acceso conforme a clasificación y pertenencia |
| Prueba y demostración | Datos y credenciales separados |
| Aplicación y proveedor | Configuración observable y responsabilidades definidas |
