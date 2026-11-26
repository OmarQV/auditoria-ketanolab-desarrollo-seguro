---
title: Documento maestro de la auditoría de Ketanolab
date: 2026-11-26
version: "1.0"
---

# Documento maestro de la auditoría de sistemas

| Información principal | Definición |
|---|---|
| Código | KL-DMA-01 |
| Empresa destinataria | Ketanolab S.R.L. |
| Interlocutor | Roger Dante Prado Lafuente, según información del equipo |
| Coordinador | Omar Quispe Vargas |
| Decisión confirmada | Dos aplicaciones y distribución de seis auditores, 26/11/2026 |
| LAB-A | Chiqui Market, e-commerce de emprendimientos Laravel/PHP |
| LAB-B | VíaPass, cuentas vehiculares y cobro simulado Node.js/Supabase |
| Naturaleza | Auditoría académica de laboratorios y relevamiento documental empresarial |
| Criterios | Controles ISO 27002 seleccionados, marco ISO 27001, ISO 27005, OWASP ASVS y NIST SSDF |
| Expediente | Cuatro legajos y control documental |
| Entrega actual | Permanente y planificación en documentos individuales e integrados |
| Estado técnico | Especificaciones emitidas; construcción y despliegue por encargados que designará Omar |

## Contexto y propósito

Ketanolab desarrolla y asesora proyectos de software, según el contexto comunicado por el equipo. El propietario manifestó la falta de políticas y procedimientos formales de seguridad. El trabajo busca examinar controles, documentar resultados y entregar reglas prácticas de desarrollo seguro.


Las aplicaciones son laboratorios funcionales con datos sintéticos. Los resultados técnicos describirán la versión examinada del laboratorio. La documentación empresarial real tendrá fuente propia. Los hallazgos se registrarán únicamente después de ejecutar y validar procedimientos.


El nombre Chiqui Market fue elegido por Omar. La mención a un espacio de emprendimientos de la UMSA se registra como contexto comunicado; no acredita una afiliación, apertura o denominación institucional del laboratorio. El [contexto](01_CONTEXTO_KETANOLAB.md) y las [fuentes](04_FUENTES_Y_CRITERIOS.md) detallan los orígenes de información.

## Aplicaciones confirmadas

| Aplicación | Proceso | Alcance |
|---|---|---|
| [Chiqui Market](../01_SOFTWARES/01_CHIQUI_MARKET/README.md) | Catálogo, carrito, pedido, checkout simulado e inventario | Revisión integral de las capas incluidas |
| [VíaPass](../01_SOFTWARES/02_VIAPASS/README.md) | Cuenta vehicular, tarifa, paso y cargo único | Casos seleccionados de acceso, datos y operación |

Cada aplicación tiene una especificación de infraestructura, líneas de versión, datos, controles, entrega técnica y aceptación. Los responsables de construcción trabajan en src/ de su carpeta, sin crear repositorios anidados. El auditor comienza sobre un commit recibido, con datos y recorrido reproducibles.

## Objetivos

Evaluar diseño y operación observada de controles, identificar deficiencias comprobadas, valorar riesgos y verificar correcciones seleccionadas. Las recomendaciones alimentan el Manual de Desarrollo Seguro. La publicación de una página no sustituye evidencia de configuración o pruebas.

## Equipo y cobertura

| Integrante | Función | Pareja | Papeles |
| --- | --- | --- | --- |
| Omar Quispe Vargas | Auditor líder y auditor de accesos | P2 | ACC-01 a 05 |
| José Luis Quispe Vargas | Auditor de código y aplicación | P1 | COD-01 a 05 |
| Amílcar Quispe Santos | Auditor de dependencias y analista de riesgos | P1 | SUM-01 a 05 |
| Jhamil Calixto Mamani Quea | Auditor de datos y continuidad | P2 | DAT-01 a 05 |
| Alex David Tola Julián | Auditor de infraestructura y arquitectura | P3 | INF-01 a 05 |
| José Luis Gutiérrez Morales | Auditor de gobierno y documentación | P3 | GOB-01 a 05 |

Los programas contienen treinta procedimientos previstos, cinco por persona. No se exige una cuota de vulnerabilidades. Cada papel puede acreditar conformidad, deficiencia, no aplicabilidad o una limitación. Los hallazgos repetidos por una misma causa se consolidan.

## Organización del expediente

| Carpeta | Propósito |
|---|---|
| 00_DOCUMENTACION | Contexto, propuesta, manual y antecedentes |
| 01_SOFTWARES | Especificaciones y lugar de construcción de cada aplicación |
| 02_EQUIPO | Responsabilidades, procedimientos y defensa individual |
| 03_AUDITORIA_SISTEMAS | Permanente, planificación, corriente y resumen |
| 04_AVANCES | Presentaciones históricas y futuras |
| herramientas | Generación reproducible de PDF y verificación documental |

[Índice de cartapacio](../03_AUDITORIA_SISTEMAS/00_CONTROL/INDICE_GENERAL.md).

## Fases y trazabilidad

```mermaid
flowchart TD
  A[Documentos y conocimiento de empresa] --> B[Riesgos criterios y programas]
  B --> C[Recepción del laboratorio y versión]
  C --> D[Procedimiento y evidencia]
  D --> E{Resultado validado}
  E -->|Conforme| F[Conclusión de cédula]
  E -->|Deficiencia| G[Hallazgo y riesgo]
  E -->|Sin evidencia| H[Limitación]
  G --> I[Corrección seleccionada y nueva prueba]
  I --> J[Informe manual y plan de acción]
  F --> J
  H --> J
```

La cadena es criterio → programa → papel de trabajo → evidencia → conclusión → hallazgo cuando exista → acción → nueva prueba → regla del manual. La matriz inicial se revisa con evidencia. El riesgo residual no baja por la sola emisión de una política.

## Legajos emitidos y documentos de empresa

El permanente contiene ficha, registro legal, modelo de organigrama, servicios, activos, arquitectura, criterios, titularidad y antecedentes. La planificación contiene alcance, participación, memorándum, relevamiento, riesgos, controles, treinta procedimientos, recursos, evidencia, laboratorio y revisión.

El organigrama es un modelo funcional elaborado para validación; las funciones pueden ser ejecutadas por una misma persona. Las copias de NIT y SEPREC se incorporan al recibirse, con fuente y custodia. Ningún documento preparado equivale a certificado legal, firma o aprobación no recibida.

## Resultado para Ketanolab

Informe con conclusiones separadas ENT/LAB-A/LAB-B, matriz de riesgos y hallazgos, correcciones verificadas, manual revisado y plan de acción. ISO 27001 no se convierte en certificación de dos aplicaciones; las conclusiones se limitan a los controles y objetos realmente examinados.

## Estado y secuencia inmediata

1. Distribuir los PDF del permanente y planificación y revisar tareas individuales.
2. Recibir los anexos legales y validar el organigrama mediante relevamiento.
3. Designar encargados de construcción y aceptar las entregas técnicas.
4. Ejecutar y revisar programas; crear las cédulas en el legajo corriente.
5. Consolidar hallazgos, corregir una selección y repetir los casos.
6. Emitir informe y manual con evidencia y comentarios recibidos.

La revisión técnica aún no se ha ejecutado. Los avances del 18 y 24/11 quedan en archivo y no determinan el porcentaje de ejecución del alcance actual.
