# EV-GOB-04-003 — Verificación de integridad de soportes GOB

**Ketanolab S.R.L. | LC-GOB-04 | Corte documental: 07/12/2026 (UTC−4)**

## Entrada y método
Archivo recibido: `LC-GOB-03_Ketanolab.zip`; SHA-256 del paquete de entrada: `7de2b9d9cc7a8faf85f322e3663a26cd2ff58f2679f64aff2ec30c83b628e82c`. Se abrió el ZIP, se leyó `GOB/evidencias/INDICE.md`, se extrajeron las 17 referencias y sus hashes, y se recalculó SHA-256 sobre los bytes de cada miembro del ZIP mediante Python hashlib. Sin cambios en los documentos previos. Esta comprobación se ejecutó localmente durante la preparación de LC-GOB-04.

| Archivo | SHA-256 registrado | SHA-256 calculado | Bytes | Resultado |
|---|---|---|---|---|
| EV-GOB-01-001_Matriz_documental.md | b8cb27fb783c9ad089547ba2a595fdda303c46234ccf0efea9d80d93bcb79f95 | b8cb27fb783c9ad089547ba2a595fdda303c46234ccf0efea9d80d93bcb79f95 | 3741 | COINCIDE |
| EV-GOB-01-002_Carta_autorizacion.md | 5562e4a824267af7ca3078b6417f6a1b901ac593b1b71d2e037ee6cbb8d75070 | 5562e4a824267af7ca3078b6417f6a1b901ac593b1b71d2e037ee6cbb8d75070 | 4630 | COINCIDE |
| EV-GOB-01-003_Acta_alcance.md | 4cc4441ec4f616082c38cf0eb3c8b02a497aa70a6ccf3c9c7d79c36c25a40c24 | 4cc4441ec4f616082c38cf0eb3c8b02a497aa70a6ccf3c9c7d79c36c25a40c24 | 2667 | COINCIDE |
| EV-GOB-01-004_Acta_planificacion.md | b129bebc92e0efa39e9fe596799cd3165f2a45039742fdc5670b930c08541076 | b129bebc92e0efa39e9fe596799cd3165f2a45039742fdc5670b930c08541076 | 3138 | COINCIDE |
| EV-GOB-01-005_Baseline.txt | 18b0d29101b58a59c1da8efe58072b00f47651a823f21956df5c7a1211ce2d45 | 18b0d29101b58a59c1da8efe58072b00f47651a823f21956df5c7a1211ce2d45 | 1790 | COINCIDE |
| EV-GOB-01-006_Laboratorio.md | cefa08a7ad4c2d42438f8a873669393e8edae2edf2a51f308838ea67708fcc2c | cefa08a7ad4c2d42438f8a873669393e8edae2edf2a51f308838ea67708fcc2c | 2812 | COINCIDE |
| EV-GOB-01-007_Matriz_concordancia.md | 5336a0b6f3b308eb746b405892a475a7b8dca9792bd006fa54331cf1c6b45dab | 5336a0b6f3b308eb746b405892a475a7b8dca9792bd006fa54331cf1c6b45dab | 2865 | COINCIDE |
| EV-GOB-02-001_Matriz_riesgo_control_programa.md | 47700a2827a38395ef168209d8751628548efc6632d2c0a57875c4c9a15c5fa8 | 47700a2827a38395ef168209d8751628548efc6632d2c0a57875c4c9a15c5fa8 | 4516 | COINCIDE |
| EV-GOB-02-002_Cobertura_procedimientos.md | 3951e66faeae83bd70d31e0ca7998c1c670dab662de85267aac63e5dae7b283e | 3951e66faeae83bd70d31e0ca7998c1c670dab662de85267aac63e5dae7b283e | 8540 | COINCIDE |
| EV-GOB-02-003_Brechas_y_referencias_cruzadas.md | d9fd5c1b87804497a14816f58db5ee974e17a67d9ab634669c32d9c4f9a22d7b | d9fd5c1b87804497a14816f58db5ee974e17a67d9ab634669c32d9c4f9a22d7b | 3380 | COINCIDE |
| EV-GOB-02-004_Justificacion_muestra.md | 56ebcf320d5362b1b4834ccfdb23dc4e3b3f47b8e5b1460e480bfac22f0733dc | 56ebcf320d5362b1b4834ccfdb23dc4e3b3f47b8e5b1460e480bfac22f0733dc | 2342 | COINCIDE |
| EV-GOB-02-005_Fuentes_y_corte.md | 909756d568f37dcc9a8f4260df3a1f8e358715adfb0948d3903c4bff4c0d8eab | 909756d568f37dcc9a8f4260df3a1f8e358715adfb0948d3903c4bff4c0d8eab | 6991 | COINCIDE |
| EV-GOB-03-001_Historial_de_cambios.md | b24833cba046a311802121477700d164feaaa237713d5cbabf51dc46fdda975c | b24833cba046a311802121477700d164feaaa237713d5cbabf51dc46fdda975c | 2083 | COINCIDE |
| EV-GOB-03-002_Contraste_de_modos.md | eba47f99dbc0305caac8a44f7b88fede25a5d46f9105c5e894d361ab50d0ff95 | eba47f99dbc0305caac8a44f7b88fede25a5d46f9105c5e894d361ab50d0ff95 | 2421 | COINCIDE |
| EV-GOB-03-003_Registro_de_revision_independiente.md | 80764c765b6fff406dfee1ca84448689e5742c333d26d09cf6ad2eb3f5ca5502 | 80764c765b6fff406dfee1ca84448689e5742c333d26d09cf6ad2eb3f5ca5502 | 2471 | COINCIDE |
| EV-GOB-03-004_Propuesta_control_de_cambios.md | eb202dac7f36f50ca9c238fedfd92a79cb4ae9ae798d0d2df44ace77f562693b | eb202dac7f36f50ca9c238fedfd92a79cb4ae9ae798d0d2df44ace77f562693b | 2231 | COINCIDE |
| EV-GOB-03-005_Fuentes_y_reproduccion.md | 59c910f5f0e8d07ce5e8a472e262dea4860f5928e628aa8960293f750ef09c16 | 59c910f5f0e8d07ce5e8a472e262dea4860f5928e628aa8960293f750ef09c16 | 4579 | COINCIDE |

**Resultado: 17 de 17 archivos coinciden.** El índice utilizado pertenece al mismo paquete; la prueba detecta cambios respecto de ese registro, pero no acredita custodia institucional, fecha de creación, autenticidad o revisión de los contenidos. No equivale al cotejo de originales ACC/COD/DAT. Los soportes administrativos del escenario académico conservan su clasificación original.
