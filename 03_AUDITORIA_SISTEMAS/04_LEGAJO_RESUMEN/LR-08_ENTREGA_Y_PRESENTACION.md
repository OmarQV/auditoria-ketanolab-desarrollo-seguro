# LR-08 — Acta de cierre, entrega y presentación

## 1. Identificación

| Campo | Registro |
|---|---|
| Código | LR-08 |
| Destinatario | Ketanolab S.R.L. — Roger Dante Prado Lafuente (propietario e interlocutor) |
| Responsable | Omar Quispe Vargas (coordinador del equipo auditor) |
| Revisor asignado | José Luis Gutiérrez Morales |
| Fecha de preparación y revisión | Preparación al 07/12/2026; revisión confirmada el 08/12/2026 |
| Objeto | Inventario formal de entregables del cartapacio, condiciones de custodia, pauta de presentación final y constancia de entrega |
| Estado de revisión | Revisado; paquete preparado para el acto formal de entrega y presentación |

## 2. Composición del cartapacio preparado para entrega

El expediente completo de la auditoría de sistemas se organiza en cuatro legajos correlativos, con hojas tamaño carta identificadas en sus esquinas superior e inferior por el código de referencia en rojo:

| Orden y legajo | Rango de referencias | Contenido consolidado al cierre |
|---|---|---|
| 1. Legajo permanente | LP-00 a LP-11 y LP-02-NIT, LP-02-SIAT, LP-02-SEPREC | Carátula, índice y quince documentos de contexto institucional, servicios, inventario, arquitectura, criterios normativos, titularidad, antecedentes, guía y roles |
| 2. Legajo de planificación | PL-00 a PL-11 | Carátula, índice y doce documentos con alcance, responsabilidades, memorándum, relevamiento, riesgos R01 a R12, criterios C-01 a C-12, treinta procedimientos, cronograma de 190 horas, evidencia, laboratorio y supervisión |
| 3. Legajo corriente | LC-ACC, LC-COD, LC-SUM, LC-DAT, LC-INF y LC-GOB (01 a 05) | Treinta cédulas ejecutadas con revisión cruzada registrada, fichas de hallazgo H-001 a H-015 e índices de evidencias EV con huellas SHA-256 |
| 4. Legajo de resumen | LR-00 a LR-09 | Carátula, índice y nueve productos de cierre técnico, institucional y metodológico detallados en la sección 3 |

## 3. Relación de productos del legajo de resumen

| Código | Producto entregable | Responsable de elaboración | Revisor asignado |
|---|---|---|---|
| LR-01 | Informe de auditoría, resumen ejecutivo y detalle técnico | Omar Quispe Vargas y autores | Amílcar Quispe Santos |
| LR-02 | Carta de gerencia y recomendaciones de control interno | Omar Quispe Vargas | José Luis Gutiérrez Morales |
| LR-03 | Matriz de hallazgos y riesgos | Amílcar Quispe Santos | Omar Quispe Vargas |
| LR-04 | Validación de hechos y comentarios de la empresa | Omar Quispe Vargas | José Luis Gutiérrez Morales |
| LR-05 | Manual de Desarrollo Seguro (edición revisada KL-MDS-01) | José Luis Quispe Vargas y equipo | Omar Quispe Vargas |
| LR-06 | Plan de acción, responsables y plazos | Omar Quispe Vargas y responsables | José Luis Gutiérrez Morales |
| LR-07 | Correcciones, nuevas pruebas y estado de seguimiento | José Luis Quispe Vargas y auditores | Omar Quispe Vargas |
| LR-08 | Acta de cierre, entrega y presentación | Omar Quispe Vargas | José Luis Gutiérrez Morales |
| LR-09 | Memorándum resumen de auditoría y verificación de procedimientos | Omar Quispe Vargas y revisores | Amílcar Quispe Santos |

## 4. Condiciones de custodia, reserva y delimitación de uso

