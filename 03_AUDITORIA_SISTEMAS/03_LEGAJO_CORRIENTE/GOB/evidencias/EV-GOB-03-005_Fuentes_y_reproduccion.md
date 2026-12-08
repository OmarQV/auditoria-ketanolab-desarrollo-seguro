# EV-GOB-03-005 — Fuentes y reproduccion

**Cédula:** LC-GOB-03  
**Corte documental:** 07/12/2026 (America/La_Paz)  
**Objeto:** LAB-A y LAB-B; baseline `93a673361d3a254faffdac4c8fd3999271635414`  
**Tipo:** Registro derivado de revisión documental

## Localizadores consultados

| Código | Fuente | Sección |
|---|---|---|
| F01 | [Guía individual GOB](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/02_EQUIPO/06_JOSE_LUIS_GUTIERREZ_MORALES.md) | Procedimiento 3 y reglas de revisión |
| F02 | [PL-07](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-07_PROGRAMAS.md) | Programa GOB |
| F03 | [PL-06](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/02_LEGAJO_PLANIFICACION/PL-06_CONTROL_INTERNO.md) | C-12 |
| F04 | [Repositorio técnico](https://github.com/Alex-David-Tola-Julian/ketanolab-apps) | main, README e historial visible |
| F05 | [Commit inicial](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/commit/1e6380b) | Autoría visible y árbol |
| F06 | [Commit anterior](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/commit/57940d7) | Autoría visible y padre |
| F07 | [Baseline](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/commit/93a673361d3a254faffdac4c8fd3999271635414) | Autoría visible, padre, árbol y estadísticas |
| F08 | [Catálogo de escenarios](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/blob/93a673361d3a254faffdac4c8fd3999271635414/docs/auditoria/02_ESCENARIOS.md) | CM-01, CM-02, CM-04, VP-01, VP-02, VP-04 |
| F09 | [Código LAB-A](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/blob/93a673361d3a254faffdac4c8fd3999271635414/apps/chiqui-market/src/app.php) | Función api; login, detalle de pedido y checkout |
| F10 | [Código LAB-B](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/blob/93a673361d3a254faffdac4c8fd3999271635414/apps/viapass/server.mjs) | Selección de modo, vehículos, perfil y pasos |
| F11 | [PR técnico #1](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/pull/1) | Estado, autor y apartado Reviewers |
| F12 | [Commits PR #1](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/pull/1/commits) | Tres commits DAT |
| F13 | [CI](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/blob/93a673361d3a254faffdac4c8fd3999271635414/.github/workflows/ci.yml) | Definición de comprobaciones automáticas |
| F14 | [Archivos PR #1](https://github.com/Alex-David-Tola-Julian/ketanolab-apps/pull/1/files) | Vista de cambios, no prueba de aprobación |
| F15 | [Plantilla oficial](https://github.com/OmarQV/auditoria-ketanolab-desarrollo-seguro/blob/main/03_AUDITORIA_SISTEMAS/03_LEGAJO_CORRIENTE/PLANTILLA_PAPEL_DE_TRABAJO.md) | Secciones y conclusiones |

La consulta se efectuó mediante páginas públicas de GitHub. La vista general del historial y la carpeta src de LAB-B no se pudieron abrir por la ruta solicitada; se recuperó la cadena de commits mediante sus páginas individuales y se abrió directamente `server.mjs`. Los soportes derivados registran el contenido observado, no son copias íntegras de GitHub. Los ajustes de protección de ramas, registros privados y resultados CI no fueron inspeccionados. La hora exacta de cada consulta no se registró; corte 07/12/2026, UTC-4.

## Reproducción local de lectura (comandos propuestos, no ejecutados)

```bash
git clone https://github.com/Alex-David-Tola-Julian/ketanolab-apps.git
cd ketanolab-apps
git log main --format='%H %P %an %aI %s'
git rev-parse 93a673361d3a254faffdac4c8fd3999271635414
git show --stat 93a673361d3a254faffdac4c8fd3999271635414
git show --format=fuller --no-patch 93a673361d3a254faffdac4c8fd3999271635414
git diff --stat 57940d7 93a673361d3a254faffdac4c8fd3999271635414
git show 93a673361d3a254faffdac4c8fd3999271635414:apps/chiqui-market/src/app.php
git show 93a673361d3a254faffdac4c8fd3999271635414:apps/viapass/server.mjs
git show 93a673361d3a254faffdac4c8fd3999271635414:.github/workflows/ci.yml
```

Si se dispone de GitHub CLI autenticado con acceso de lectura, consultar `gh pr view 1 --repo Alex-David-Tola-Julian/ketanolab-apps --json state,author,headRefOid,reviews,commits,mergeCommit,statusCheckRollup`. Un administrador puede aportar reglas de rama y resultados CI vinculados al SHA, sin compartir credenciales. Guardar las salidas reales con fecha, fuente, versión y hash; no reemplazar con una salida simulada.

No se hicieron cambios remotos, pruebas activas, despliegues ni aprobaciones.
