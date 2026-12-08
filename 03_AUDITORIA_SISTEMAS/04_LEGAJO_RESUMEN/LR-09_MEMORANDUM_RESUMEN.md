# LR-09 — Memorándum resumen de auditoría y verificación de procedimientos

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LR-09 |
| Responsable | Omar Quispe Vargas (coordinador) y revisores asignados de los seis programas |
| Revisor asignado | Amílcar Quispe Santos (integración de riesgos y calidad, PL-11) |
| Fecha de corte y revisión | Ejecución al 07/12/2026; revisión interna confirmada el 08/12/2026 |
| Objeto | Síntesis integral del encargo por fases, verificación de los 30 procedimientos de PL-07 y balance de supervisión y seguimiento |
| Estado de revisión | Revisado |

## 2. Síntesis ejecutiva del desarrollo del encargo

El encargo de auditoría de sistemas sobre **Ketanolab S.R.L.** y las aplicaciones académicas de referencia **Chiqui Market** (LAB-A) y **VíaPass** (LAB-B) se estructuró y completó a nivel técnico y documental en cuatro fases secuenciales:

| Fase | Legajo y alcance | Resultado consolidado al 07/12/2026 |
|---|---|---|
| 1. Conocer | Legajo permanente (LP-00 a LP-11 y anexos LP-02) | Quince documentos institucionales y de arquitectura emitidos; registros SIAT y SEPREC verificados con custodia local; separador LP-02-NIT reservado |
| 2. Planificar | Legajo de planificación (PL-00 a PL-11) | Doce documentos emitidos; 12 escenarios de riesgo (R01 a R12), 12 criterios operacionales (C-01 a C-12), 30 procedimientos y presupuesto de 190 horas |
| 3. Ejecutar | Legajo corriente (LC-ACC, COD, SUM, DAT, INF y GOB) | Treinta cédulas ejecutadas sobre el baseline 93a6733 con evidencias identificadas mediante SHA-256 y revisión cruzada registrada en los seis dominios |
| 4. Informar | Legajo de resumen (LR-00 a LR-09) | Nueve productos de cierre revisados (08/12/2026): 15 hallazgos validados (8 altos, 6 medios, 1 bajo), 2 observaciones técnicas, 6 recomendaciones gerenciales (LR-02), manual revisado con 4 reglas nuevas (LR-05), 16 acciones (LR-06) y 16 pruebas RT (LR-07) |

## 3. Verificación de cumplimiento de los treinta procedimientos (PL-07)

La coordinación y los revisores verificaron la existencia de cédula, criterio, muestra, evidencia, conclusión por objeto y marca de revisión en los treinta procedimientos programados:

