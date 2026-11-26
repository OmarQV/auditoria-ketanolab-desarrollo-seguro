# Guion · Avance 1 (7 minutos) · 24/11/2026

PDF: [AVANCE_01_AUDITORIA_KETANOLAB.pdf](AVANCE_01_AUDITORIA_KETANOLAB.pdf) · Fuente editable: [presentacion.html](presentacion.html)

| Diapositiva | Tiempo | Qué decir (idea central) |
|---|---|---|
| **Portada** | 0:00–0:30 | «Somos el grupo de Ketanolab. Nuestro trabajo es la auditoría de seguridad de la información al desarrollo de software de Ketanolab y la propuesta de un manual de desarrollo seguro basado en ISO 27001 y 27002.» |
| **1 · Empresa y problema** | 0:30–1:30 | Ketanolab desarrolla apps móviles y web desde 2012. **No tiene ninguna política de seguridad escrita**. Por qué importa hoy: la filtración de datos del Estado boliviano de este mes, librerías npm comprometidas, apps hechas con IA que expusieron bases de datos. Casi todos estos ataques aprovechan errores básicos. |
| **2 · Tipo y alcance** | 1:30–2:30 | Es una auditoría **de diagnóstico (brechas)**: medimos qué tan lejos está la empresa de la norma. Muestra: **dos proyectos** (sistema de peaje automatizado en piloto y la app NuSimi) más la infraestructura. En cada uno revisamos arquitectura, *backend*, *frontend*, base de datos, accesos y 2FA, código y dependencias. Sin pruebas intrusivas. |
| **3 · Criterios** | 2:30–3:15 | Cuatro dominios con sus controles de ISO 27002. El foco es **8.25 a 8.33**, los controles de desarrollo seguro. Complementamos con ISO 27005 para riesgos, COBIT 2019 y OWASP para web y móvil. |
| **4 · Metodología** | 3:15–4:15 | **Lo más importante:** todo está correlacionado. Explicar el ejemplo de izquierda a derecha: control 8.24 → papel de trabajo PT-D3-01 → evidencia → hallazgo → regla R-37 del manual. Cada integrante es responsable de un dominio; trabajamos en un repositorio privado con plantillas. |
| **5 · Resultados preliminares** | 4:15–5:15 | Cinco observaciones obtenidas **solo de fuentes públicas**, por validar con la empresa: sin políticas, servidor con página por defecto, certificado que no es del dominio, código en cuenta personal, archivo de configuración subido. Los detalles técnicos los reservamos por confidencialidad. |
| **6 · Manual** | 5:15–6:15 | Borrador v1 con **60 reglas** por fase del ciclo de vida y mapeado a ISO 27002. Sirve para desarrollar, para asesorar emprendimientos (diagnóstico de 20 preguntas y 3 niveles) y para exigir a proveedores. |
| **7 · Avance** | 6:15–7:00 | Avance global de **un tercio**: la planificación y el borrador del manual están adelantados; ahora viene la revisión de los dos proyectos con acceso autorizado, la matriz de riesgos y la SoA. Cerrar: «El manual se va a ir completando con lo que encontremos en los proyectos». |

## Preguntas probables del docente

| Pregunta | Respuesta corta |
|---|---|
| ¿Tienen autorización? | Sí, del propietario; la formalizamos con carta firmada. Las observaciones actuales son solo de fuentes públicas. |
| ¿Por qué diagnóstico y no cumplimiento puro? | La empresa no tiene documentación; auditar solo cumplimiento daría «no cumple» en todo. El diagnóstico mide la madurez y permite proponer mejoras. |
| ¿Qué es la SoA? | La Declaración de Aplicabilidad: los 93 controles del Anexo A de ISO 27001, cuáles aplican, por qué y en qué estado están. |
| ¿Cómo miden la madurez? | Escala 0 a 5 (inexistente → optimizado) por dominio, basada en COBIT. |
| ¿Por qué no publican los detalles? | Son vulnerabilidades de una empresa real; mostrarlas en detalle sería exponerla. |
| ¿Cómo garantizan independencia? | Quien participó en un proyecto de la empresa no audita ese proyecto. |
