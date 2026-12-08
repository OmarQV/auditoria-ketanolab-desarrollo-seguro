# LR-3 — Matriz de hallazgos y riesgos

## 1. Propósito y alcance

Esta matriz consolida las deficiencias comprobadas en el dominio de código y aplicación a partir de las cédulas LC-COD-01 a LC-COD-05. Cada registro compara la condición observada con el criterio aplicado, identifica la causa sustentada o su ausencia de determinación, describe el efecto y el riesgo, y propone la acción de corrección con su criterio de cierre.

La cobertura corresponde a las seis diferencias documentadas en los laboratorios LAB-A Chiqui Market y LAB-B VíaPass, ejecutados sobre el commit 93a6733 con datos sintéticos. No se atribuyen resultados a sistemas de producción de Ketanolab. Los demás dominios se incorporarán cuando sus cédulas estén revisadas.

| Campo | Registro |
|---|---|
| Fuente | Cédulas LC-COD-01 a LC-COD-05, evidencias EV-001 a EV-064 |
| Autor de las cédulas de origen | José Luis Quispe Vargas |
| Revisor asignado | Amílcar Quispe Santos |
| Fecha de corte | 07/12/2026 |
| Estado | Propuesto; pendiente de revisión y de asignación del correlativo definitivo |
| Valoración | Probabilidad e impacto de 1 a 5; nivel P × I: 1–4 bajo, 5–9 medio, 10–16 alto, 17–25 crítico |

Los códigos H-COD son referencias provisionales de esta matriz. El correlativo compartido lo asigna el coordinador después de sustentar y revisar cada deficiencia.

## 2. Resumen de hallazgos

| Referencia | Hallazgo | Objeto | P | I | Nivel | Estado |
|---|---|---|---|---|---|---|
| H-COD-01 | Inyección SQL en la búsqueda de catálogo | LAB-A | 4 | 4 | Alto | Abierto |
| H-COD-02 | Ejecución de código en reseñas almacenadas | LAB-A | 3 | 4 | Alto | Abierto |
| H-COD-03 | Importe de la operación fijado por el cliente | LAB-A y LAB-B | 4 | 3 | Alto | Abierto |
| H-COD-04 | Fórmula inyectada en la exportación CSV | LAB-B | 3 | 2 | Medio | Abierto |
| H-COD-05 | Exposición de mensajes internos de error | LAB-A y LAB-B | 3 | 3 | Medio | Abierto |
| H-COD-06 | Validación de unicidad ausente | LAB-A y LAB-B | — | — | Observación | Abierto |

## 3. Hallazgos

### H-COD-01 — Inyección SQL en la búsqueda de catálogo

| Campo | Registro |
|---|---|
| Objeto | LAB-A Chiqui Market, modo vulnerable; ruta de búsqueda del catálogo |
| Condición | La búsqueda arma la consulta concatenando el texto recibido del usuario. Con la entrada `zz%' OR 1=1 --` el servidor devolvió los 12 productos del catálogo en lugar de una lista vacía; el resultado se repitió en una segunda ejecución y quedó documentado con captura de pantalla. En el modo corregido, la misma entrada devuelve una lista vacía. |
| Criterio | PL-6 C-01; OWASP ASVS 5.0.0 v5.0.0-1.2.4; ISO/IEC 27002:2022 control 8.28; NIST SP 800-218 PW.5.1. |
| Causa | Defecto de codificación: la consulta se construye por concatenación en lugar de usar parámetros enlazados. No se determinó la causa organizacional que permitió su introducción; no se atribuye sin evidencia. |
| Efecto y riesgo | La entrada del usuario altera la estructura de la consulta y amplía el conjunto de resultados; en la muestra se expusieron los 12 productos sin sesión. Riesgo R01: probabilidad 4, impacto 4, nivel alto. El alcance probado fue la lectura del catálogo; no se acreditó acceso a otras tablas ni escritura. |
| Recomendación | Sustituir la concatenación por consultas parametrizadas en todas las rutas que reciben texto; validar el término de búsqueda en el servidor; incorporar revisión de código y una prueba automatizada de inyección antes de integrar. Criterio de cierre: la misma entrada devuelve cero filas en la versión corregida y la búsqueda legítima conserva su resultado, con nueva prueba documentada. Regla R-14 del manual. |
| Evidencia | EV-003, EV-018, EV-019, EV-020; EV-062 y EV-064. |
| Estado | Abierto. La corrección observada en el modo corregido es una rama de comparación, no un cambio aprobado ni desplegado. |

### H-COD-02 — Ejecución de código en reseñas almacenadas