| Papel | Responsable / Revisor | Criterio y riesgo | Resultado verificado en la muestra | Revisión |
|---|---|---|---|---|
| LC-ACC-01 | Omar Quispe / Alex Tola | C-01, C-04 · R01 | 20 casos: elusión SQL en login LAB-A V (H-001); rotación y modos C conformes (**V**, **R**) | Revisado |
| LC-ACC-02 | Omar Quispe / Alex Tola | C-02 · R02 | 38 casos: acceso IDOR a pedidos y vehículos ajenos en V (H-002); modos C conformes (**V**, **R**) | Revisado |
| LC-ACC-03 | Omar Quispe / Alex Tola | C-03 · R03 | 8 casos: asignación de rol (H-003) y paso por titular (H-004) en LAB-B V; C conforme (**V**, **R**) | Revisado |
| LC-ACC-04 | Omar Quispe / Alex Tola | C-04 · R07 | 14 casos: mutación sin CSRF (H-005) y cambio por GET (H-006) en V; logout y C conformes (**V**, **R**) | Revisado |
| LC-ACC-05 | Omar Quispe / Alex Tola | C-02, C-10 · R08 | 16 casos: reportes sin sesión en LAB-A V (H-007); bitácora y LAB-B conformes (**V**, **R**) | Revisado |
| LC-COD-01 | José L. Quispe / Amílcar Quispe | C-01, C-05 · R01 | 12 casos: búsqueda SQL concatenada en LAB-A V consolidada en H-001; C conforme (**V**, **R**) | Revisado |
| LC-COD-02 | José L. Quispe / Amílcar Quispe | C-06 · R05 | 6 ensayos DOM en LAB-A: XSS almacenado en reseñas V (H-008); `textContent` en C conforme (**V**, **R**) | Revisado |
| LC-COD-03 | José L. Quispe / Amílcar Quispe | C-05 · R04 | Compra y paso alterados a 1 centavo aceptados en V (H-009); cálculo servidor en C conforme (**V**, **R**) | Revisado |
| LC-COD-04 | José L. Quispe / Amílcar Quispe | C-07, C-10 · R08, R09 | CSV sin neutralizar en LAB-B V (H-010), errores internos en V (H-011) y obs. de unicidad (**V**, **R**) | Revisado |
| LC-COD-05 | José L. Quispe / Amílcar Quispe | C-12 · R12 | Contraste de diferencias D1 a D6 en V y C (RT-001, RT-008 a RT-011) e insumos para LR-05 (**V**, **R**) | Revisado |
| LC-SUM-01 | Amílcar Quispe / José L. Quispe | C-11 · R11 | Motores PHP, Node y SQLite identificados en nativo; Docker detenido documentado como límite (**V**, **R**) | Revisado |
| LC-SUM-02 | Amílcar Quispe / José L. Quispe | C-11 · R11 | Manifiestos y `package-lock` conformes; cero paquetes externos de producción en ambos sistemas (**V**, **R**) | Revisado |
| LC-SUM-03 | Amílcar Quispe / José L. Quispe | C-11 · R11 | Aviso CVE-2026-126714 aplicable a PHP 8.2.12 registrado como observación preventiva PA-016 (**V**, **R**) | Revisado |
| LC-SUM-04 | Amílcar Quispe / José L. Quispe | C-10, C-11 · R11 | Exclusiones Git y datos sintéticos conformes; recomendación de minimizar variables de entorno (**V**, **R**) | Revisado |
| LC-SUM-05 | Amílcar Quispe / José L. Quispe | C-11, C-12 · R11 | Clon limpio reproducible: verificación aprobada, 44/44 pruebas exitosas y 28 archivos estáticos (**V**, **R**) | Revisado |
| LC-DAT-01 | Jhamil Mamani / José L. Gutiérrez | C-08, C-09 · R06, R10 | 4 bases, 24 tablas y 43 ensayos por base conformes; falta `UNIQUE` en `event_id` de LAB-B V (**V**, **D**, **R**) | Revisado |
| LC-DAT-02 | Jhamil Mamani / José L. Gutiérrez | C-05, C-09 · R04, R10 | 20 conciliaciones transaccionales exactas; desvío CM-04 en V vinculado a H-009 (**V**, **D**, **R**) | Revisado |
| LC-DAT-03 | Jhamil Mamani / José L. Gutiérrez | C-08 · R06 | 5 cargos sobre el mismo evento E1 en LAB-B V (H-012) y cargo único en C (RT-012) (**V**, **D**, **R**) | Revisado |
| LC-DAT-04 | Jhamil Mamani / José L. Gutiérrez | C-09 · R10 | 4 copias aisladas con `integrity_check` satisfactorio, 24 conteos y 16 totales conciliados (**V**, **R**) | Revisado |
| LC-DAT-05 | Jhamil Mamani / José L. Gutiérrez | C-09 · R10 | Restauración conciliada en tres estados sobre 25 registros con tiempos medidos en local (**V**, **R**) | Revisado |
| LC-INF-01 | Alex Tola / Omar Quispe | C-10 · R08, R11 | 20 pruebas de red: escucha exclusiva en `127.0.0.1`, Host ajeno 403 y activación explícita de V (**V**, **R**) | Revisado |
| LC-INF-02 | Alex Tola / Omar Quispe | C-10 · R08 | 98 solicitudes GET con rutas privadas y traversal: 0 archivos internos expuestos en V y C (**V**, **R**) | Revisado |
| LC-INF-03 | Alex Tola / Omar Quispe | C-10 · R08, R11 | `/api/debug` expuesto (H-013), cabeceras ausentes en V (H-014) y `X-Powered-By` en LAB-A V/C (H-015) (**V**, **R**) | Revisado |
| LC-INF-04 | Alex Tola / Omar Quispe | C-10, C-11 · R11 | 4 instancias aisladas en puertos y bases `runtime/`; diferencias de versión PHP/Node documentadas (**V**, **R**) | Revisado |
| LC-INF-05 | Alex Tola / Omar Quispe | C-10 · R08, R11 | Demostración estática verificada: 28/28 archivos coinciden con `dist/` sin backend ni secretos (**V**, **R**) | Revisado |
| LC-GOB-01 | José L. Gutiérrez / Jhamil Mamani | C-12 · R12 | Alcance y baseline consistentes en PL-01/PL-07; autorización suscrita pendiente (CI-01) (**V**, **D**, **R**) | Revisado |
| LC-GOB-02 | José L. Gutiérrez / Jhamil Mamani | C-12 · R12 | 12 riesgos y 12 controles trazados a los 30 procedimientos; brechas intermedias cerradas al corte (**V**, **R**) | Revisado |
| LC-GOB-03 | José L. Gutiérrez / Jhamil Mamani | C-12 · R12 | Historial de commits y modos identificados; falta constancia previa de revisión del baseline (CI-02) (**V**, **D**, **R**) | Revisado |
| LC-GOB-04 | José L. Gutiérrez / Jhamil Mamani | C-12 · R12 | Integridad SHA-256 comprobada en 17/17 soportes GOB; reglas de custodia y saneamiento definidas (**V**, **R**) | Revisado |
| LC-GOB-05 | José L. Gutiérrez / Jhamil Mamani | C-12 · R12 | Insumos de trazabilidad, vinculación al manual, plan de acciones y minuta de entrega preparados (**V**, **D**, **R**) | Revisado |

