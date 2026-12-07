# Inventario del alcance

## Sistemas y componentes

| Activo | Descripción y ubicación funcional | Clasificación |
|---|---|---|
| ENT | Información institucional y documentación empresarial | Institucional; originales con custodia restringida |
| LAB-A | Chiqui Market: aplicación PHP nativa y PDO_SQLite | Laboratorio con datos sintéticos |
| LAB-B | VíaPass: aplicación Node.js y módulo SQLite | Laboratorio con datos sintéticos |
| Código de aplicación | Lógica de sesión, permisos, operaciones y presentación | Fuente técnica de evaluación |
| Bases locales | Usuarios, productos, pedidos, reseñas, vehículos, pasos y movimientos | Datos de práctica separados por aplicación |
| Configuración | Puertos, variables, scripts de arranque y Compose | Información técnica del laboratorio |
| Pruebas y bitácoras | Casos reproducibles y eventos de operación | Evidencia técnica sujeta a identificación |
| Copias y artefactos | Respaldos, manifiestos y capturas de prueba | Custodia local; fuera de publicación |
| Demostración visual | Sitio estático con estado ficticio en navegador | Presentación; sin API vulnerable |

## Identificación técnica

| Componente | Instalación observada en la validación nativa |
|---|---|
| Código de referencia | Repositorio ketanolab-apps, commit 93a6733 |
| Node.js | v24.22.1 |
| PHP CLI | 8.2.12 |
| SQLite utilizado por PHP | 3.39.2 |
| SQLite utilizado por Node | 3.53.4 |
| Interfaz | HTML, CSS, JavaScript modular e ilustraciones SVG |
| Dependencias npm de aplicación | Sin paquetes externos de producción |

La identificación de cada prueba incluye el commit y las versiones efectivamente utilizadas. El inventario corresponde a los dos laboratorios; los activos de producción de la entidad no se deducen de este conjunto.

Fuente técnica: entrega del repositorio de aplicaciones y manifiesto de instalación. Correspondencia de arquitectura: LP-06.
