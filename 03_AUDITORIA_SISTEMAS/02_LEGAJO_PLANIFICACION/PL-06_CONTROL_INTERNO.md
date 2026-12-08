# Matriz de criterios y controles

## Criterios operacionales

| Código | Control esperado | Evidencia de comprobación |
|---|---|---|
| C-01 | La entrada del usuario no altera una consulta de autenticación | Consulta parametrizada y prueba de credencial inválida |
| C-02 | Cada rol accede a los recursos que le corresponden | Cuenta/recurso propio y ajeno; respuesta del servidor |
| C-03 | Los privilegios se asignan desde funciones autorizadas | Cambio de rol y operación de titular/operador |
| C-04 | Sesión y mutaciones se verifican, con cierre efectivo | Token, método de cambio y acceso posterior al logout |
| C-05 | Precio y tarifa proceden del dato autorizado | Petición modificada y total persistido |
| C-06 | La salida no ejecuta HTML de una reseña | Dato guardado, DOM y representación corregida |
| C-07 | CSV neutraliza entradas con prefijo de fórmula | Exportación con texto de prueba y contenido del archivo |
| C-08 | Un evento de paso genera un único cargo | Restricción, conteo y variación del saldo |
| C-09 | Restricciones y recuperación preservan integridad | Consultas, copia, restauración y conciliación |
| C-10 | Exposición, cabeceras y ambientes responden al alcance | Configuración, rutas y respuestas verificadas |
| C-11 | Componentes y versiones tienen procedencia verificable | Inventario, lockfile, runtime y avisos aplicables |
| C-12 | El trabajo conserva versión, autor, revisión y trazabilidad | Cambio, papel, evidencia, conclusión y acción |

## Relación con las referencias

Las materias de autenticación, autorización, entradas, salidas y lógica de negocio se contrastan con requisitos seleccionados de OWASP ASVS 5.0.0 y prácticas de NIST SP 800-218 (SSDF v1.1). La gestión de acceso, configuración, respaldo, cambios, pruebas y documentación se relaciona con los controles pertinentes de ISO/IEC 27001:2022 e ISO/IEC 27002:2022, siguiendo las directrices metodológicas de ISO 19011. El marco completo se identifica en LP-07.

## Registro de evaluación

En cada papel se distingue diseño del control y funcionamiento observado. Las categorías de conclusión son: conforme en la cobertura examinada, deficiencia sustentada, no aplicable con fundamento o no evaluado por limitación identificada. La selección y el criterio específico se registran antes de concluir.
