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

### 1.2 Hallazgos

| ID | Tipo | Hoja y celda | Problema | Decisión del equipo |
|---|---|---|---|---|
| H-01 | Inconsistencia | 1_Datos_generales!B34 → Listas!U2:U3 | El «Tercer significado» usa la lista *Significado3*, que solo tiene «Caliente / Fresco». Eso no es un significado. B32 y B33 usan la lista *Significado* (L). | Los 3 significados usan la lista SIGNIFICADO, en la tabla `ficha_significado`. Para no perder el dato, Caliente/Fresco se guarda en `ficha.naturaleza_id`. |
| H-02 | Campo con varios valores | 2_Ingredientes!F7:F46 → Listas!V2:V5 | «Valor energético» mezcla dos clasificaciones en una sola lista: Hembra/Macho y Caliente/Fresco. Un alimento puede tener una de cada una, pero solo se puede elegir una opción. | Se separa en dos campos: `valor_dual_id` (Hembra/Macho) y `valor_termico_id` (Caliente/Fresco). |
| H-03 | Inconsistencia | 2_Ingredientes!G7:G46; Listas!M21 | «Grasa» no está en *CatAnimal*, así que muestra partes vegetales, aunque la grasa típica (manteca) es una parte animal. Lo mismo pasa con «Endulzante» (la miel). | Cada categoría y cada parte tienen un `grupo`: VEGETAL, ANIMAL o GENERAL. Grasa, Endulzante, Agua y Otro son GENERAL y aceptan cualquier parte. |
| H-04 | Inconsistencia | 2_Ingredientes!E y G | Si se cambia la categoría después de elegir la parte, el Excel no vuelve a validar. Puede quedar, por ejemplo, «Fruta» con la parte «Sangre». | La base rechaza la combinación (trigger `fn_validar_parte`) y el formulario limpia la parte al cambiar la categoría. |
| H-05 | Ambigüedad | 1_Datos_generales!A2; Instrucciones!B6 | Las instrucciones dicen que en cualquier lista se puede escribir otra respuesta, pero solo 19 de las 33 listas tienen la opción «Otro». La etiqueta también cambia: «Otro» u «Otro (escriba cuál)». | Solo las listas con «Otro» permiten texto libre, que se guarda en un campo `*_otro`. Las demás son cerradas. |
| H-06 | Información faltante | 2_Ingredientes!A2; Listas!M | Se pide registrar «agua, sal, leña», pero no hay categoría para la sal (mineral) ni para la leña (combustible). | Se agregan dos categorías: «Mineral (sal, cal, ceniza)» y «Combustible (leña, carbón)». |
| H-07 | Datos repetidos | 1_Datos_generales!B28 y 4_Resumen!B23 | El tiempo total se escribe a mano (B28) y también se calcula a partir de los pasos. Los dos valores pueden no coincidir. | Se guarda el tiempo declarado. El calculado se obtiene en la vista del resumen, y se muestran los dos. |
| H-08 | Campo con varios valores | 3_Preparacion!C6:C30 | «Ingredientes que intervienen (N°)» se escribe como texto («2, 5»), sin validación. Si se borra un ingrediente, los números quedan mal. | Tabla `paso_ingrediente`, que apunta al ingrediente de la ficha y no a su número. |
| H-09 | Campo con varios valores | 2_Ingredientes!M7:M46 → Listas!P | En «Meses disponibles» se escriben varios valores en la misma celda. La lista mezcla meses con períodos que se superponen: cosecha (mayo a julio), época seca (junio a septiembre), descanso (julio a agosto). | Tabla `ficha_ingrediente_mes`, con una fila por mes o período elegido. |
| H-10 | Inconsistencia | Todas las validaciones (31) | Las listas no muestran un mensaje de error (`showErrorMessage = False`), así que aceptan cualquier texto. Además, fecha (B6), altitud (B9), años (B17), cantidad (2!I) y tiempo (3!H) no tienen ninguna validación. | Tipos de dato (`date`, `numeric`) y restricciones `CHECK` en la base. El backend valida con Pydantic. |
| H-11 | Lista sin uso | Listas!H (Piso) | La lista de pisos ecológicos no la usa ninguna celda. | Se usa como atributo de la comunidad (`comunidad.piso_ecologico_id`). |
| H-12 | Campo con varios valores | 1_Datos_generales!B8 | Las coordenadas GPS van en una sola celda («lat, long»). | Dos columnas: `latitud` y `longitud`. |
| H-13 | Mantenimiento | Listas; Instrucciones!B10 | Las instrucciones dicen que se pueden añadir opciones al final de cada columna «ajustando el rango», pero 30 de las 33 validaciones usan rangos fijos sin nombre. Si alguien añade una opción y no edita la validación, la opción nueva no aparece en el desplegable. | Los catálogos son tablas de la base (`02_catalogos.sql`). Una opción nueva se agrega como una fila y aparece de inmediato en el formulario. |
| H-14 | Inconsistencia | 2_Ingredientes!F6; 3_Preparacion!C5 | Las filas de ejemplo no cumplen sus propias reglas. En F6 se escribió «—», que no está en la lista *ValorEnerg*. En C5 el paso de ejemplo usa el ingrediente N° 2 («maíz negro»), pero el único ingrediente de ejemplo es el mortiño. | En la PoC, los ejemplos son texto de ayuda en los campos y no datos. Así no se cuentan ni se validan. |

### 1.3 Tiempo de llenado en Excel
| Dato | Valor |
|---|---|
| Ficha llenada | Ficha de ejemplo con datos ficticios ([`06_ficha_ejemplo.xlsx`](06_ficha_ejemplo.xlsx)) |
| Tiempo aproximado | **40 minutos** |
| Uso | Tiempo de referencia para comparar con la PoC en la Actividad 8 (prueba con usuarios) |