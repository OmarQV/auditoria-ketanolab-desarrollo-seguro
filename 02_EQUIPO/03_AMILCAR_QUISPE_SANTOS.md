# Amílcar Quispe Santos — Instrucciones de fase 3

| Asignación | Detalle |
|---|---|
| Función | Componentes y riesgos |
| Programa | SUM; cinco procedimientos LC-SUM-01 a LC-SUM-05 |
| Revisor asignado | José Luis Quispe Vargas |
| Presupuesto del encargo | 32 horas previstas; registrar aparte las horas efectivas |
| Carpeta de trabajo | `03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/SUM/` |

## Antes de empezar

Leer la [guía común de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md), [PL-07](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) y los [criterios PL-06](../03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-06_CONTROL_INTERNO.md). Confirmar alcance/autorización, commit real, instalación, cuentas sintéticas, muestra y punto de datos. Este archivo asigna trabajo; no acredita pruebas realizadas.

Comenzar por SUM-01/02 y entregar inventario a Alex. SUM-03 depende de versiones verificadas; consultar fuentes oficiales al ejecutar.

## Procedimientos individuales

### 1. LC-SUM-01 — Inventario técnico

Obtener commit completo, estado de cambios, versiones de PHP/Node/SQLite, extensiones y módulos efectivos. Identificar componentes de ejecución, construcción y desarrollo por separado. Si usan Docker, registrar las imágenes y digest efectivos; no inventar dependencias del diseño antiguo.

**Criterio y cobertura de PL-07:** A y B; C-11. Registrar runtimes, extensiones, módulos, imágenes y acciones de integración realmente utilizados.

**Soporte mínimo:** Versión efectiva, fuente y componente. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 2. LC-SUM-02 — Dependencias y procedencia

Revisar los manifiestos, lockfile y rutas de carga realmente presentes. Distinguir módulos nativos, herramientas de desarrollo y paquetes de terceros; documentar fuente y relación con el componente ejecutado. Si no hay paquetes npm de aplicación, demostrarlo y no convertir el resultado en una vulnerabilidad.

**Criterio y cobertura de PL-07:** A y B; C-11. Revisar lockfile, origen de componentes y rutas de carga; distinguir módulos nativos de paquetes externos.

**Soporte mínimo:** Inventario y lockfile del baseline. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 3. LC-SUM-03 — Avisos aplicables

Consultar avisos oficiales de los componentes identificados; registrar URL, fecha de consulta, rango afectado, versión instalada, plataforma y condiciones necesarias. Concluir aplicable, no aplicable o sin evidencia suficiente para cada aviso seleccionado. Un resultado de escáner o un incidente general de npm no demuestra afectación del laboratorio.

**Criterio y cobertura de PL-07:** A y B; C-11. Contrastar versiones verificadas con avisos oficiales; documentar plataforma y condición de exposición antes de atribuir CVE.

**Soporte mínimo:** Aviso, versión y análisis de aplicabilidad. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 4. LC-SUM-04 — Datos y configuración de entrega

Examinar .gitignore, configuración de salida y archivos realmente versionados o incluidos en el build. Comprobar separación de datos ficticios, variables, sesiones, copias y artefactos. Si se encuentra un dato sensible, preservar su referencia con custodia y compartir solo una copia saneada; coordinar alcance de build con Alex.

**Criterio y cobertura de PL-07:** A y B; C-10, C-11. Revisar exclusiones de Git/build y uso de datos ficticios; comprobar separación de variables, sesiones y copias.

**Soporte mínimo:** Configuración y lista de archivos examinados. Añadir versión, fecha real, caso/sistema/modo y código EV.

### 5. LC-SUM-05 — Reproducibilidad

Reproducir una copia limpia del baseline, registrando requisitos, pasos y salida de arranque. Distinguir fallas de instalación de diferencias funcionales; documentar qué pruebas técnicas se ejecutaron y su resultado. Entregar el inventario conciliado a Alex y relacionar componentes/cambios con la matriz de riesgos de Omar.

**Criterio y cobertura de PL-07:** A y B; C-12. Instalar desde una copia limpia del baseline; comprobar arranque y consistencia entre manifiesto, código y pruebas.

**Soporte mínimo:** Manifiesto, procedimiento y resultado reproducido. Añadir versión, fecha real, caso/sistema/modo y código EV.

## Qué crear y dónde entregarlo

1. Copiar la [plantilla de cédula](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) al iniciar cada procedimiento en [tu dominio](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/SUM/README.md), con nombre `LC-SUM-01.md` y correlativos hasta 05. Una cédula puede contener varios casos por sistema y modo, con conclusiones separadas.
2. Guardar soportes publicables en `SUM/evidencias/` y completar su `INDICE.md` con la [plantilla de evidencias](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_INDICE_EVIDENCIAS.md). Identificar evidencia como `EV-SUM-01-001`, calcular SHA-256 y conservar originales restringidos bajo custodia.
3. Actualizar tus cinco filas del [control de ejecución](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/CONTROL_EJECUCION.md): estado real, cobertura, limitación, referencia y horas efectivas. No marcar revisión antes de recibirla.
4. Proponer una [ficha de hallazgo](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/HALLAZGOS/PLANTILLA_HALLAZGO.md) solo con deficiencia sustentada; pedir a Omar correlativo H. Si comparas una corrección, documentar [nueva prueba](../03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/REPRUEBAS/PLANTILLA_REPRUEBA.md) con datos equivalentes y una operación legítima.
5. Entregar tu rama o cambio documental a **José Luis Quispe Vargas**. Resolver observaciones y conservar registro de quién revisó, cuándo y qué comprobó.

## Coordinación y revisión que te corresponde

Consolidar riesgos y revisar trazabilidad con Omar, sin modificar conclusiones de otros autores. Revisar el dominio COD de José Luis Quispe. Si implementaste el componente o preparaste el papel a revisar, informar a Omar para reasignar la revisión. No autoaprobarse.

## Cómo defender tu trabajo

Explicar en este orden: objetivo y riesgo; criterio concreto; muestra y selección; pasos ejecutados; evidencia que sustenta el resultado; conclusión por objeto; límite y corrección contrastada cuando exista. Cinco procedimientos no significan cinco hallazgos. Un control satisfactorio también se documenta; una prueba que no pudo realizarse conserva su limitación.

Antes de entregar, comprobar que otro integrante puede seguir tus pasos, abrir el soporte identificado y entender por qué concluiste. Para impresión usar Word/PDF carta con referencias rojas según la regla del cartapacio; este Markdown es la instrucción operativa.
