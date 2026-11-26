# Programas de auditoría por responsable

| Control del documento | Información |
|---|---|
| Referencia | PL-07 |
| Encargo | Ketanolab y aplicaciones de referencia Chiqui Market y VíaPass |
| Preparación | Cada auditor; consolida Omar Quispe Vargas |
| Emisión documental | 26/11/2026 |
| Versión | 1.0 |
| Estado | Elaborado para el encargo académico |

## Regla de ejecución

Cada procedimiento genera una cédula LC con preparador, revisor, fecha, objeto, muestra, versión, pasos, resultado esperado/observado y evidencia. El listado es el programa aprobado por el equipo para preparar el trabajo; no registra pruebas ejecutadas.

En A se cubre el proceso comercial completo. En B se seleccionan casos del proceso de peaje y autorización, sin auditar módulos inexistentes. ENT se examina con sus propias fuentes. Toda exclusión lleva justificación.

## Programa ACC

Responsable: Omar Quispe Vargas. Revisión: Alex David Tola Julián.

### LC-ACC-01 Matriz de roles

Objeto: A y B. Correspondencia ISO 27002: 5.15, 5.18, 8.3.

Procedimiento: Comparar las operaciones permitidas para comprador/vendedor/administrador en A y titular/operador/administrador en B; ensayar una operación permitida y una denegada por rol.

Evidencia: Matriz esperada y respuestas por cuenta.

### LC-ACC-02 Autenticación y sesiones

Objeto: A y B. Correspondencia ISO 27002: 8.5.

Procedimiento: Comprobar inicio, cierre, expiración y recuperación de sesión; verificar MFA donde se haya definido como requisito, distinguiendo aplicación y cuentas del hosting.

Evidencia: Configuración y solicitudes antes y después del cierre.

### LC-ACC-03 Acceso entre titulares

Objeto: A y B. Correspondencia ISO 27002: 8.3, 8.28.

Procedimiento: Crear recursos de dos tiendas o titulares; intentar consultar y modificar el recurso ajeno con una cuenta ordinaria; repetir con el titular legítimo.

Evidencia: Petición/respuesta y autorización de servidor.

### LC-ACC-04 Privilegios y cambios de permisos

Objeto: A y B. Correspondencia ISO 27002: 8.2, 5.18.

Procedimiento: Identificar administradores y ensayar un cambio de rol desde una cuenta sin privilegios; comparar con un cambio autorizado y su registro.

Evidencia: Matriz de administradores y registros de cambios.

### LC-ACC-05 Trazabilidad de operaciones

Objeto: A y B. Correspondencia ISO 27002: 8.15.

Procedimiento: Seguir un pedido y un paso de peaje desde la cuenta hasta el registro y el reporte; comprobar autor, fecha, importe e identificador.

Evidencia: Cadena de identificadores y bitácoras.

## Programa COD

Responsable: José Luis Quispe Vargas. Revisión: Jhamil Calixto Mamani Quea.

### LC-COD-01 Validación en servidor

Objeto: A y B. Correspondencia ISO 27002: 8.26, 8.28.

Procedimiento: Enviar campos faltantes, cantidades negativas, precios alterados e identificadores inválidos en el entorno de prueba; comprobar rechazo sin corromper datos.

Evidencia: Casos, respuestas y referencia al código.

### LC-COD-02 Consultas y persistencia

Objeto: A principal; B seleccionado. Correspondencia ISO 27002: 8.28.

Procedimiento: Revisar consultas, ORM y funciones SQL usadas por los recorridos críticos; confirmar parametrización y ausencia de concatenación insegura; contrastar un caso controlado.

Evidencia: Archivo/línea/commit y resultado reproducible.

### LC-COD-03 Archivos y descargas

Objeto: A. Correspondencia ISO 27002: 8.3, 8.28.

Procedimiento: Revisar tipos, tamaño y ruta de adjuntos; comprobar que un archivo privado no sea accesible por otro usuario y que no se ejecute como código.

Evidencia: Reglas de carga y pruebas de descarga.

### LC-COD-04 Salidas y errores

Objeto: A y B. Correspondencia ISO 27002: 8.28, 8.15.

