# Issue #1: Revisar la ficha Excel y documentar hallazgos

**Hito 1: Análisis y diseño** · Rama: `feature/hallazgos` · Se integra a `develop` con un pull request revisado por otro integrante.

---

## Actividad 1. Revisar la ficha de Excel

### 1.1 Hojas revisadas

| Hoja | Contenido | Validaciones y fórmulas |
|---|---|---|
| Instrucciones | Objetivo, forma de llenado y ética | — |
| 1_Datos_generales | 28 preguntas (B5:B40) en 5 secciones (A a E) | 17 listas desplegables |
| 2_Ingredientes | 40 filas (A7:N46), 14 columnas y una fila de ejemplo | 9 listas. «Parte utilizada» usa `=IF(COUNTIF(CatAnimal,$E7)>0,PartesAnimal,PartesVegetal)` |
| 3_Preparacion | 25 filas (A6:K30), 11 columnas y una fila de ejemplo | 5 listas. `H32 = SUM(H6:H30)` |
| 4_Resumen | Datos del plato, totales de ingredientes, disponibilidad y preparación | 13 fórmulas: 4 `IF` (copian plato, comunidad, código y significado), 8 `COUNTA` / `COUNTIF` y `B23 = '3_Preparacion'!H32/60` |
| Listas | 33 listas, 371 opciones. 19 tienen «Otro» para escribir; Sexo tiene «Otro / prefiere no decir» | Nombres definidos solo para `CatAnimal`, `PartesAnimal` y `PartesVegetal`; las otras 30 validaciones usan rangos fijos (`Listas!$B$2:$B$7`). La lista *Piso* no se usa |

