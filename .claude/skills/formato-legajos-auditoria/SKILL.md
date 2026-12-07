---
name: formato-legajos-auditoria
description: Formato de cartapacio de auditoría (legajo de planificación LP y legajo corriente LC) tomado del trabajo "LP Y LC TRABAJO GUBER" del usuario. Úsala SIEMPRE que haya que armar, maquetar o revisar carátulas, índices, papeles de trabajo, cédulas, planillas, programas o anexos de un legajo de auditoría en Word/PDF, o cuando el usuario pida "poner las marcas de auditoría", "referenciar los papeles", "numerar el legajo", "hacer la carátula del legajo" o "dejarlo como el formato de Guber".
---

# Formato de legajos de auditoría (modelo Guber)

Referencia de origen: trabajo "LP Y LC TRABAJO GUBER" (Word de 58 páginas, auditoría financiera a «Mi Teleférico» al 31/12/2023), conservado por José Luis Quispe Vargas. Las imágenes de `ejemplos/` muestran sus hojas reales; míralas antes de maquetar.

Si el proyecto tiene sus propias reglas de formato (por ejemplo, un AGENTS.md o FORMATO_Y_MARCAS.md), **esas mandan** sobre esta skill en lo que contradigan. Señala la diferencia al usuario en vez de elegir en silencio.

## 1. Página

- Tamaño carta (8,5 × 11 in). Márgenes ~2,5 cm arriba y abajo y ~3 cm a los lados. Las planillas anchas (sumarias, análisis horizontal) van en horizontal.
- Letra Arial en todo el cuerpo, de 9 a 11 pt. Las tablas densas pueden bajar a 7–8 pt.

## 2. Carátula e índice de cada legajo (una sola hoja)

Ver `ejemplos/indice_caratula_LP.png` y `ejemplos/legajo_corriente_LC.png`.

1. Arriba, centrado: nombre de la entidad en mayúsculas, a 9–10 pt.
2. A la derecha del nombre, un **óvalo** (forma elipse, contorno negro, sin relleno) con las **siglas del legajo en rojo**, Times New Roman negrita, a unos 28–32 pt: `LP`, `LC` o `LR`.
3. Debajo: tipo de auditoría en mayúsculas («AUDITORÍA FINANCIERA», o la que corresponda) y la fecha de corte («AL 31/12/2023»), en negrita y tamaño pequeño.
4. Título subrayado y en negrita: `ÍNDICE - LEGAJO DE PLANIFICACIÓN` o `LEGAJO CORRIENTE`.
5. Tabla de dos columnas con bordes:
   - Encabezados `Contenido` y `Referencia P/T`.
   - En la columna de referencia, los códigos en **rojo y negrita**, centrados.
   - Los subpapeles van sangrados con viñeta de casilla (□) bajo su papel padre (ver LP-8).

## 3. Numeración (referenciación) de papeles

Prefijo del legajo, guion y número. Las barras indican la jerarquía:

| Nivel | Ejemplo | Uso |
|---|---|---|
| Papel | `LP-1` … `LP-10`, `LC-1` … `LC-4` | Cada documento del índice |
| Subpapel | `LP-8/1`, `LP-8/2` … `LP-8/7` | Partes de un papel (conclusión, cuestionario, planillas) |
| Anexo de respaldo | `LP-8/7/1` … `LP-8/7/19` | Cada documento respaldatorio (leyes, decretos, reglamentos, MOF) |
| Continuación | `LP-2/1`, `LP-3/1`, `LP-5/1` | Segunda hoja del mismo papel |
| Cédula del corriente | `LC-1/A`, `LC-1/B` | Sub-sumaria o analítica que sale de la sumaria `LC-1` |
| Ajuste propuesto | `A-1`, `B-1` (o `J-1`, `J-2`) | Ajuste que nace de la cédula A o B |

Reglas:

- **El código va arriba a la derecha de cada hoja**, en **rojo (FF0000), negrita**, Arial o Arial Black, a unos 18–26 pt. Se repite en cada hoja del papel, incluidas las continuaciones.
- En los anexos escaneados (portadas de leyes o reglamentos), el código rojo se pone encima de la imagen, arriba a la derecha.
- Todas las **referencias cruzadas dentro del contenido** van en rojo: la columna `REF` o `REF. P/T` de las tablas, `Referencia a al P/T` en las sumarias, `Ref PT` en los programas, y menciones del tipo «(Ref. Cuestionario LP-8/2 – Pregunta N° 5)».
- Cada referencia debe apuntar a un papel que exista, y debe poder seguirse en las dos direcciones: de la sumaria a la cédula y de la cédula al ajuste.

## 4. Encabezado de cada papel

Centrado, en mayúsculas y negrita, de 9 a 11 pt, en este orden:

```
NOMBRE DE LA ENTIDAD
TIPO DE AUDITORÍA
AL <fecha de corte>
<RUBRO / COMPONENTE>
<NOMBRE DEL PAPEL>     ← subrayado cuando es planilla o programa
```

