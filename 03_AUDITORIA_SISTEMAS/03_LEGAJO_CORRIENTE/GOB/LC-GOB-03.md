# LC-GOB-03 — Cambios y revisión

**Ketanolab S.R.L. | Legajo corriente | Dominio GOB**

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LC-GOB-03 |
| Autor | José Luis Gutiérrez Morales |
| Revisor asignado | Jhamil Calixto Mamani Quea |
| Fecha de consulta documental | 07/12/2026, Bolivia (UTC-4); hora exacta no registrada |
| Objeto | LAB-A Chiqui Market y LAB-B VíaPass |
| Modalidad | Inspección web de GitHub, sin instalación local |
| Versión | `93a673361d3a254faffdac4c8fd3999271635414`; padre visible `57940d7`; sin comprobación local del árbol de trabajo |
| Modos | Vulnerable y corregido en el mismo baseline |
| Alcance | PL-01, PL-10 y LC-GOB-01; revisión de fuentes públicas, sin pruebas activas |
| Criterio | PL-07 GOB-03; PL-06 C-12; ISO/IEC 27002:2022 controles 5.3, 8.4 y 8.32; NIST SP 800-218 PS.1 y PW.7; ISO 19011; COBIT 2019 BAI06 |
| Riesgo | R12 |
| Estado de revisión | Revisado |

## 2. Objetivo y criterio de aceptación

Determinar si los cambios seleccionados cuentan con versión y autor identificables, distinción entre modos del baseline y cambios posteriores, y revisión independiente documentada. Se considera satisfactoria la trazabilidad si cada cambio puede relacionarse con su antecedente, objeto, autor, evidencia y decisión de un revisor distinto, vinculada a la versión evaluada. Criterio específico: PL-06 C-12 y PL-07 GOB-03; guía individual, procedimiento 3. ISO/IEC 27002:2022, control 8.32, se utiliza como orientación complementaria de gestión de cambios; no se emite opinión de certificación.

## 3. Universo, muestra y preparación

| Campo | Registro |
|---|---|
| Universo visible | Tres commits de main, un PR técnico abierto con tres commits, 16 escenarios del catálogo |
| Muestra | Tres commits principales (censo visible), PR #1 (censo visible), seis escenarios: CM-01/02/04 y VP-01/02/04 |
| Justificación | Priorizar identidad, acceso y operaciones con impacto económico; cubrir ambas aplicaciones y el único PR visible |
| Cuentas | No se inició sesión en aplicaciones; no se emplearon credenciales |
| Datos iniciales y equivalencia | No aplicable a inspección estática; no se compararon estados de base ni resultados HTTP |
| Exclusiones | Producción, Vercel, datos reales, cambios remotos y pruebas activas |
| Limitaciones | Sin clon local, sin registros privados, sin reglas efectivas de protección ni ejecuciones CI verificadas; diff grande parcialmente oculto |

## 4. Casos y resultados

| Caso | Sistema / modo | Muestra y acción | Resultado esperado | Resultado observado | EV | Evaluación |
|---|---|---|---|---|---|---|
| GOB-03-01 | A/B; ambos | Tres commits; cadena de padres y cuentas | Versiones y autoría identificables | Cadena visible y baseline identificados | 001 | V: conforme en identificación documental |
| GOB-03-02A | A; ambos | CM-01, CM-02, CM-04; inspección estática | Diferenciar modos y cambios | Tres variantes en el mismo SHA | 002 | V: conforme en distinción documental |
| GOB-03-02B | B; ambos | VP-01, VP-02, VP-04; inspección estática | Diferenciar modos y cambios | Tres variantes en el mismo SHA | 002 | V: conforme en distinción documental |
| GOB-03-03 | A/B; ambos | Baseline; búsqueda de decisión independiente | Aprobación de otro revisor para SHA | Registro no localizado | 003 | No evaluado por limitación |
| GOB-03-04 | A/B; soporte DAT | PR técnico #1; apartado Reviewers | Revisión antes de integración | Abierto y sin revisiones visibles | 003 | D: revisión no registrada al corte; no acredita incumplimiento de integración |
| GOB-03-05 | A/B; ambos | Definición CI | Separar automatización de aprobación | CI definido; ejecución y aprobación no comprobadas | 003,005 | V: diseño; eficacia no evaluada |

## 5. Procedimiento ejecutado

