# ANEXOS DEL DOMINIO COD (`LC-COD-08`)

## 1. ENCUESTA DE AUDITORÍA – CÓDIGO Y APLICACIÓN (KETANOLAB S.R.L. – LAB-A Y LAB-B)

**OBJETIVO:** Verificar el cumplimiento de los controles de codificación segura y lógica de negocio en LAB-A Chiqui Market y LAB-B VíaPass (baseline vulnerable y contraste con modo corregido) conforme a PL-6, KL-MDS-01, OWASP ASVS 5.0.0, ISO/IEC 27002:2022 y NIST SP 800-218.
**DIRIGIDA A:** Código fuente y ejecución local (commit `93a673361d3a254faffdac4c8fd3999271635414`).
**UBICACIÓN:** Laboratorio local (127.0.0.1:8081/8181 y 8082/8182).
**FECHA:** 07/12/2026
**AUDITOR:** José Luis Quispe Vargas

**I. ENTRADAS Y CONSULTAS SQL (LC-COD-01)**

| N° | Pregunta (sobre el baseline vulnerable salvo indicación) | SI | NO | Amenaza: Bajo / Medio / Alto |
|---|---|---|---|---|
| 1 | ¿La búsqueda de catálogo `/api/products` en LAB-A utiliza consultas parametrizadas? | ☐ | ☒ | Bajo ☐ Medio ☐ Alto ☒ |
| 2 | ¿Las rutas `PATCH /api/profile` y `POST /api/checkout` en LAB-A utilizan sentencias preparadas? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |
| 3 | ¿Las consultas examinadas en LAB-B (`vehicles`, `topups`, `login`) utilizan `db.prepare` con parámetros? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |
| 4 | ¿El modo corregido de LAB-A resuelve la inyección SQL de `/api/products` manteniendo la búsqueda legítima? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |

**II. VALIDACIÓN DE ENTRADAS Y UNICIDAD (LC-COD-01 y LC-COD-04)**

| N° | Pregunta | SI | NO | Amenaza: Bajo / Medio / Alto |
|---|---|---|---|---|
| 5 | ¿Se validan formato de correo, cantidades enteras positivas y rangos de recarga antes de escribir? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |
| 6 | ¿Se comprueba la unicidad de correo (LAB-A) y placa (LAB-B) antes de persistir para evitar HTTP 500? | ☐ | ☒ | Bajo ☒ Medio ☐ Alto ☐ |

**III. REPRESENTACIÓN DE SALIDAS Y XSS (LC-COD-02)**

| N° | Pregunta | SI | NO | Amenaza: Bajo / Medio / Alto |
|---|---|---|---|---|
| 7 | ¿LAB-A modo vulnerable inserta las reseñas de usuarios mediante funciones seguras sin interpretar HTML? | ☐ | ☒ | Bajo ☐ Medio ☐ Alto ☒ |
| 8 | ¿El modo corregido de LAB-A renderiza las reseñas con `textContent`, `render_html: false` y CSP activa? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |

**IV. LÓGICA DE NEGOCIO: PRECIOS Y TARIFAS (LC-COD-03)**

| N° | Pregunta | SI | NO | Amenaza: Bajo / Medio / Alto |
|---|---|---|---|---|
| 9 | ¿LAB-A modo vulnerable calcula el importe del pedido solo desde `products` ignorando `price_cents` del cliente? | ☐ | ☒ | Bajo ☐ Medio ☐ Alto ☒ |
| 10 | ¿LAB-B modo vulnerable calcula la tarifa del paso solo desde `tariffs` ignorando `price_cents` del cliente? | ☐ | ☒ | Bajo ☐ Medio ☐ Alto ☒ |
| 11 | ¿El modo corregido de ambos sistemas ignora el precio/tarifa enviado por el cliente y aplica el oficial? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |

**V. EXPORTACIÓN CSV (LC-COD-04)**