| Campo | Registro |
|---|---|
| Objeto | LAB-A Chiqui Market, modo vulnerable; alta y representación de reseñas |
| Condición | El servidor guarda la reseña y la lista con la indicación de interpretar HTML; el cliente la inserta como HTML. Una reseña con una marca de imagen y un atributo de evento ejecutó código al recargar la página y dejó una marca visible. En el modo corregido la misma reseña se muestra como texto literal, sin crear elementos ni ejecutar código. |
| Criterio | PL-6 C-06; OWASP ASVS 5.0.0 v5.0.0-3.2.2, v5.0.0-1.2.1 y v5.0.0-1.1.2; ISO/IEC 27002:2022 control 8.28; NIST SP 800-218 PW.5.1. |
| Causa | Defecto de codificación en la salida: el contenido del usuario se inserta como HTML sin codificar. No se determinó la causa organizacional. |
| Efecto y riesgo | Cualquier usuario con sesión puede publicar una reseña que ejecuta código en el navegador de quien abre la tienda, aunque ese visitante no tenga sesión. La prueba usó un marcador inofensivo; no se probó robo de sesión. La cookie de sesión es HttpOnly, lo que limita uno de los efectos posibles, pero no la ejecución. Riesgo R05: probabilidad 3, impacto 4, nivel alto. |
| Recomendación | Codificar la salida según el contexto y usar funciones de texto seguro en el navegador; reservar la inserción de HTML para contenido sanitizado; mantener la política de seguridad de contenido como defensa en profundidad. Criterio de cierre: la reseña se muestra como texto, no se crean elementos y no se ejecutan eventos. Regla R-15 del manual. |
| Evidencia | EV-023, EV-024, EV-027 a EV-030; EV-062 y EV-064. |
| Estado | Abierto. |

### H-COD-03 — Importe de la operación fijado por el cliente

| Campo | Registro |
|---|---|
| Objeto | LAB-A Chiqui Market y LAB-B VíaPass, modo vulnerable; precio del pedido y tarifa del paso |
| Condición | En LAB-A el servidor toma el precio enviado en la petición cuando existe; un pedido de un producto de 4200 se guardó con total 1. En LAB-B el servidor toma la tarifa enviada en lugar de la tarifa de la categoría; un paso de 800 se cobró a 1 y el movimiento registró −1. En el modo corregido ambos sistemas ignoran el importe enviado y usan el valor autorizado. |
| Criterio | PL-6 C-05; OWASP ASVS 5.0.0 v5.0.0-2.2.2, v5.0.0-2.2.3, v5.0.0-2.3.2 y v5.0.0-8.2.3; ISO/IEC 27002:2022 control 8.28; NIST SP 800-218 PW.5.1; regla funcional de precio y tarifa del servidor. |
| Causa | Defecto de diseño y codificación: el servidor confía en un importe controlado por el cliente en lugar de calcularlo con los valores autorizados de la base. No se determinó la causa organizacional. |
| Efecto y riesgo | Un comprador puede fijar el precio de un producto y quien registra un paso puede fijar la tarifa, con impacto directo en el importe persistido, el stock y el saldo. Riesgo R04: probabilidad 4, impacto 3, nivel alto. La muestra usó un producto y una categoría; no se probaron precios en cero ni carritos con varios artículos. |
| Recomendación | Calcular precios, tarifas, descuentos y totales exclusivamente en el servidor con los valores de la base; ignorar o rechazar los importes enviados por el cliente; validar la regla de negocio antes de persistir. Criterio de cierre: la petición alterada conserva el importe autorizado y la operación legítima no cambia. Regla nueva propuesta en el manual. |
| Evidencia | EV-032 a EV-035 y EV-038 a EV-041; EV-062 y EV-064. |
| Estado | Abierto. Consolida dos cédulas de origen por causa común. |

### H-COD-04 — Fórmula inyectada en la exportación CSV

| Campo | Registro |
|---|---|
| Objeto | LAB-B VíaPass, modo vulnerable; exportación del historial en CSV |
| Condición | La función que prepara las celdas no neutraliza los valores que empiezan por el signo igual. El archivo exportado contiene `"=1+1 COD04"` sin la comilla simple de protección. En el modo corregido la misma celda se exporta como `"'=1+1 COD04"`. |
| Criterio | PL-6 C-07; OWASP ASVS 5.0.0 v5.0.0-1.2.10; ISO/IEC 27002:2022 control 8.28; NIST SP 800-218 PW.5.1. |
| Causa | Defecto de codificación: la exportación no aplica la neutralización de prefijos de fórmula. No se determinó la causa organizacional. |
| Efecto y riesgo | Un titular puede incluir una fórmula en un dato que luego se exporta; al abrir el archivo en una hoja de cálculo, la fórmula se evalúa en el equipo de quien lo recibe. El alcance depende de la distribución del reporte. Riesgo R09: probabilidad 3, impacto 2, nivel medio. El archivo se analizó como texto y no se abrió en una hoja de cálculo para no ejecutar fórmulas. |
| Recomendación | Anteponer una comilla simple a todo valor que inicie con `=`, `+`, `-`, `@`, tabulación o carácter nulo en toda exportación; probar los cinco prefijos; documentar la regla en el manual. Criterio de cierre: la celda exportada queda neutralizada y el reporte conserva su contenido legítimo. Regla nueva propuesta. |
| Evidencia | EV-043 a EV-046 y EV-054 a EV-057; EV-062 y EV-064. |
| Estado | Abierto. La corrección de referencia no cubre el carácter nulo. |