## 4. Verificación de cobertura de riesgos y criterios (PL-05 y PL-06)

| Riesgo y criterio | Materia evaluada | Procedimientos ejecutados | Resultado de cobertura |
|---|---|---|---|
| R01 · C-01 | Autenticación y consultas parametrizadas | LC-ACC-01 y LC-COD-01 | Cubierto: H-001 en LAB-A V; LAB-B y modos C conformes |
| R02 · C-02 | Pertenencia de recursos por titular | LC-ACC-02 y LC-ACC-05 | Cubierto: H-002 (pedidos y vehículos) y H-007 (reportes) en V; modos C conformes |
| R03 · C-03 | Asignación y verificación de privilegios | LC-ACC-03 | Cubierto: H-003 y H-004 en LAB-B V; LAB-A y modos C conformes |
| R04 · C-05 | Integridad de precios y tarifas en servidor | LC-COD-03 y LC-DAT-02 | Cubierto: H-009 en ambos modos V; cálculo servidor en C conforme |
| R05 · C-06 | Salida segura en reseñas almacenadas | LC-COD-02 | Cubierto: H-008 en LAB-A V; `textContent` en C conforme (no aplica a LAB-B) |
| R06 · C-08 | Cargo único por evento de paso | LC-DAT-01 y LC-DAT-03 | Cubierto en secuencia HTTP/SQL: H-012 en LAB-B V; C conforme; concurrencia no ensayada |
| R07 · C-04 | Protección CSRF, métodos seguros y logout | LC-ACC-01 y LC-ACC-04 | Cubierto: H-005 y H-006 en V; rotación y cierre de sesión conformes |
| R08 · C-10 | Exposición de reportes, depuración, errores y cabeceras | LC-ACC-05, LC-COD-04 y LC-INF-01 a 05 | Cubierto: H-007, H-011, H-013 y H-014 en V; aislamiento local, traversal y demo estática conformes |
| R09 · C-07 | Neutralización de fórmulas en CSV | LC-COD-04 | Cubierto: H-010 en LAB-B V; C neutraliza prefijos principales con mejora menor `\0` |
| R10 · C-09 | Integridad referencial, copia y restauración | LC-DAT-01, LC-DAT-02, LC-DAT-04 y LC-DAT-05 | Cubierto en entorno local: copias íntegras y restauración conciliada sin hallazgos; RTO/RPO empresariales en CI-06 |
| R11 · C-11 | Identificación de ambientes, motores y componentes | LC-SUM-01 a 05 y LC-INF-03 a 05 | Cubierto en instalación nativa: H-015 (`X-Powered-By`) y obs. CVE-2026-126714 (PA-016); contenedores solo estático |
| R12 · C-12 | Trazabilidad documental, revisión, custodia y acciones | LC-COD-05 y LC-GOB-01 a 05 | Cubierto documentalmente; acuerdos y aceptación de la entidad trasladados a CI-01/CI-02 y LR-08 |

