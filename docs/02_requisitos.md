# Issue #3: Obtener los requisitos con IA y revisarlos

**Hito 1: Análisis y diseño** · Rama: `feature/requisitos` · Se integra a `develop` con un pull request revisado por otro integrante.

---

## Actividad 2. Obtener los requisitos con IA

### 2.1 Prompt usado

Partimos del prompt sugerido (§5.2) y lo mejoramos: en vez del archivo, le dimos a la IA un **volcado de texto del Excel** con las celdas, las validaciones, los nombres definidos y las fórmulas. Así podía ver reglas que no se ven al abrir el archivo.

```text
Actúa como analista de requisitos. Te adjunto un volcado de texto de una ficha de campo
en Excel que registra platos tradicionales andinos: datos generales, ingredientes y
preparación. Incluye las celdas, las validaciones de datos (DV) con su rango, los nombres
definidos y las fórmulas.

Vamos a construir una prueba de concepto web para registrar estas fichas en PostgreSQL.
No habrá usuarios ni auditoría. Las coordenadas GPS son opcionales.

1. Antes de proponer requisitos, lista las preguntas sobre lo que no esté claro en la
   ficha e indica qué supones para cada una.
2. Propón los requisitos funcionales en una tabla con: código, descripción, prioridad,
   hoja y celda de origen, y criterio de aceptación (Dado / Cuando / Entonces).
3. Señala por separado los requisitos que estás suponiendo y que no se desprenden de la ficha.
```

**Herramienta:** Claude (Opus 5.5). **Resultado:** 22 preguntas con su supuesto y 22 requisitos propuestos.

### 2.2 Errores de la IA que detectamos

| # | Lo que propuso la IA | Por qué estaba mal | Corrección |
|---|---|---|---|
| 1 | Incluyó *Forma de obtención* (Listas!O) entre las listas con «Otro». | Esa lista no tiene la opción «Otro». | Se quitó de la lista. |
| 2 | Dijo que «Caliente / Fresco» de B34 es del ingrediente y lo descartó del plato. | Así se perdía el dato de B34. | Se guarda en `ficha.naturaleza_id` (H-01). |
| 3 | Copió la regla del Excel («si no es animal, es vegetal») y mandaba la sal y la leña a «Otro». | Deja la manteca fuera de «Grasa» (H-03) y la sal sin categoría (H-06). | Se usa el atributo `grupo` y se agregan las categorías Mineral y Combustible. |
| 4 | Supuso que la lista *Piso* es de cada ingrediente. | No hay ninguna columna en la hoja 2 que lo respalde. | Rechazado: el piso es de la comunidad (H-11). |
| 5 | Pidió un aviso cuando el tiempo declarado y el calculado difieren más de un 20 %. | Es un umbral inventado: no está en la ficha. | Rechazado: se muestran los dos tiempos. |
| 6 | No incluyó el uso de transacciones. | El enunciado lo pide en la Actividad 5. | Se agregó al RF-17. |

### 2.3 Requisitos funcionales finales

Prioridad: **Debe** (mínimo de la PoC), **Debería**, **Podría**.