| N° | Pregunta | SI | NO | Amenaza: Bajo / Medio / Alto |
|---|---|---|---|---|
| 12 | ¿La exportación `/api/report.csv` de LAB-B modo vulnerable neutraliza con comilla simple valores iniciados por `=`? | ☐ | ☒ | Bajo ☐ Medio ☒ Alto ☐ |
| 13 | ¿El modo corregido de LAB-B neutraliza `=`, `+`, `-`, `@`, tabulación y retorno (quedando pendiente `\0`)? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |

**VI. MANEJO DE ERRORES Y EXCEPCIONES (LC-COD-04)**

| N° | Pregunta | SI | NO | Amenaza: Bajo / Medio / Alto |
|---|---|---|---|---|
| 14 | ¿Los manejadores globales en modo vulnerable ocultan el mensaje técnico de SQLite al usuario? | ☐ | ☒ | Bajo ☐ Medio ☒ Alto ☐ |
| 15 | ¿El modo corregido devuelve un mensaje genérico («No se pudo completar la operación.») ante errores imprevistos? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |

**VII. CORRECCIONES Y TRAZABILIDAD DEL MANUAL (LC-COD-05)**

| N° | Pregunta | SI | NO | Amenaza: Bajo / Medio / Alto |
|---|---|---|---|---|
| 16 | ¿Cada una de las seis diferencias (D1–D6) cuenta con archivo, línea y nueva prueba favorable en modo corregido? | ☒ | ☐ | Bajo ☒ Medio ☐ Alto ☐ |
| 17 | ¿El borrador KL-MDS-01 ya incluye reglas obligatorias explícitas para cálculo de importes en servidor y CSV? | ☐ | ☒ | Bajo ☐ Medio ☒ Alto ☐ |
| 18 | ¿Se han recibido las cédulas revisadas de ACC, SUM, DAT, INF y GOB para consolidar el manual completo? | ☐ | ☒ | Bajo ☐ Medio ☒ Alto ☐ |

**VIII. INFORMACIÓN COMPLEMENTARIA**

1. **Sistema gestor y motores de ejecución:** SQLite 3.49.2 mediante PHP CLI 8.4.12 (`pdo_sqlite`) en LAB-A Chiqui Market; SQLite 3.50.4 mediante Node.js v24.12.0 (`node:sqlite`) en LAB-B VíaPass (EV-001).
2. **Versión exacta del repositorio técnico:** `ketanolab-apps`, commit `93a673361d3a254faffdac4c8fd3999271635414`, árbol limpio sin cambios locales.
3. **Separación de modos:** Variable `LAB_MODE` (`vulnerable()` en PHP y `const vulnerable` en Node.js), con bases independientes en puertos 8081/8082 (V) y 8181/8182 (C).
4. **Punto de recuperación utilizado:** Bases inicializadas desde el *seed* al arranque sin carpeta `runtime/` previa.

## 2. CAPTURAS DE PANTALLA DE EVIDENCIA

**LC-COD-01 — Búsqueda SQLi (EV-019 vulnerable vs EV-020 corregido)**

![EV-019: LAB-A vulnerable devuelve los 12 productos](evidencias/EV-019_LAB-A_vulnerable_SQLi.png)

![EV-020: LAB-A corregido devuelve 0 productos](evidencias/EV-020_LAB-A_corregido_SQLi.png)

**LC-COD-02 — Reseñas XSS (EV-029 vulnerable vs EV-030 corregido)**

![EV-029: recorte con el aviso XSS ejecutado en LAB-A vulnerable](evidencias/EV-029_LAB-A_vulnerable_XSS_recorte.png)

![EV-030: recorte con la reseña mostrada como texto en LAB-A corregido](evidencias/EV-030_LAB-A_corregido_XSS_recorte.png)

**LC-COD-03 — Precios y tarifas (EV-038/EV-039 LAB-A y EV-040/EV-041 LAB-B)**

