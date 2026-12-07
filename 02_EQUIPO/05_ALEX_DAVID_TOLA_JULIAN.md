# Alex David Tola Julián — Instrucciones de fase 3

| Asignación | Detalle |
|---|---|
| Función | Infraestructura y configuración |
| Programa | INF; cinco procedimientos LC-INF-01 a LC-INF-05 |
| Revisor asignado | Omar Quispe Vargas |
| Presupuesto del encargo | 32 horas previstas; registrar aparte las horas efectivas |
| Carpeta de trabajo | `03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/INF/` |

## Antes de empezar

Leer la [guía común de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md), [PL-07](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) y los [criterios PL-06](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-06_CONTROL_INTERNO.md). Confirmar alcance/autorización, commit real, instalación, cuentas sintéticas, muestra y punto de datos. Este archivo asigna trabajo; no acredita pruebas realizadas.

Comenzar por INF-01/02/04; avisar al equipo cuando la instalación sea utilizable. INF-05 puede cubrir salida local sin requerir despliegue.

## Procedimientos individuales

### 1. LC-INF-01 — Escucha y exposición

Identificar procesos, comandos de arranque, interfaces y puertos. Contrastar la configuración con la escucha efectiva en la máquina de prueba; verificar 127.0.0.1 y activación del modo vulnerable. Conservar salidas y límites de observación; no abrir túneles o publicar el backend para demostrar exposición.

**Criterio y cobertura de PL-07:** A y B; C-10. Identificar procesos, interfaces y puertos; comprobar que el laboratorio se vincula a loopback y requiere activación.

**Soporte mínimo:** Configuración efectiva y pruebas de acceso. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 2. LC-INF-02 — Raíces y archivos privados

Determinar la raíz pública y las rutas de servicio de cada aplicación. Seleccionar rutas de esquema, base, sesión y código según la estructura real y consultar su respuesta HTTP local. Guardar matriz de rutas y contraste con archivos; un 404 aislado no prueba que todas las rutas privadas estén protegidas.

**Criterio y cobertura de PL-07:** A y B; C-10. Examinar la raíz estática; intentar consultar esquema, base, sesión y código del servidor mediante rutas web.

**Soporte mínimo:** Matriz de rutas y respuestas. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 3. LC-INF-03 — Depuración y cabeceras

Registrar cabeceras y respuestas de error en ambos modos: CSP, anti-frame, nosniff y depuración. Verificar su contenido y funcionamiento de la interfaz con el control corregido. Coordinar errores con COD-04 y accesos a reportes con ACC-05 para consolidar causas sin duplicar resultados.

**Criterio y cobertura de PL-07:** A y B; C-10. Comparar debug, CSP, anti-frame y nosniff; verificar que la interfaz sigue funcionando con la política corregida.

**Soporte mínimo:** CM-06/CM-08, VP-07/VP-08 y cabeceras. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 4. LC-INF-04 — Configuración del ambiente

Inventariar variables no secretas, usuario del proceso, permisos relevantes y separación de datos por modo. Relacionar la configuración declarada con la efectiva; registrar la modalidad nativa o Compose y su digest si existe. No atribuir controles de Nginx, Vercel o nube que no formen parte de la instalación observada.

**Criterio y cobertura de PL-07:** A y B; C-10, C-11. Revisar variables, usuario de proceso y separación de datos; si se usa Compose, registrar configuración y digest efectivo.

**Soporte mínimo:** Inventario de configuración y límites observados. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 5. LC-INF-05 — Demostración pública

Inspeccionar el script y la salida real de build:preview, listando lo que se publicaría. Comprobar que se incluyen solo recursos estáticos y que no aparecen backend, SQLite, secretos o originales institucionales. Una revisión local no prueba un despliegue real; registrar URL y versión desplegadas solo si se recibe ese acceso.

**Criterio y cobertura de PL-07:** Vista estática; C-10. Inspeccionar el build y sus rutas; comprobar que no incluye API vulnerable, SQLite, originales institucionales o secretos.

**Soporte mínimo:** Lista de salida y comprobación de rutas excluidas. Añadir versión, fecha real, caso/sistema/modo y código EV.

## Qué crear y dónde entregarlo

1. Copiar la [plantilla de cédula](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) al iniciar cada procedimiento en [tu dominio](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/INF/README.md), con nombre `LC-INF-01.md` y correlativos hasta 05. Una cédula puede contener varios casos por sistema y modo, con conclusiones separadas.
2. Guardar soportes publicables en `INF/evidencias/` y completar su `INDICE.md` con la [plantilla de evidencias](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_INDICE_EVIDENCIAS.md). Identificar evidencia como `EV-INF-01-001`, calcular SHA-256 y conservar originales restringidos bajo custodia.
3. Actualizar tus cinco filas del [control de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md): estado real, cobertura, limitación, referencia y horas efectivas. No marcar revisión antes de recibirla.
4. Proponer una [ficha de hallazgo](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/PLANTILLA_HALLAZGO.md) solo con deficiencia sustentada; pedir a Omar correlativo H. Si comparas una corrección, documentar [nueva prueba](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/REPRUEBAS/PLANTILLA_REPRUEBA.md) con datos equivalentes y una operación legítima.
5. Entregar tu rama o cambio documental a **Omar Quispe Vargas**. Resolver observaciones y conservar registro de quién revisó, cuándo y qué comprobó.

## Coordinación y revisión que te corresponde

Apoyar la recepción técnica y mantener el inventario de instalaciones del equipo. Revisar el dominio ACC de Omar. Si implementaste el componente o preparaste el papel a revisar, informar a Omar para reasignar la revisión. No autoaprobarse.

## Cómo defender tu trabajo

Explicar en este orden: objetivo y riesgo; criterio concreto; muestra y selección; pasos ejecutados; evidencia que sustenta el resultado; conclusión por objeto; límite y corrección contrastada cuando exista. Cinco procedimientos no significan cinco hallazgos. Un control satisfactorio también se documenta; una prueba que no pudo realizarse conserva su limitación.

Antes de entregar, comprobar que otro integrante puede seguir tus pasos, abrir el soporte identificado y entender por qué concluiste. Para impresión usar Word/PDF carta con referencias rojas según la regla del cartapacio; este Markdown es la instrucción operativa.
