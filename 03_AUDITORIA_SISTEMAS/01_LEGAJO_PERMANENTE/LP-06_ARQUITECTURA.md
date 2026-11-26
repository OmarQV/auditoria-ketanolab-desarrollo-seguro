# Arquitectura de los sistemas de referencia

| Control del documento | Información |
|---|---|
| Referencia | LP-06 |
| Encargo | Ketanolab y aplicaciones de referencia Chiqui Market y VíaPass |
| Preparación | Alex David Tola Julián |
| Emisión documental | 26/11/2026 |
| Versión | 1.0 |
| Estado | Elaborado para el encargo académico |

## Chiqui Market

Navegador → HTTPS y Nginx → Laravel/PHP-FPM → PostgreSQL. La aplicación gestiona archivos y genera registros. La base de datos y los archivos privados no se sirven directamente al visitante. Solo el contenido público del catálogo tiene acceso público previsto.

## VíaPass

Navegador → Next.js sobre Node.js en Vercel → autenticación y datos en Supabase. Las lecturas respetan la identidad del usuario. El cobro se ejecuta como operación autorizada y atómica; conserva tarifa, evento y movimiento para conciliación.

| Frontera de confianza | Control que debe comprobarse |
|---|---|
| Navegador a aplicación | Identidad, validación y autorización en servidor |
| Aplicación a datos | Privilegios, restricciones y contexto de usuario |
| Usuario a archivos | Descarga privada o pública conforme a su clasificación |
| Construcción a demostración | Versión, secretos y ambientes separados |
| Cliente a proveedor gestionado | Opciones de configuración observables y responsabilidad compartida |

## Cobertura de infraestructura

Nginx propio se examina en Chiqui Market. En VíaPass se inspecciona la configuración accesible del proyecto Vercel/Supabase; no se da por auditado el sistema operativo interno del proveedor. Las versiones de diseño se encuentran en las especificaciones; las instaladas se incorporarán al inventario.

## Diagramas vigentes

Los diagramas Mermaid de los dos README técnicos son la representación de diseño. INF-01 los contrastará con el despliegue recibido; cualquier diferencia se registra en el inventario y en la cédula correspondiente.