1. **Separación entre laboratorio y operación empresarial:** los resultados técnicos de LR-01, LR-03, LR-06 y LR-07 describen únicamente el comportamiento de los laboratorios académicos Chiqui Market (LAB-A) y VíaPass (LAB-B) en el commit 93a6733 con datos sintéticos. Ningún hallazgo técnico se presenta como vulnerabilidad observada en sistemas productivos de Ketanolab S.R.L. ni de sus clientes.
2. **Custodia de documentos registrales y evidencias restringidas:** los ejemplares originales de la certificación tributaria SIAT y del certificado SEPREC permanecen bajo custodia local restringida, publicándose en el cartapacio únicamente sus síntesis institucionales (LP-02-SIAT y LP-02-SEPREC). El separador LP-02-NIT queda reservado para la incorporación física de la copia del NIT, y la captura cruda EV-INF-03-ORIG se resguarda fuera de difusión pública conforme a PL-09 y R-47 de LR-05.
3. **Uso seguro de entornos de demostración:** la demostración visual publicada es exclusivamente estática y carece de backend activo, secretos o bases de datos; las variantes vulnerables de los laboratorios se ejecutan únicamente en interfaz local (`127.0.0.1`) con fines académicos y de verificación.

## 5. Programa de presentación y defensa de resultados

La exposición de cierre integra la defensa colegiada e individual de los seis auditores y la sesión de comunicación institucional prevista en LC-GOB-05 (referencia MC-001/2026, fecha objetivo propuesta 09/12/2026):

| Bloque | Contenido expuesto | Integrantes responsables |
|---|---|---|
| 1. Apertura y alcance | Contexto institucional, delimitación empresa frente a laboratorio, riesgos PL-05 y metodología | Omar Quispe Vargas y José Luis Gutiérrez Morales |
| 2. Accesos y código | Demostración de evidencia y contraste V/C en autenticación, pertenencia, roles, CSRF, SQL, XSS, precios y CSV (H-001 a H-011) | Omar Quispe Vargas y José Luis Quispe Vargas |
| 3. Datos, entorno y componentes | Integridad, idempotencia de eventos, copias y restauración (H-012), configuración, cabeceras y demo estática (H-013 a H-015), cadena de suministro y reproducibilidad | Jhamil Calixto Mamani Quea, Alex David Tola Julian y Amílcar Quispe Santos |
| 4. Cierre gerencial y manual | Carta de gerencia (LR-02), Manual de Desarrollo Seguro revisado (LR-05), plan de acción (LR-06) y régimen de seguimiento (LR-07) | José Luis Quispe Vargas, Omar Quispe Vargas y equipo completo |

## 6. Registro del acto de entrega y recepción

Los siguientes campos se completan exclusivamente al celebrarse la entrega formal con el destinatario, sin atribuir conformidad previa a la suscripción efectiva:

| Concepto del acto | Registro efectivo |
|---|---|
| Fecha, hora y modalidad de entrega | Espacio reservado al acto efectivo |
| Ejemplares entregados | Cartapacio impreso y editable (LP, PL, LC y LR) y Manual de Desarrollo Seguro KL-MDS-01 (LR-05) |
| Comentarios o salvedades del destinatario | Espacio reservado para transcripción o referencia en LR-04 |
| Acuerdos sobre responsables y plazos de LR-06 | Espacio reservado al acuerdo institucional |

| Interviniente | Función | Nombre | Firma y fecha efectiva |
|---|---|---|---|
| Entrega por el equipo auditor | Coordinador de auditoría de sistemas | Omar Quispe Vargas | |
| Recepción por la entidad destinataria | Propietario e interlocutor de Ketanolab S.R.L. | Roger Dante Prado Lafuente | |

## 7. Referencias

- Marco normativo y legal aplicable (LP-07): ISO 19011 (cláusulas 6.5 y 6.6 distribución del informe y cierre de la auditoría), ISO/IEC 27001:2022, ISO/IEC 27002:2022 (controles 5.14 y 8.10), OWASP ASVS 5.0.0, NIST SP 800-218 y contexto legal boliviano de custodia y propiedad intelectual (CPE, Ley 164, D.S. 1793, Ley 1322 y D.S. 24582).
- Control y planificación: LP-02, LP-08, PL-01, PL-02, PL-09 y PL-11.
- Ejecución y resumen: LC-GOB-04, LC-GOB-05 (soporte EV-GOB-05-004), LR-01, LR-02, LR-04, LR-05, LR-06 y LR-09.