| Código | Descripción | Prioridad | Origen | Criterio de aceptación | Decisión del equipo |
|---|---|---|---|---|---|
| RF-01 | El sistema debe permitir crear una ficha con un código único con formato `AAA-000`. | Debe | 1_Datos_generales!B5; §3.1.1 | **Dado** que existe ANG-001, **cuando** creo otra ficha con ANG-001, **entonces** no se guarda y veo «El código ya existe». | Aceptado |
| RF-02 | El sistema debe listar las fichas con código, plato, comunidad, fecha y estado, y filtrar por estado. | Debe | §3.1.1; 4_Resumen!B5:B7 | **Dado** que hay 2 borradores y 1 ficha completa, **cuando** filtro «Borrador», **entonces** veo solo 2 fichas. | Modificado: la IA filtraba por comunidad, pero para retomar fichas sirve más el filtro por estado. |
| RF-03 | El sistema debe permitir consultar y editar una ficha en todas sus secciones. | Debe | §3.1.1 | **Dado** que ANG-002 tiene frecuencia «Semanal», **cuando** la cambio a «Mensual» y guardo, **entonces** al reabrirla veo «Mensual». | Aceptado |
| RF-04 | El sistema debe permitir guardar una ficha incompleta (solo con el código) y retomarla sin perder datos. | Debe | §3.1.3 | **Dado** que guardé una ficha con 3 ingredientes, **cuando** la abro de nuevo, **entonces** veo los 3 ingredientes. | Aceptado |
| RF-05 | El sistema debe marcar una ficha como «Completa» solo si tiene fecha, comunidad, informante, plato, ocasión, frecuencia, significado principal, al menos 1 ingrediente y al menos 1 paso; si falta algo, debe indicar qué falta. | Debe | §3.1.3 | **Dado** que una ficha no tiene pasos, **cuando** intento completarla, **entonces** sigue en borrador y veo «Falta al menos un paso». | Modificado: la IA pedía el tipo de plato, que es un dato del plato y no de la ficha. Se agregaron ocasión y frecuencia. |
| RF-06 | El sistema debe registrar todos los datos generales (secciones A a E) y validar fecha (no futura), altitud (0 a 7000), años (0 a 100) y horas (> 0). | Debe | 1_Datos_generales!B5:B40 | **Dado** que estoy en la sección A, **cuando** escribo como altitud «-10», **entonces** aparece el error junto al campo. | Modificado: se quitó el máximo de 240 horas que inventó la IA. Los rangos de altitud y años son decisión del equipo (límites físicos razonables), no de la ficha. |
| RF-07 | El sistema debe cargar las opciones de las listas desde la base de datos y permitir buscar en las listas largas. | Debe | §3.1.4; hoja Listas | **Dado** que agrego una opción al catálogo OCASION, **cuando** abro «Ocasión principal», **entonces** aparece la opción sin cambiar el código. | Aceptado |
| RF-08 | El sistema debe mostrar un campo «¿Cuál?» al elegir «Otro» y guardar ese texto. | Debe | §3.1.5; las 19 listas con «Otro» | **Dado** que en «Rol» elijo «Otro» y escribo «Partera», **cuando** reabro la ficha, **entonces** veo «Otro: Partera». | Modificado: se corrigió la lista de columnas con «Otro» (error 1). |
| RF-09 | El sistema debe mostrar «Explique por qué» solo si la frecuencia es «Ya casi no se prepara». | Debe | 1_Datos_generales!B26:B27 | **Dado** que la frecuencia es «Semanal», **cuando** veo la sección C, **entonces** el campo no aparece. | Aceptado |
| RF-10 | El sistema debe registrar hasta 3 significados distintos del plato y, por separado, su naturaleza (Caliente/Fresco). | Debe | 1_Datos_generales!B32:B34 | **Dado** que el significado principal es «Identidad», **cuando** elijo «Identidad» como segundo, **entonces** veo «Ya fue elegido». | Modificado (error 2) |
| RF-11 | El sistema debe permitir agregar, editar, duplicar y eliminar ingredientes sin recargar la página, con la cantidad como número mayor que 0 cuando la unidad es medible; con unidades como «Al gusto» o «Pizca» la cantidad puede quedar vacía. | Debe | 2_Ingredientes!A5:N46 | **Dado** que hay 3 ingredientes, **cuando** duplico el 2, **entonces** aparece el 4 con los mismos datos. | Modificado: se le unió el RF de la IA sobre la cantidad numérica y se ajustó para las unidades no medibles (Listas!AD). |
| RF-12 | El sistema debe mostrar en «Parte utilizada» solo las partes que corresponden a la categoría del ingrediente, y rechazar en el servidor una combinación incorrecta. | Debe | 2_Ingredientes!G7:G46; §3.1.6 | **Dado** un ingrediente de categoría «Cuy», **cuando** abro «Parte utilizada», **entonces** veo «Carne», «Patas»…, y no «Raíz». | Modificado (error 3). Se unieron dos RF de la IA: el de la vista y el de la validación en el servidor. |
| RF-13 | El sistema debe permitir elegir varios meses o períodos de disponibilidad por ingrediente. | Debe | 2_Ingredientes!M7:M46 | **Dado** un ingrediente, **cuando** marco «Septiembre» y «Octubre» y guardo, **entonces** al reabrir la ficha veo los dos. | Aceptado |
| RF-14 | El sistema debe permitir agregar, editar, duplicar, eliminar y reordenar pasos, incluido el nombre del archivo de evidencia. | Debe | 3_Preparacion!A4:K30 (evidencia en K6:K30) | **Dado** los pasos 1 a 3, **cuando** muevo el 3 al inicio, **entonces** los pasos se renumeran. | Modificado: la evidencia era un RF aparte en la propuesta de la IA y se integró aquí. |
| RF-15 | El sistema debe permitir asociar varios ingredientes de la misma ficha a un paso. | Debe | 3_Preparacion!C6:C30 | **Dado** «Maíz» (1) y «Mortiño» (2), **cuando** los asocio al paso 1, **entonces** el paso muestra los dos. | Aceptado |
| RF-16 | El sistema debe mostrar el resumen calculado de la ficha (equivalente a 4_Resumen), con el tiempo calculado y el declarado. | Debe | 4_Resumen!B5:B23; §3.1.7 | **Dado** 10 ingredientes y 6 pasos de 30 min, **cuando** abro el resumen, **entonces** veo «10 ingredientes», «6 pasos» y «3,0 h». | Modificado (error 5) |
| RF-17 | El sistema debe validar los datos en el servidor, guardar en una transacción y mostrar los errores junto al campo. | Debe | Act. 5 y 6 | **Dado** un paso con «tiempo = -5», **cuando** guardo, **entonces** no se guarda nada y veo el error bajo el campo. | Modificado (error 6) |
| RF-18 | El sistema debe avisar antes de salir con cambios sin guardar, o guardarlos automáticamente. | Debe | Act. 6 (aspecto mínimo del formulario) | **Dado** que cambié un ingrediente sin guardar, **cuando** cierro la pestaña, **entonces** el navegador me avisa. | Aceptado |
| RF-19 | El sistema podría registrar las coordenadas GPS a mano o tomarlas del navegador. | Podría | 1_Datos_generales!B8; §3.2 | **Dado** que estoy en `localhost`, **cuando** pulso «Usar mi ubicación», **entonces** se llenan la latitud y la longitud. | Aceptado |

**Balance:** de las 22 propuestas de la IA, 9 se aceptaron, 10 se modificaron y 3 se unieron a otro requisito. Quedan **19 requisitos finales**. También se rechazaron dos supuestos de la IA: los errores 4 y 5.
