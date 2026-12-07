# Fase 3: Ejecutar y documentar

| Decisión operativa | Regla del equipo |
|---|---|
| Objeto | Chiqui Market (LAB-A), VíaPass (LAB-B) y documentación institucional autorizada (ENT) |
| Programa | Treinta procedimientos de PL-07, cinco por integrante |
| Versión de referencia | Commit 93a6733 del repositorio ketanolab-apps; anotar el hash completo y cualquier cambio posterior |
| Expediente | Este repositorio contiene las cédulas y evidencias publicables; el código está en ketanolab-apps |
| Resultado por procedimiento | Cédula con casos, evidencia, conclusión y revisión; puede documentar cumplimiento o limitación |
| Hallazgo | Se crea solo al sustentar una deficiencia; no existe cuota de vulnerabilidades |
| Entrega | Carpeta del dominio, control actualizado y envío al revisor asignado |

## 1. Lo que debe quedar listo antes de probar

Omar coordina el inicio. Cada integrante registra estas condiciones en la identificación de su primera cédula; GOB-01 conserva el soporte común del encargo y sus límites.

- Alcance y autorización de pruebas acordados con el responsable del laboratorio, con soporte y fecha efectivos. PL-01 y PL-11 son los instrumentos preparados; su elaboración no equivale a firma o aceptación.
- Acceso a ambos repositorios, instalación identificada y cuentas sintéticas para los roles que se examinarán.
- Lectura del programa individual, criterio concreto y muestra elegida. No basta con citar todo ISO o una categoría OWASP.
- Prueba legítima de arranque: ingresar, consultar un recurso propio y completar una operación ficticia. Alex comprueba instalación; Jhamil prepara el punto de datos recuperable.
- Copia o punto de partida identificable antes de modificar datos. Si comparten instalación, acordar turnos: no reiniciar, restaurar o restablecer mientras otro capture evidencia.
- Rama de trabajo documental y carpeta de evidencia. Identificar al revisor antes de entregar.

La copia NIT y el contraste del organigrama se tramitan en paralelo; no impiden por sí solos iniciar pruebas técnicas locales ya autorizadas. Si falta el requisito de una prueba concreta, registrar la limitación y continuar con las pruebas independientes.

## 2. Preparar los laboratorios

Los siguientes comandos se ejecutan en la raíz del **repositorio técnico ketanolab-apps**, no en el cartapacio documental. Usar la [guía técnica](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/blob/93a6733/README.md) y la [operación del laboratorio](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/blob/93a6733/docs/OPERACION.md). Requisitos de esa entrega: Node 24.x y PHP 8.2 o posterior con PDO_SQLite.

```powershell
git rev-parse HEAD
git status --short
node --version
php --version
npm ci --ignore-scripts
npm run baseline
npm run lab
```

Si PHP no está en PATH, utilizar su ejecutable real para consultar la versión y configurar `PHP_BIN` según la guía técnica. Conservar la salida del baseline y el estado de cambios locales; un hash de commit no describe por sí solo archivos modificados. En otra terminal iniciar `npm run secure` para la comparación. Ambos modos tienen bases independientes; preparar operaciones equivalentes.

| Aplicación | Modo vulnerable | Modo corregido |
|---|---|---|
| LAB-A | http://127.0.0.1:8081 | http://127.0.0.1:8181 |
| LAB-B | http://127.0.0.1:8082 | http://127.0.0.1:8182 |

Las cuentas ficticias están en la guía técnica. Mantener el laboratorio en acceso local. La demostración estática no reemplaza el backend para probar autenticación, SQL o integridad. Registrar la modalidad nativa o Docker; no mezclar copias de `runtime/` con volúmenes de Docker.

## 3. Crear y ejecutar una cédula

1. Copiar la [plantilla común](PLANTILLA_PAPEL_DE_TRABAJO.md) dentro del dominio y nombrarla, por ejemplo, `ACC/LC-ACC-01.md`. Conservar el código de PL-07.
2. Completar objetivo, riesgo, criterio específico y fuente, autor, sistema, modo, commit, entorno, fecha real, rol, muestra y selección.
3. Definir el resultado esperado **antes** de probar. Preparar un caso legítimo y el caso de contraste que corresponda.
4. Registrar cada paso realmente ejecutado y su resultado. Crear filas separadas para LAB-A/LAB-B y para cada modo aplicable. Usar subcasos como `A-01-V`, `A-01-C`, `B-01-V` y `B-01-C`; no mezclar observaciones de instalaciones distintas.
5. Capturar evidencia original suficiente: solicitud/respuesta, código y línea o función, datos antes/después, consulta o configuración. Una imagen sola puede no demostrar la causa ni la integridad.
6. Relacionar cada resultado con su evidencia y concluir por sistema. Lo no ejecutado conserva su estado y motivo; no se transforma en «conforme».
7. Actualizar el [control de ejecución](CONTROL_EJECUCION.md) y entregar al revisor.

Los escenarios CM/VP del catálogo orientan pruebas, pero no acreditan resultados. No copiar sus conclusiones ni las del portafolio histórico. Los tests del desarrollador aportan soporte técnico; el auditor identifica qué volvió a ejecutar y observar.

## 4. Guardar y referenciar evidencia

