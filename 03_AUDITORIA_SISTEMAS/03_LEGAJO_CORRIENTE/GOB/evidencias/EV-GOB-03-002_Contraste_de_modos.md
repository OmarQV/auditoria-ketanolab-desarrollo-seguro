# EV-GOB-03-002 — Contraste de modos

**Cédula:** LC-GOB-03  
**Corte documental:** 07/12/2026 (America/La_Paz)  
**Objeto:** LAB-A y LAB-B; baseline `93a673361d3a254faffdac4c8fd3999271635414`  
**Tipo:** Registro derivado de revisión documental

## Selección y resultados de inspección estática

Se eligen tres escenarios por aplicación, cubriendo identidad/acceso y operaciones críticas. La versión de ambos modos es `93a673361d3a254faffdac4c8fd3999271635414`. Las descripciones de F08 se contrastaron con los bloques indicados de F09 y F10; no son resultados de solicitudes HTTP ejecutadas por GOB.

| Caso | Riesgo / papel técnico de referencia | Archivo y localizador | Modo vulnerable (diseño) | Modo corregido (diseño) | Resultado GOB |
|---|---|---|---|---|---|
| CM-01 | R01 / ACC-01, COD-01 | F09, función `api`, bloque login | Consulta construida con entrada | Consulta parametrizada y verificación de contraseña | V: variantes en mismo archivo |
| CM-02 | R02 / ACC-02 | F09, bloque de detalle de pedido | No valida pertenencia | Verifica propietario o administrador | V: variantes en mismo archivo |
| CM-04 | R04 / COD-03, DAT-02 | F09, bloque checkout | Admite precio recibido | Usa precio del catálogo del servidor | V: variantes en mismo archivo |
| VP-01 | R02 / ACC-02 | F10, consulta de vehículo individual | Omite validación de propietario | Verifica propietario o rol autorizado | V: variantes en mismo archivo |
| VP-02 | R03 / ACC-03 | F10, actualización de perfil | Permite atributo de rol del cliente | Conserva rol del servidor | V: variantes en mismo archivo |
| VP-04 | R06 / DAT-03 | F10, inicialización y registro de pasos | Admite repetición de identificador | Consulta registro anterior y crea índice único en modo seguro | V: variantes en mismo archivo |

La correspondencia de los papeles se toma de GOB-02 y se utiliza como referencia de coordinación, no como validación de sus resultados. En particular, VP-04 no permite concluir sobre concurrencia ni todos los caminos de recuperación con inspección estática.

**Resultado:** los seis pares de comportamiento están definidos dentro del baseline. No hay seis commits independientes de remediación acreditados. Los cambios posteriores de DAT son aportes de evidencia y scripts en revisión (F11). No se efectúa reprueba RT en esta cédula; remitir a los papeles técnicos para funcionamiento observado.