Procedimiento: Revisar codificación de salidas y mensajes de error; comprobar que la respuesta pública no exponga secretos y que el registro interno permita diagnóstico.

Evidencia: Salida HTML/API y registro redactado.

### LC-COD-05 Lógica de pedidos y cobros

Objeto: A y B. Correspondencia ISO 27002: 8.26, 8.28.

Procedimiento: Confirmar cálculo de precio/tarifa en servidor, estados válidos y transacciones; repetir una solicitud de compra o paso con igual clave de idempotencia.

Evidencia: Dos solicitudes y un único movimiento esperado.

## Programa SUM

Responsable: Amílcar Quispe Santos. Revisión: Omar Quispe Vargas.

### LC-SUM-01 Inventario y archivos de bloqueo

Objeto: A y B. Correspondencia ISO 27002: 8.8, 8.32.

Procedimiento: Inventariar PHP, Node, paquetes y contenedores; relacionar archivos lock con el commit de la versión examinada; comprobar instalación reproducible.

Evidencia: Inventario, lockfiles y versiones reales.

### LC-SUM-02 Avisos de seguridad aplicables

Objeto: A y B. Correspondencia ISO 27002: 8.8.

Procedimiento: Ejecutar composer audit/npm audit sobre copia identificada; validar cada alerta contra el aviso del mantenedor, versión instalada y contexto de uso.

Evidencia: Reportes originales y análisis de aplicabilidad.

### LC-SUM-03 Secretos y variables

Objeto: A y B. Correspondencia ISO 27002: 5.17, 8.4.

Procedimiento: Revisar configuración e historial autorizado con detección de secretos; verificar si los valores son reales o ejemplos y qué contexto puede leerlos.

Evidencia: Reporte redactado y clasificación de resultados.

### LC-SUM-04 Construcción y revisión de cambios

Objeto: A y B. Correspondencia ISO 27002: 8.25, 8.29, 8.32.

Procedimiento: Inspeccionar permisos del pipeline, revisiones y ejecución de pruebas; seguir un cambio desde solicitud hasta construcción identificada.

Evidencia: Configuración y ejecución de CI del cambio.

### LC-SUM-05 Versiones y entrega

Objeto: A y B. Correspondencia ISO 27002: 8.31, 8.32.

Procedimiento: Comparar baseline, corrección y despliegue; revisar separación de entornos y evidencia de aprobación de entrega.

Evidencia: Commits, etiquetas y registro del despliegue.

## Programa DAT

Responsable: Jhamil Calixto Mamani Quea. Revisión: José Luis Gutiérrez Morales.

### LC-DAT-01 Modelo e integridad de datos

Objeto: A y B. Correspondencia ISO 27002: 8.26, 8.28.

Procedimiento: Revisar claves, restricciones y relaciones; probar referencias inválidas y reglas de cantidad/saldo sin afectar datos ajenos al laboratorio.

Evidencia: Esquema y resultados de restricciones.

### LC-DAT-02 Privilegios y RLS

Objeto: A y B. Correspondencia ISO 27002: 8.2, 8.3.

Procedimiento: En A revisar el rol de conexión y la autorización de aplicación; en B probar grants y RLS con dos titulares, usuario sin sesión y operador; separar pruebas administrativas.

Evidencia: Privilegios, políticas y resultados por identidad.

### LC-DAT-03 Concurrencia y conciliación

Objeto: A y B. Correspondencia ISO 27002: 8.26, 8.28.

Procedimiento: Ejecutar operaciones simultáneas sobre stock y saldo en muestra controlada; conciliar movimientos con saldo final y detectar duplicados.

Evidencia: Estado inicial/final, solicitudes y conciliación.

### LC-DAT-04 Copia y restauración

Objeto: A y B. Correspondencia ISO 27002: 8.13.

Procedimiento: Generar una copia y restaurar en un destino de prueba; comprobar estructura y registros seleccionados; inventariar archivos que no estén cubiertos por la copia de base.

Evidencia: Bitácora, tiempos y comprobación de recuperación.

### LC-DAT-05 Conservación y registros

Objeto: A y B. Correspondencia ISO 27002: 5.34, 8.15.