| Elemento | Convención |
|---|---|
| Cédula | `LC-ACC-01` y equivalentes del programa |
| Evidencia | `EV-ACC-01-001`, correlativo único dentro del papel; indicar sistema y modo en su registro |
| Archivo público | `ACC/evidencias/EV-ACC-01-001_LAB-A_vulnerable.json` o extensión pertinente |
| Índice de evidencia | Copia de la [plantilla de índice](PLANTILLA_INDICE_EVIDENCIAS.md) en `ACC/evidencias/INDICE.md` y equivalentes |
| Original restringido | Carpeta local `EVIDENCIA_RESTRINGIDA/`, ignorada por Git, o custodia acordada y accesible al revisor |
| Hallazgo validado | `H-001`; Omar asigna el correlativo compartido para evitar duplicados |
| Nueva prueba | `RT-001`, relacionada con hallazgo, papel, versión y evidencia |

Conservar la huella SHA-256 del archivo final que se registra. La copia pública y el original se identifican y calculan por separado; no atribuirles la misma huella si se anonimizaron. En PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath 'ruta-real-del-archivo'
```

El repositorio técnico ofrece una captura **GET** local de apoyo:

```powershell
npm run capture -- --system=LAB-A --mode=vulnerable --path=/api/products --paper=LC-COD-01
```

Su salida se guarda en `artifacts/` del repositorio técnico. Registrar su nombre y huella, revisar contenido y conservar la copia publicable en el dominio. No utilizar ese comando como evidencia de una solicitud POST/PATCH que no captura. Para pruebas con sesión, seguir la operación técnica sin publicar cookies, tokens ni su valor en comandos guardados. Una captura técnica no sustituye la cédula.

## 5. Revisar, validar hallazgos y comparar correcciones

El revisor comprueba criterio, muestra, pasos, evidencia y conclusión; reproduce el caso determinante cuando sea posible y registra su alcance de revisión. Si también implementó el componente o preparó el mismo papel, Omar reasigna la revisión a otro integrante y deja constancia. No se firma o marca revisión por otra persona.

- **Conforme en la muestra:** el resultado observado satisface el criterio en la cobertura indicada.
- **Deficiencia comprobada:** existe una diferencia sustentada; preparar la [ficha de hallazgo](HALLAZGOS/PLANTILLA_HALLAZGO.md) y someterla a revisión.
- **No aplicable justificado:** la condición no existe en el objeto o no corresponde al alcance, con soporte. La ausencia de una herramienta no demuestra esta categoría.
- **No evaluado por limitación:** no se pudo ejecutar o obtener evidencia suficiente; registrar motivo y efecto sobre la cobertura.

Separar causa sustentada de hipótesis, efecto observado de riesgo potencial y resultado de laboratorio de situación empresarial. Valorar P e I de 1 a 5 con el método de PL-05. Consolidar hallazgos con la misma causa sin perder sus cédulas de origen.

Para comparar una corrección usar la [plantilla de nueva prueba](REPRUEBAS/PLANTILLA_REPRUEBA.md). Ejecutar el caso que mostró la diferencia y una operación legítima con datos equivalentes. La existencia del modo corregido o un commit no acredita cierre. Esta comparación apoya la fase 3; la aceptación del plan de acción y el seguimiento formal se registran cuando ocurran.

## 6. Coordinar las entregas

| Momento relativo | Actividad y producto |
|---|---|
| Inicio del trabajo de campo | Autorización, baseline, cuentas, instalación y muestra identificadas |
| S2 y S3 del cronograma | Ejecución de procedimientos independientes y cédulas con evidencia |
| S3 y S4 | Revisión cruzada, ampliaciones necesarias y hallazgos sustentados |
| S4 y S5 | Comparaciones de correcciones, referencias del manual y entrega para informar |

GOB-05 y COD-05 dependen de resultados de otros dominios: comenzar con su estructura y completar la conclusión al recibir soportes. No simular comunicaciones, aprobaciones o revisiones aún no realizadas. Registrar horas efectivas en el control; las horas de PL-08 son presupuesto, no tiempo trabajado.

En el repositorio documental: actualizar la rama base, crear una rama como `fase3/acc-omar`, añadir solo archivos revisados y enviar un cambio para revisión. Un ejemplo de mensaje es `docs(ACC): documentar LC-ACC-01 con evidencia`. No subir originales privados, bases, sesiones ni reportes sin revisar.

## 7. Cuándo está listo el trabajo individual

- Cinco procedimientos con estado real, cédulas creadas al trabajar y conclusiones delimitadas; una limitación no cuenta como prueba realizada.
- Casos de ambos sistemas donde PL-07 lo indica, incluyendo operación legítima y contraste aplicable.
- Índice de evidencia con ubicación, huellas y custodia; enlaces o referencias que el revisor puede seguir.
- Hallazgos sustentados sin cuota fija, referencias a nuevas pruebas cuando se hayan ejecutado y aporte al manual cuando corresponda.
- Revisión efectivamente registrada, observaciones resueltas o abiertas con su efecto y control de ejecución actualizado.

Cada persona debe poder explicar objetivo, criterio, muestra, pasos, evidencia, conclusión y límites de su trabajo. Las instrucciones Markdown son operativas. Al preparar la impresión, conservar solo el contenido de la cédula en Word/PDF carta, con su código rojo en ambas esquinas y las [reglas de formato](../00_CONTROL/FORMATO_Y_MARCAS.md); sin copiar instrucciones o rutas.

[Equipo e instrucciones individuales](../../02_EQUIPO/README.md) · [PL-07](../02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) · [PL-09](../02_LEGAJO_PLANIFICACION/PL-09_EVIDENCIA_Y_REFERENCIAS.md)