## 5. Marcas de auditoría (tildes)

Las marcas van **en rojo**, junto al dato que marcan. Cada hoja que use marcas lleva al pie una leyenda con el título **`T/R`** en rojo y negrita (significa «tildes y referencias»), con cada marca y su significado.

| Marca | Significado usado en el modelo |
|---|---|
| ✓ (check rojo) | Verificado a conformidad con documentación de respaldo / verificado satisfactoriamente con mayores auxiliares |
| ✓ con trazo (check tachado) | Verificado saldo inicial auditado al cierre anterior |
| Σ | Sumado (va debajo de cada total sumado, en rojo) |
| ① (número en círculo) | Aspecto reportado como observación de control interno |
| ß (u otra letra griega) | Nota o parámetro explicado al pie (por ejemplo, la fuente de una escala) |
| √ | Verificado satisfactoriamente (variante usada en cédulas de detalle) |

- La marca se pone **al lado del número o de la respuesta** que se verificó. En los cuestionarios se pone en la columna SI, NO o N/A.
- Solo se usan las marcas que aparecen en la leyenda T/R de esa hoja. No se ponen marcas sin explicarlas.
- Si el proyecto define otras letras de marca (por ejemplo V, D, I, R), se usan esas con la misma mecánica: en rojo y con leyenda T/R.

## 6. Bloques de cierre de cada papel

Debajo de la tabla o el contenido, en este orden y con la etiqueta en negrita:

- **FUENTE:** de dónde salió la información («Elaboración propia del auditor en base a…», con documento y enlace).
- **OBJETIVO:** para qué es el papel.
- **CONCLUSIÓN:** qué se concluye, con números y referencias en rojo.
- **T/R:** la leyenda de marcas, si las hay.

## 7. Pie de firmas (todas las hojas de trabajo)

Una tabla de una fila y cuatro celdas, con bordes y negrita, pegada al margen inferior:

| Preparado por: <iniciales> | Fecha: | Supervisado por: <iniciales> | Fecha: |
|---|---|---|---|

- Se usan iniciales (por ejemplo, W.Y. y B.M.). **Las fechas se dejan vacías** hasta que haya una fecha real. No se inventan.
- En los programas de trabajo se agrega arriba de esa tabla una línea de firmas: «Elaborado por» y «Aprobado por».

## 8. Tipos de papel y su estructura

| Papel | Columnas o partes clave |
|---|---|
| Marco legal (LP-1) | NORMATIVA · REF (rojo, apunta a LP-8/7/n) · DESCRIPCIÓN · OBJETIVO |
| Cuestionario de control interno (LP-8/2) | N° · PREGUNTAS · RESPUESTA (SI, NO, N/A con ✓ o ①) · REF. P/T |
| Puntos fuertes / controles clave (LP-8/3, LP-8/4) | N° · REF. P/T · DESCRIPCIÓN · CONTROL CLAVE SI/NO · DISPOSICIÓN SUPERVISOR |
| Riesgos de control (LP-8/5) | Riesgo · Causas · Efecto · Probabilidad e impacto (Alto en rojo) |
| Deficiencia de control (LP-8/6) | Condición · Criterio · Causa · Efecto · Recomendación |
| Conclusión de control interno (LP-8/1) | Tabla de SÍ/NO con % y tabla de parámetros (MALO, REGULAR, BUENO) con el riesgo de control |
| Programa de trabajo (LP-9) | Objetivos de auditoría numerados (aseveraciones) · PROCEDIMIENTOS · Rel/Obj Proced · Ref PT (rojo) · Hecho por |
| Sumaria / sub-sumaria (LC-1, LC-1/A) | Código · Descripción · Saldos anterior · Referencia a P/T · Saldos actuales · Ajustes Debe/Haber · Saldos ajustados · Reclasificaciones · Saldos a publicar; Σ bajo cada total |
| Cédula de detalle (LC-1/A) | OBJETIVO · PROCEDIMIENTO · cálculo · T/R · CONCLUSIÓN |
| Ajustes propuestos (LC-2) | Ref. (A-1 en rojo) · Fecha · Código · Detalle · DEBE · HABER · SUMAS TOTALES |
| Otros aspectos (LP-10, LC-4) | Texto en secciones con título en negrita |

## 9. Lista de verificación antes de entregar

- [ ] Cada legajo empieza con su carátula e índice (óvalo con siglas rojas).
- [ ] Cada hoja tiene su código rojo arriba a la derecha, incluidas las continuaciones y los anexos.
- [ ] Todos los códigos del índice existen y todas las referencias cruzadas apuntan a un papel real.
- [ ] Las marcas están en rojo y cada hoja con marcas tiene su leyenda T/R.
- [ ] Cada papel cierra con FUENTE, OBJETIVO y CONCLUSIÓN.
- [ ] Cada hoja tiene el pie «Preparado por / Fecha / Supervisado por / Fecha», sin fechas inventadas.
- [ ] El PDF se exporta desde el mismo Word y se revisa hoja por hoja.