![EV-038: pedido con total 1 en LAB-A vulnerable](evidencias/EV-038_LAB-A_vulnerable_precio.png)

![EV-039: pedido con total 4200 en LAB-A corregido](evidencias/EV-039_LAB-A_corregido_precio.png)

![EV-040: paso cobrado a 1 centavo en LAB-B vulnerable](evidencias/EV-040_LAB-B_vulnerable_tarifa.png)

![EV-041: paso cobrado a 800 en LAB-B corregido](evidencias/EV-041_LAB-B_corregido_tarifa.png)

**LC-COD-04 — CSV y errores (EV-056 a EV-061)**

![EV-056: CSV vulnerable con =1+1 sin neutralizar](evidencias/EV-056_LAB-B_vulnerable_CSV.png)

![EV-057: CSV corregido con =1+1 neutralizado](evidencias/EV-057_LAB-B_corregido_CSV.png)

![EV-058: error SQLSTATE expuesto en LAB-A vulnerable](evidencias/EV-058_LAB-A_vulnerable_error.png)

![EV-059: la misma entrada no genera error en LAB-A corregido](evidencias/EV-059_LAB-A_corregido_error.png)

![EV-060: error UNIQUE expuesto en LAB-B vulnerable](evidencias/EV-060_LAB-B_vulnerable_error.png)

![EV-061: mensaje genérico en LAB-B corregido](evidencias/EV-061_LAB-B_corregido_error.png)

## 3. RESUMEN DE EVIDENCIAS, ACTAS Y MAPA DE REFERENCIAS CRUZADAS

| Rango EV | Papel | Contenido |
|---|---|---|
| EV-001 a EV-020 | LC-COD-01 | Baseline, script EV-002, 12 casos, inspección EV-015, re-ejecución EV-018 y capturas EV-019/EV-020 |
| EV-021 a EV-030 | LC-COD-02 | Publicación de reseñas, lectura DOM en V/C, cabeceras EV-025 y capturas EV-027 a EV-030 |
| EV-031 a EV-041 | LC-COD-03 | Script EV-031, operaciones legítimas y alteradas en LAB-A/LAB-B y capturas EV-038 a EV-041 |
| EV-042 a EV-061 | LC-COD-04 | Script EV-042, archivos CSV EV-044/046/054/055, respuestas de error y capturas EV-056 a EV-061 |
| EV-062 a EV-064 | LC-COD-05 | Diferencias de código EV-062, script EV-063 y resultados de nueva prueba EV-064 |

| Hallazgo / Obs. | Papel de trabajo fuente | Planilla | Matriz / Informe | Nueva prueba RT | Regla KL-MDS-01 |
|---|---|---|---|---|---|
| H-COD-01 (Inyección SQL búsqueda) | LC-COD-01 | LC-COD-06/1 | LR-3 / H-COD-01 | RT-COD-01 (D1) | R-14 |
| H-COD-02 (XSS en reseñas) | LC-COD-02 | LC-COD-06/2 | LR-3 / H-COD-02 | RT-COD-02 (D2) | R-15 |
| H-COD-03 (Importe fijado por cliente) | LC-COD-03 | LC-COD-06/3 | LR-3 / H-COD-03 | RT-COD-03 y RT-COD-04 (D3, D4) | R-10 y regla nueva |
| H-COD-04 (Fórmula CSV) | LC-COD-04 | LC-COD-06/4 | LR-3 / H-COD-04 | RT-COD-05 (D5) | Regla nueva |
| H-COD-05 (Mensajes internos de error) | LC-COD-04 | LC-COD-06/5 | LR-3 / H-COD-05 | RT-COD-06 (D6) | R-18 |
| H-COD-06 (Unicidad ausente — Obs.) | LC-COD-04 | LC-COD-06/6 | LR-3 / H-COD-06 | — | Ampliar R-13 |