Procedimiento: Revisar datos sintéticos, retención y registros de cambios; comprobar que no se almacenen credenciales ni información sensible innecesaria.

Evidencia: Modelo de conservación y muestra de registros.

## Programa INF

Responsable: Alex David Tola Julián. Revisión: José Luis Quispe Vargas.

### LC-INF-01 Arquitectura y exposición

Objeto: A y B. Correspondencia ISO 27002: 5.9, 8.20.

Procedimiento: Contrastar diagrama con configuración de despliegue y rutas autorizadas; identificar los componentes propios y gestionados.

Evidencia: Diagrama, inventario y configuración del proyecto.

### LC-INF-02 Nginx y contenedores

Objeto: A. Correspondencia ISO 27002: 8.9, 8.20.

Procedimiento: Revisar raíz pública, permisos, servicios expuestos y configuración de contenedores; comprobar que base de datos y archivos privados no sean públicos.

Evidencia: nginx.conf, compose y resultados HTTP.

### LC-INF-03 TLS y encabezados

Objeto: A y B. Correspondencia ISO 27002: 8.24, 8.9.

Procedimiento: Comprobar certificado, redirección HTTPS y encabezados aplicables; contrastar el comportamiento del sitio y la configuración disponible.

Evidencia: Certificado, respuesta y configuración.

### LC-INF-04 Ambientes y configuración

Objeto: A y B. Correspondencia ISO 27002: 8.31, 8.9.

Procedimiento: Verificar separación de datos/credenciales entre prueba y demostración, debug y variables públicas; revisar las opciones accesibles del proveedor.

Evidencia: Comparación de entornos sin revelar secretos.

### LC-INF-05 Registros y actualización

Objeto: A y B. Correspondencia ISO 27002: 8.8, 8.15.

Procedimiento: Inventariar versiones instaladas, registros y responsables de actualización; generar un evento de prueba y localizarlo en los registros disponibles.

Evidencia: Versiones y trazabilidad del evento.

## Programa GOB

Responsable: José Luis Gutiérrez Morales. Revisión: Amílcar Quispe Santos.

### LC-GOB-01 Contexto organización y activos

Objeto: ENT y LAB. Correspondencia ISO 27002: 5.2, 5.9.

Procedimiento: Contrastar ficha empresarial, organigrama elaborado e inventario con documentos y entrevista; identificar separadamente las aplicaciones de laboratorio.

Evidencia: Documentos recibidos y acta con fuentes.

### LC-GOB-02 Documentación y responsabilidades

Objeto: ENT. Correspondencia ISO 27002: 5.1, 5.2.

Procedimiento: Identificar reglas de seguridad comunicadas y responsabilidades; distinguir documentos recibidos, declaración de inexistencia y solicitud sin respuesta.

Evidencia: Entrevista y documentos originales disponibles.

### LC-GOB-03 Propiedad y licencias

Objeto: ENT y LAB. Correspondencia ISO 27002: 5.31, 5.32.

Procedimiento: Registrar origen del código y licencias; examinar documentos de titularidad o contratos disponibles, sin inferir propiedad solo por tener un repositorio.

Evidencia: Licencias y matriz de origen documental.

### LC-GOB-04 Personas terceros y accesos

Objeto: ENT. Correspondencia ISO 27002: 6.5, 6.6, 5.19.

Procedimiento: Relevar incorporación/retiro, confidencialidad y terceros; inspeccionar una muestra disponible y contrastar declaración con evidencia.

Evidencia: Flujo y documentación de casos autorizados.

### LC-GOB-05 Datos y aplicabilidad

Objeto: ENT y LAB. Correspondencia ISO 27002: 5.34, 5.31.

Procedimiento: Definir datos, finalidades y criterios aplicables; relacionar cada requisito con su fuente y programa; revisar el alcance de las conclusiones.

Evidencia: Matriz de criterios y mapa de datos.

## Muestra y herramientas

Se emplearán al menos dos titulares distintos, operaciones propias y ajenas, estados válidos e inválidos y un recorrido completo por sistema. En concurrencia se registra número de solicitudes y estado inicial/final. Las herramientas elegidas se identificarán con versión y parámetros; no se ejecutan escaneos fuera del laboratorio definido.
