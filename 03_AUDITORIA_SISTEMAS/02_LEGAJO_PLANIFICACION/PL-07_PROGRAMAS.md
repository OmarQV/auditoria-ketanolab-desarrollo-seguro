# Programas de auditoría

Los treinta procedimientos se aplican sobre los objetos y muestras definidos en PL-03 y los criterios de PL-06. Cada resultado se documenta en su papel, con versión, evidencia, conclusión y revisión.

## Programa ACC: Identidades y accesos
Responsable: Omar Quispe Vargas. Revisor: Alex David Tola Julian.

| Papel | Procedimiento y criterio | Evidencia |
|---|---|---|
| LC-ACC-01 | **Login y consultas.** A y B; C-01, C-04. Contrastar credenciales correctas e incorrectas; revisar sesión y consulta; ensayar CM-01 sobre el login local. | Solicitud, respuesta, sesión y referencia al código. |
| LC-ACC-02 | **Pertenencia de recursos.** A y B; C-02. Usar dos titulares. Consultar pedido 1001/1002 y vehículos 101/201; comparar recurso propio y ajeno en ambos modos. | Matriz cuenta/recurso y respuestas de CM-02/VP-01. |
| LC-ACC-03 | **Privilegios y operación.** A y B; C-03. Comparar comprador, titular, operador y administrador; intentar asignar un rol y registrar un paso desde un titular. | Permisos esperados, VP-02/VP-05 y registro del cambio. |
| LC-ACC-04 | **CSRF y cierre de sesión.** A y B; C-04. Comparar mutaciones con/sin token; probar el cambio de correo por GET; cerrar sesión y repetir acceso protegido. | CM-05, VP-08, estado inicial/final y respuesta posterior. |
| LC-ACC-05 | **Reportes y bitácora.** A y B; C-02, C-10. Consultar reportes, administración y eventos sin sesión y con cada rol pertinente; verificar denegación y contenido. | CM-07, matriz de perfiles y consultas permitidas/denegadas. |

## Programa COD: Código y aplicación
Responsable: José Luis Quispe Vargas. Revisor: Amílcar Quispe Santos.

| Papel | Procedimiento y criterio | Evidencia |
|---|---|---|
| LC-COD-01 | **Entradas y persistencia.** A y B; C-01, C-05. Seguir una entrada desde API hasta consulta y dato persistido; revisar parametrización y validaciones con un caso controlado. | Archivo, función, commit, entrada y respuesta. |
| LC-COD-02 | **Representación de reseñas.** A; C-06. Publicar una reseña de texto y otra con marca HTML inofensiva; recargar, observar el DOM y repetir en modo corregido. | CM-03, texto guardado, captura y resultado de representación. |
| LC-COD-03 | **Precios y tarifas.** A y B; C-05. Cambiar precio del carrito y tarifa de paso en la petición; comparar con el valor autorizado y su total persistido. | CM-04/VP-03, petición y conciliación del importe. |
| LC-COD-04 | **CSV y errores.** A y B; C-07, C-10. Exportar el nombre de prueba =1+1 y revisar su neutralización; provocar una entrada inválida y examinar el mensaje. | VP-06, CSV identificado y respuestas de error. |
| LC-COD-05 | **Correcciones y manual.** A y B; C-12. Comparar la rama vulnerable con el control corregido; relacionar cada regla del manual con una prueba y su resultado. | Diferencia de código, nueva prueba y regla trazable. |

## Programa SUM: Componentes y riesgos
Responsable: Amílcar Quispe Santos. Revisor: José Luis Quispe Vargas.

| Papel | Procedimiento y criterio | Evidencia |
|---|---|---|
| LC-SUM-01 | **Inventario técnico.** A y B; C-11. Registrar runtimes, extensiones, módulos, imágenes y acciones de integración realmente utilizados. | Versión efectiva, fuente y componente. |
| LC-SUM-02 | **Dependencias y procedencia.** A y B; C-11. Revisar lockfile, origen de componentes y rutas de carga; distinguir módulos nativos de paquetes externos. | Inventario y lockfile del baseline. |
| LC-SUM-03 | **Avisos aplicables.** A y B; C-11. Contrastar versiones verificadas con avisos oficiales; documentar plataforma y condición de exposición antes de atribuir CVE. | Aviso, versión y análisis de aplicabilidad. |
| LC-SUM-04 | **Datos y configuración de entrega.** A y B; C-10, C-11. Revisar exclusiones de Git/build y uso de datos ficticios; comprobar separación de variables, sesiones y copias. | Configuración y lista de archivos examinados. |
| LC-SUM-05 | **Reproducibilidad.** A y B; C-12. Instalar desde una copia limpia del baseline; comprobar arranque y consistencia entre manifiesto, código y pruebas. | Manifiesto, procedimiento y resultado reproducido. |

