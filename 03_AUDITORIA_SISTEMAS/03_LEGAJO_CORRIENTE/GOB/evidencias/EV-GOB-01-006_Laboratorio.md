# EV-GOB-01-006 — Verificación documental de condiciones del laboratorio

**Papel:** LC-GOB-01. **Consulta:** 07/12/2026 (Bolivia). **Versión de referencia:** `93a673361d3a254faffdac4c8fd3999271635414`.

## 1. Condiciones identificadas

| Aspecto | LAB-A — Chiqui Market | LAB-B — VíaPass | Resultado documental |
|---|---|---|---|
| Plataforma | PHP y SQLite | Node.js y SQLite | Identificada |
| Modo vulnerable | 127.0.0.1:8081 | 127.0.0.1:8082 | Declarado en guía |
| Modo corregido | 127.0.0.1:8181 | 127.0.0.1:8182 | Declarado en guía |
| Roles de muestra | Comprador, vendedor, administración | Titular, operador, administración | Cuentas sintéticas descritas |
| Datos | Pedidos e inventario ficticios | Vehículos, saldos y pasos ficticios | Diseño documentado |
| Persistencia | Separada por modo | Separada por modo | Diseño documentado |
| Recuperación | Copia/restauración SQLite | Copia/restauración SQLite | Mecanismo descrito; punto concreto no corroborado |

## 2. Corroboración mediante ACC

El manifiesto EV-ACC-01-001 registra el mismo commit completo, versiones de PHP y Node, plataforma Windows y un directorio de ejecución identificado. El índice ACC relaciona casos de ambos modos con fecha 07/12/2026. Se emplea esta referencia como soporte de terceros, sin afirmar que GOB haya repetido la instalación o las pruebas. No se reproducen contraseñas, tokens ni cookies.

## 3. Preparación reproducible

En una instalación local autorizada, registrar el commit y estado de trabajo, versiones, modalidad nativa o Docker, arranque legítimo, cuentas sintéticas utilizadas y una copia identificada antes de las operaciones que cambien datos. Contrastar los cuatro entornos y mantener datos equivalentes entre modos. Conservar los resultados y su fecha efectiva. No ejecutar pruebas contra las demostraciones públicas.

**Resultado:** los límites de la infraestructura y las condiciones de diseño son verificables en la documentación. No se ejecutó un laboratorio propio en esta revisión; no se corroboraron sus puertos efectivos, el arranque legítimo ni la identidad del punto de recuperación de DAT. La cobertura se limita a inspección documental y al manifiesto ACC consultado.

## Fuentes
- [README técnico](https://github.com/Alex-David-Tola-Julian/ketanolab-apps)
- [Guía fase 3](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/00_GUIA_FASE_3.md)
- [EV-ACC-01-001](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/evidencias/EV-ACC-01-001_baseline.json)
- [Índice ACC](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/ACC/evidencias/INDICE.md)