## 5. Control de supervisión, independencia y presupuesto de esfuerzo

| Dimensión de control (PL-08 y PL-11) | Comprobación realizada | Estado al cierre de preparación |
|---|---|---|
| Independencia en revisión de campo | Ningún auditor revisó sus propias cédulas: P1 (José L. Quispe ↔ Amílcar Quispe), P2 (Omar Quispe → INF, Alex Tola → ACC, Jhamil Mamani → GOB, José L. Gutiérrez → DAT) | Cumplido en los 30 papeles |
| Independencia en remediación y seguimiento | En LR-06 y LR-07 se separó al responsable propuesto de corrección del verificador independiente de cada prueba RT-001 a RT-016 | Cumplido en las 16 acciones |
| Presupuesto y registro de horas | 190 horas previstas en PL-08 (ACC 30, COD 36, SUM 32, DAT 32, INF 32, GOB 28); registro efectivo parcial consignado en LC-SUM-03 a 05 | Sin imputación de horas ficticias; pendiente completar horas reales individuales |

## 6. Limitaciones consolidadas y condición de paso al seguimiento

1. **Limitaciones técnicas registradas:** ausencia de ejecución en vivo de contenedores Docker/Compose (revisión declarativa realizada); falta de ensayo concurrente multi-hilo sobre `event_id` en LAB-B; y no comprobación de explotabilidad activa de CVE-2026-126714 sobre sesiones PHP. Ninguna de estas limitaciones invalida los quince hallazgos comprobados ni las conclusiones acotadas a la muestra nativa.
2. **Limitaciones institucionales registradas:** se encuentran pendientes la incorporación física de la copia LP-02-NIT, la validación por la empresa del organigrama funcional de referencia (LP-03) y la suscripción formal de comentarios, responsables y plazos por parte de Ketanolab S.R.L.
3. **Conclusión del coordinador y revisores:** se verificó la ejecución íntegra y trazable de los treinta procedimientos del programa PL-07 y la consistencia entre cédulas, evidencias, matriz de riesgos, informe técnico, carta de gerencia, manual revisado y plan de acción. Concluida y confirmada el 08/12/2026 la revisión interna de los documentos LR-01 a LR-09, resta generar los ejemplares impresos en formato carta para su entrega y presentación formal (LR-08) y para la posterior etapa de seguimiento de acciones acordadas (LR-07).

Marcas de auditoría empleadas: **V** verificado con soporte; **D** diferencia o limitación documentada; **I** indagación contrastada; **R** revisión cruzada registrada.

## 7. Referencias

- Marco normativo integrado del encargo (LP-07): ISO 19011, ISO/IEC 27001:2022, ISO/IEC 27002:2022, ISO/IEC 27003:2017, ISO/IEC 27005:2022, ISO 31000:2018, OWASP ASVS 5.0.0, OWASP Top 10:2025, OWASP MASVS, NIST SP 800-218 (SSDF v1.1), COBIT 2019, COSO 2013 y legislación boliviana de contexto (CPE, Ley 164, D.S. 1793, Ley 1322 y D.S. 24582).
- Planificación: PL-01, PL-02, PL-03, PL-05, PL-06, PL-07, PL-08, PL-09, PL-10 y PL-11.
- Ejecución: control general de los 30 procedimientos y cédulas LC-ACC-01 a LC-GOB-05.
- Cierre: LR-01 a LR-08.