## Programa DAT: Datos y recuperación
Responsable: Jhamil Calixto Mamani Quea. Revisor: José Luis Gutiérrez Morales.

| Papel | Procedimiento y criterio | Evidencia |
|---|---|---|
| LC-DAT-01 | **Esquemas e integridad.** A y B; C-09. Relacionar tablas, claves, restricciones y tipos de importe; contrastar registros de muestra y rechazos de valores inválidos. | Esquema y comprobación de relaciones. |
| LC-DAT-02 | **Conciliación de operaciones.** A y B; C-05, C-09. Seguir un pedido y una recarga desde solicitud hasta detalle, existencias, saldo y movimiento. | Conciliación antes/después e identificadores. |
| LC-DAT-03 | **Cargo único de paso.** B; C-08. Enviar dos veces el mismo evento con operador; comparar número de pasos, movimientos e importe; probar evento conflictivo. | VP-04, saldo inicial/final y conteos por event_id. |
| LC-DAT-04 | **Copia consistente.** A y B; C-09. Generar copia identificada; conservar hash e integridad; registrar conteos y totales en el punto de copia. | Copia, manifiesto, integridad y totales. |
| LC-DAT-05 | **Restauración y aceptación.** A y B; C-09. Restaurar en destino de práctica con procesos detenidos; comprobar datos y operaciones; medir tiempo y diferencias. | Prueba cronometrada, comparación y conclusión. |

## Programa INF: Infraestructura y configuración
Responsable: Alex David Tola Julian. Revisor: Omar Quispe Vargas.

| Papel | Procedimiento y criterio | Evidencia |
|---|---|---|
| LC-INF-01 | **Escucha y exposición.** A y B; C-10. Identificar procesos, interfaces y puertos; comprobar que el laboratorio se vincula a loopback y requiere activación. | Configuración efectiva y pruebas de acceso. |
| LC-INF-02 | **Raíces y archivos privados.** A y B; C-10. Examinar la raíz estática; intentar consultar esquema, base, sesión y código del servidor mediante rutas web. | Matriz de rutas y respuestas. |
| LC-INF-03 | **Depuración y cabeceras.** A y B; C-10. Comparar debug, CSP, anti-frame y nosniff; verificar que la interfaz sigue funcionando con la política corregida. | CM-06/CM-08, VP-07/VP-08 y cabeceras. |
| LC-INF-04 | **Configuración del ambiente.** A y B; C-10, C-11. Revisar variables, usuario de proceso y separación de datos; si se usa Compose, registrar configuración y digest efectivo. | Inventario de configuración y límites observados. |
| LC-INF-05 | **Demostración pública.** Vista estática; C-10. Inspeccionar el build y sus rutas; comprobar que no incluye API vulnerable, SQLite, originales institucionales o secretos. | Lista de salida y comprobación de rutas excluidas. |

## Programa GOB: Gobierno y documentación
Responsable: José Luis Gutiérrez Morales. Revisor: Jhamil Calixto Mamani Quea.

| Papel | Procedimiento y criterio | Evidencia |
|---|---|---|
| LC-GOB-01 | **Encargo y límites.** ENT y LAB; C-12. Relacionar objetivo, autorización, objetos, criterios y exclusiones con el trabajo asignado y el baseline. | Alcance, fuentes y acuerdo recibido. |
| LC-GOB-02 | **Riesgos y cobertura.** ENT y LAB; C-12. Vincular cada riesgo con control, prueba, responsable y evidencia; comprobar cobertura y justificación de selección. | Matriz riesgo/control/programa. |
| LC-GOB-03 | **Cambios y revisión.** A y B; C-12. Examinar commits, autoría y revisión; identificar versión anterior/corregida y evitar autoaprobación. | Historial y registro del revisor. |
| LC-GOB-04 | **Custodia de evidencia.** ENT y LAB; C-12. Revisar identificadores, hashes, acceso y conservación; comprobar que datos sensibles no se publican con el expediente. | Índice, manifiesto y comprobación de custodia. |
| LC-GOB-05 | **Comunicación y acciones.** ENT y LAB; C-12. Relacionar hallazgos validados, comentarios y acciones con el informe y reglas del manual; revisar responsables y plazos. | Matriz de entrega y referencias de resultados. |