| Paso | Caso | Acción y herramienta | Fecha | Evidencia |
|---|---|---|---|---|
| 1 | Todos | Consultar guía GOB, PL-06 y PL-07; definir muestra | 07/12/2026 | 005 F01–F03 |
| 2 | 01 | Abrir repositorio, páginas de commits y sus padres; comparar con EV-GOB-01-005 | 07/12/2026 | 001, 005 F04–F07 |
| 3 | 02A/B | Abrir catálogo y código PHP/Node fijados al SHA; identificar ramas condicionales | 07/12/2026 | 002, 005 F08–F10 |
| 4 | 03/04 | Revisar PR #1, commits, estado y revisores visibles | 07/12/2026 | 003, 005 F11–F12 |
| 5 | 05 | Inspeccionar definición del workflow CI | 07/12/2026 | 003, 005 F13 |
| 6 | Todos | Elaborar matrices, propuesta de control e índice; calcular hashes de soportes generados | 07/12/2026 | Soportes 001 a 005 e índice GOB |

Los comandos locales del soporte 005 son instrucciones de reproducción, no comandos ejecutados. No se emite hallazgo técnico adicional por las vulnerabilidades intencionales; su funcionamiento pertenece a los dominios responsables.

## 6. Evidencias y custodia

| Código EV | Archivo | SHA-256 | Clasificación |
|---|---|---|---|
| EV-GOB-03-001 | Historial de cambios del baseline | `b24833cba046a311802121477700d164feaaa237713d5cbabf51dc46fdda975c` | Derivado documental |
| EV-GOB-03-002 | Contraste estático de modos vulnerable y corregido | `eba47f99dbc0305caac8a44f7b88fede25a5d46f9105c5e894d361ab50d0ff95` | Derivado documental |
| EV-GOB-03-003 | Registro de revisión independiente en repositorio | `80764c765b6fff406dfee1ca84448689e5742c333d26d09cf6ad2eb3f5ca5502` | Derivado documental |
| EV-GOB-03-004 | Propuesta de control de cambios y separación | `eb202dac7f36f50ca9c238fedfd92a79cb4ae9ae798d0d2df44ace77f562693b` | Propuesta de mejora |
| EV-GOB-03-005 | Fuentes consultadas e instrucciones de reproducción | `59c910f5f0e8d07ce5e8a472e262dea4860f5928e628aa8960293f750ef09c16` | Derivado documental |

Origen y localizadores: EV-GOB-03-005; corte de revisión 07/12/2026. Custodia propuesta: carpeta GOB del expediente; entrega al auditor asignado. El índice contiene referencias y clasificación. No se descargaron originales externos ni se validaron sus hashes.

## 7. Análisis y conclusión por objeto

| Objeto | Criterio | Conclusión | Fundamento / límite |
|---|---|---|---|
| LAB-A, ambos modos | C-12 versión y trazabilidad | Conforme en la muestra documental de identificación y distinción de modos | EV-GOB-03-001/002; sin ejecución de controles |
| LAB-B, ambos modos | C-12 versión y trazabilidad | Conforme en la muestra documental de identificación y distinción de modos | EV-GOB-03-001/002; sin prueba de concurrencia |
| LAB-A/B, baseline | C-12 revisión independiente | No evaluado por limitación | EV-GOB-03-003; falta soporte de decisión y configuración efectiva |
| PR técnico DAT | C-12 revisión independiente | Observación de estado, no deficiencia de integración demostrada | EV-GOB-03-003; PR abierto sin revisión registrada |

**Conclusión global:** la versión y los cambios de los casos seleccionados son trazables a las fuentes públicas. La revisión independiente del baseline no puede acreditarse con el soporte examinado. No procede concluir conformidad integral ni afirmar autoaprobación. Se recomienda establecer y conservar el registro de aprobación por SHA y verificar las reglas de integración. EV-GOB-03-004 recoge una propuesta de mejora, no una política implementada. No se asigna correlativo H, RT ni PA sin validación del equipo. Referencias cruzadas: LC-GOB-01, LC-GOB-02, LC-GOB-04 y LC-GOB-05.

## 8. Revisión y resolución

| Revisor | Fecha de revisión | Alcance | Observaciones | Respuesta o soporte | Estado de revisión |
|---|---|---|---|---|---|
| Jhamil Calixto Mamani Quea | — | Revisión de la cédula por el integrante asignado | — | Confirmación de la coordinación del equipo | Revisado |

La revisión de la cédula queda registrada. La evaluación independiente de los soportes que el revisor produjo en DAT conserva la limitación indicada en el examen.

## 9. Registro de esfuerzo

Actividad documentada: inspección de fuentes públicas y elaboración de soportes, 07/12/2026. El auditor asignado debe registrar las horas efectivas de su propia ejecución y revisión; no se imputan horas estimadas como trabajadas.

Marcas: V = verificación documental; D = diferencia o estado documentado. No se aplica R de revisión efectuada.

**LC-GOB-03**