### H-COD-05 — Exposición de mensajes internos de error

| Campo | Registro |
|---|---|
| Objeto | LAB-A Chiqui Market y LAB-B VíaPass, modo vulnerable; manejo de errores no controlados |
| Condición | Los manejadores generales devuelven al usuario el mensaje interno de la excepción. Un correo duplicado expuso el código SQLSTATE, la tabla y la columna `users.email`; una placa duplicada expuso la restricción `UNIQUE constraint failed: vehicles.plate`. En el modo corregido ambos sistemas devuelven el mensaje genérico «No se pudo completar la operación.». |
| Criterio | PL-6 C-10; OWASP ASVS 5.0.0 v5.0.0-16.5.1 y v5.0.0-16.5.3; ISO/IEC 27002:2022 control 8.28; NIST SP 800-218 PW.5.1. |
| Causa | Defecto de manejo de errores: el mensaje de la excepción se propaga a la respuesta del usuario. No se determinó la causa organizacional. |
| Efecto y riesgo | Se revelan el motor de base de datos, restricciones, tablas y columnas, lo que facilita preparar ataques más precisos. Riesgo R08: probabilidad 3, impacto 3, nivel medio. Solo se probaron errores imprevistos por duplicado y una entrada de búsqueda; no se recorrieron todas las rutas. |
| Recomendación | Devolver un mensaje genérico al usuario y registrar el detalle solo en el registro interno; validar los duplicados antes de escribir para responder con un error funcional en lugar de un error interno. Criterio de cierre: el error imprevisto no expone información interna y el caso previsible devuelve un mensaje funcional. Regla R-18 y ampliación de R-13 del manual. |
| Evidencia | EV-047 a EV-050 y EV-058 a EV-061; EV-062 y EV-064. |
| Estado | Abierto respecto de la exposición. Persiste la observación del error interno por duplicado. |

### H-COD-06 — Validación de unicidad ausente

| Campo | Registro |
|---|---|
| Objeto | LAB-A Chiqui Market y LAB-B VíaPass; alta de correo y de placa |
| Condición | Los duplicados de correo en LAB-A y de placa en LAB-B terminan en un error interno porque la existencia no se comprueba antes de escribir. En el modo corregido el mensaje es genérico, pero el estado de la respuesta sigue siendo de error interno. |
| Criterio | Validación de entrada y unicidad en el servidor: OWASP ASVS 5.0.0 v5.0.0-2.2.1; regla R-13 del manual. |
| Causa | Defecto de validación: no se verifica la unicidad antes de la escritura. No se determinó la causa organizacional. |
| Efecto y riesgo | El usuario recibe un error interno en un caso previsible; en el modo corregido no hay exposición de información, pero la respuesta no es funcional. No valorado en la matriz de planificación; se registra como observación de control interno. |
| Recomendación | Validar la unicidad y responder con un error funcional y un mensaje comprensible; añadir la prueba de duplicado al conjunto de verificación. Criterio de cierre: el duplicado devuelve un error funcional sin alterar datos. |
| Evidencia | EV-047 a EV-050 y EV-060 a EV-061. |
| Estado | Observación; no constituye por sí sola una deficiencia de exposición. |

## 4. Conclusión general

Las cinco deficiencias sustentadas comparten una causa técnica común: el servidor o la interfaz aceptan datos del usuario sin aplicar el control correspondiente en el punto donde se usan. Las tres de mayor nivel —inyección SQL, ejecución de código en reseñas e importe fijado por el cliente— afectan la confidencialidad del catálogo, la integridad de la sesión del visitante y la exactitud del importe cobrado. Las dos restantes amplían la superficie de ataque y la exposición de información técnica.

Las correcciones identificadas en el modo corregido del mismo commit muestran que los controles son viables, pero no acreditan el cierre de los hallazgos ni su aceptación por la entidad: esa rama es un escenario de comparación y el seguimiento corresponde al plan de acción y a las nuevas pruebas. El riesgo se mantiene en el nivel registrado hasta que una versión aprobada y desplegada sea verificada con evidencia.

## 5. Limitaciones

- La cobertura se limita a las seis diferencias del dominio de código y aplicación; los demás dominios aún no tienen cédulas revisadas.
- Las pruebas se ejecutaron en laboratorios locales con datos sintéticos; no describen sistemas de producción de Ketanolab.
- La valoración de probabilidad e impacto proviene de la matriz de planificación y orienta la cobertura; no es una estimación de pérdidas reales.
- La causa organizacional de cada defecto no fue determinada; solo se sustenta la causa técnica observada en el código y en las respuestas del sistema.
- No se probaron todas las rutas, todos los prefijos de fórmula ni todas las variantes de explotación; cada registro indica su alcance y su límite.
