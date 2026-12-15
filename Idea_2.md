# Propuesta de trabajo: PoC web de registro de fichas de campo (EMPOWER2LIV@UTN)

Dec 15, 2026 · @Carlos

## 1. Objetivo y alcance

Construiremos una **prueba de concepto (PoC) web** que registre las fichas de campo de la Red CIGAS en una base **PostgreSQL normalizada (3FN)**, para responder la pregunta de la tarea: *¿una aplicación web puede reemplazar la ficha de Excel, sin perder información y con un llenado más fácil?* La ficha tiene 28 campos generales, hasta 40 ingredientes de 13 campos, hasta 25 pasos de 10 campos y 33 listas con 371 opciones.

### 1.1 Funcionalidad mínima (obligatoria)

1. Crear, listar, consultar y editar fichas.
2. Registrar las tres secciones: datos generales, ingredientes y preparación.
3. Guardar una ficha incompleta y retomarla sin perder datos.
4. Cargar las opciones de los desplegables desde la base de datos.
5. Escribir otra respuesta en las listas que tienen «Otro».
6. Mostrar partes de animal o de planta según la categoría del ingrediente.
7. Mostrar el resumen de la ficha calculado desde los datos.

### 1.2 Opcional

- Coordenadas GPS escritas a mano o tomadas del navegador (solo funciona en `localhost` o HTTPS).
- Docker o Podman para la base de datos o toda la solución.

### 1.3 Fuera del alcance (PoC actual)

- Usuarios, roles e inicio de sesión; auditoría de cambios.
- Importación de archivos Excel, carga de fotografías (solo se guarda el nombre del archivo de evidencia) y **funcionamiento sin conexión (offline)**.
- App móvil nativa: la web será adaptable a tableta y celular.
- Despliegue en servidores: la PoC corre en las computadoras del equipo.

> **Nota sobre territorio (Angochagua) y evolución post-PoC:** La guía de la tarea (sección 3.3) excluye explícitamente el modo sin conexión y la carga de fotos en esta PoC para priorizar la validación del modelo 3FN y la usabilidad en PostgreSQL. No implementaremos sincronización SQLite ni transcripción de audio en esta entrega para no salir del alcance evaluado; sin embargo, el diseño modular (API REST + JSON por pasos + autoguardado en navegador) deja preparada la arquitectura para incorporar captura offline (SQLite/IndexedDB) y dictado/tabulación con IA en fases posteriores.

## 2. Arquitectura y tecnologías

Esta sección cubre la Actividad 4 (selección de tecnologías): la elección final y su justificación quedarán en `README.md`. Usaremos tres capas desacopladas: SPA web en **React**, API REST en **FastAPI**, y **PostgreSQL** como única fuente de verdad. La rúbrica evalúa que las tecnologías estén bien justificadas y correctamente aplicadas.

| Componente | Tecnología elegida | Justificación |
| --- | --- | --- |
| Base de datos | **PostgreSQL 16** | Exigida por la tarea; soporte sólido para `CHECK`, claves compuestas, vistas y disponible de forma nativa en Fedora y AlmaLinux |
| Backend | **Python 3.12+ con FastAPI + Pydantic v2 + SQLAlchemy / psycopg** | Multiplataforma (Windows/macOS/Linux); tipado fuerte con validaciones por campo listas para el frontend; genera documentación **OpenAPI / Swagger** automática (`/docs`) exigida en la Actividad 5 |
| Acceso a datos | Scripts SQL puros (`db/01_esquema.sql` y `db/02_catalogos.sql`) | La tarea exige scripts SQL que se ejecuten sin errores sobre una base vacía |
| Frontend | **React (Vite + TypeScript)** | Componentes reutilizables para asistente por pasos, tablas dinámicas de ingredientes/pasos sin recargar la página, búsqueda en listas largas y diseño responsivo para tableta/celular |
| Pruebas | **pytest** contra una base PostgreSQL de prueba | Cubre el criterio de excelencia de la rúbrica (3 o más reglas de negocio con pruebas automatizadas que pasan) |
| Configuración | Variables de entorno (`python-dotenv`), `.env` local y `.env.example` en Git | Ninguna contraseña ni dato sensible en el repositorio |
| Contenedores | Docker o Podman con `compose.yaml` (opcional) | Opcional según la guía; no obligatorio para ejecutar ni defender la PoC |

Reglas técnicas que seguiremos:

- Validar en el servidor (Pydantic + reglas de negocio en FastAPI + restricciones en PostgreSQL), devolviendo errores HTTP estructurados por campo para mostrarlos junto al input en React.
- Guardar en **una sola transacción** (`BEGIN` / `COMMIT` / `ROLLBACK`) las operaciones que tocan varias tablas (por ejemplo, guardar ficha + significados, o guardar un paso y sus `paso_ingrediente`).
- No depender de nada exclusivo de Windows o macOS (rutas con `pathlib`, variables en `.env`, scripts SQL estándar) para facilitar la portabilidad futura a Fedora y AlmaLinux.

## 3. Modelo de datos (PostgreSQL, 3FN)

El modelo tiene 12 tablas: 2 de catálogos, 4 maestras, 5 del registro de la ficha y 1 puente de meses, más una vista para el resumen. No copia las hojas de Excel como tablas: separa cada grupo repetido y cada valor múltiple.

### 3.1 Normalización paso a paso

| Forma | Problema en el Excel | Qué se separa |
| --- | --- | --- |
| 0FN (ficha original) | Un archivo por ficha; filas de ingredientes y pasos repetidas; celdas con varios meses o varios N° de ingredientes | — |
| 1FN | Grupos repetidos y valores múltiples | `ficha_ingrediente` (una fila por ingrediente), `paso_preparacion` (una fila por paso), `ficha_significado` (hasta 3), `ficha_ingrediente_mes` y `paso_ingrediente` (una fila por valor) |
| 2FN | Datos que dependen solo de una parte de la clave | Nombre científico y categoría dependen del ingrediente, no de la ficha → tabla `ingrediente`; nombre y tipo dependen del plato → tabla `plato` |
| 3FN | Dependencias transitivas | Edad, sexo y rol dependen del informante → `informante`; piso ecológico depende de la comunidad → `comunidad`; textos de las listas → `catalogo_opcion` |

### 3.2 Tablas

| Tabla | Campos principales | Clave y restricciones |
| --- | --- | --- |
| `catalogo` | codigo (`SiNo`, `Sexo`, `Edad`, `Tecnica`… las 33 listas), nombre | PK id; codigo único |
| `catalogo_opcion` | catalogo\_id, valor, orden, es\_otro, activo | PK id; único (catalogo\_id, valor) |
| `comunidad` | nombre, piso\_ecologico\_id | PK id; nombre único |
| `informante` | codigo, nombre (ficticio), rango\_edad\_id, sexo\_id, rol\_id + rol\_otro, comunidad\_id | PK id; codigo único |
| `plato` | nombre\_comun, nombre\_local, tipo\_plato\_id + tipo\_plato\_otro | PK id |
| `ingrediente` | nombre\_comun, nombre\_local, nombre\_cientifico, categoria\_id, categoria\_animal\_id | PK id; índice único normalizado `UNIQUE (LOWER(TRIM(nombre_comun)), COALESCE(LOWER(TRIM(nombre_cientifico)), ''))` para evitar duplicados cuando `nombre_cientifico` es `NULL` |
| `ficha` | codigo, fecha\_registro, comunidad\_id, latitud (opc.), longitud (opc.), altitud\_msnm, informante\_id, idioma\_id, anios\_preparando, aprendio\_id + otro, relato, plato\_id, ocasion\_id + otro, frecuencia\_id, motivo\_abandono, tiempo\_horas, quien\_prepara\_id + otro, como\_come\_id, como\_sirve\_id, orden\_servicio\_id, comida\_dia\_id (cada uno + otro), estado, creado\_en, actualizado\_en | PK id; codigo único; `CHECK` de rangos válidos de latitud, longitud y altitud; `informante_id` y `plato_id` permiten `NULL` mientras `estado = 'borrador'` |
| `ficha_significado` | ficha\_id, orden (1–3), significado\_id + otro | PK `(ficha_id, orden)`; para `orden = 3` acepta la lista térmica (`Caliente`/`Fresco`) |
| `ficha_ingrediente` | ficha\_id, numero, ingrediente\_id, valor\_energetico\_id, parte\_planta\_id, parte\_animal\_id, parte\_otro, unidad\_id + otro, cantidad, procesamiento\_id + otro, es\_indispensable, obtencion\_id + otro, disponibilidad\_id | PK id; `UNIQUE (id, ficha_id)` y `UNIQUE (ficha_id, numero)`; `CHECK cantidad > 0` |
| `ficha_ingrediente_mes` | ficha\_ingrediente\_id, mes\_id | PK compuesta `(ficha_ingrediente_id, mes_id)` |
| `paso_preparacion` | ficha\_id, numero, descripcion, tecnica\_id, tecnica\_local\_id, utensilio\_id, equipo\_id (cada uno + otro), tiempo\_minutos, responsable\_id + otro, gesto\_ritual, evidencia\_archivo | PK id; `UNIQUE (id, ficha_id)` y `UNIQUE (ficha_id, numero)`; `CHECK tiempo_minutos >= 0` |
| `paso_ingrediente` | ficha\_id, paso\_id, ficha\_ingrediente\_id | PK compuesta `(paso_id, ficha_ingrediente_id)`; FK compuestas `(paso_id, ficha_id)` y `(ficha_ingrediente_id, ficha_id)` para garantizar integridad de que ambos pertenezcan a la misma ficha |

El diagrama entidad-relación y el diccionario de datos (tipo, nulo, descripción y hoja/celda de origen de cada campo) van en `docs/03_modelo_datos.md`.

> **Ajustes pendientes al borrador actual del diagrama E-R:** El boceto inicial del diagrama debe sincronizarse con la tabla 3.2 antes de pasarlo a `docs/03_modelo_datos.md`, agregando:
> 1. En `FICHA`: campos de aprendizaje (`idioma_id`, `anios_preparando`, `aprendio_id`, `aprendio_otro`, `relato`), `ocasion_otro`, `tiempo_horas`, `quien_prepara_id`/`_otro`, los 4 campos de servicio (`como_come`, `como_sirve`, `orden_servicio`, `comida_dia` con sus `*_otro`), `creado_en` y permitir nulabilidad en `informante_id`/`plato_id` en estado `borrador`.
> 2. En `FICHA_INGREDIENTE`: `valor_energetico_id`, `parte_otro`, `unidad_otro`, `procesamiento_id`/`_otro`, `obtencion_id`/`_otro`.
> 3. En `PASO_PREPARACION`: `tecnica_otro`, `tecnica_local_id`/`_otro`, `utensilio_otro`, `equipo_id`/`_otro`, `responsable_id`/`_otro`.
> 4. En `PASO_INGREDIENTE`: incorporar `ficha_id` en las FK compuestas para garantizar que paso e ingrediente pertenezcan a la misma ficha.

### 3.3 Los 5 casos que pide la Actividad 3

| Caso | Solución |
| --- | --- |
| Listas con «Otro» | Cada campo guarda `xxx_id` (FK a `catalogo_opcion`) y `xxx_otro` (texto). `CHECK`: `xxx_otro` es obligatorio y no vacío solo si la opción referenciada tiene `es_otro = true` (validado en backend y PostgreSQL) |
| Varios valores en una celda | Tablas puente: meses/periodos por ingrediente (`ficha_ingrediente_mes`), ingredientes por paso (`paso_ingrediente`), significados (`ficha_significado`) |
| Categoría → parte utilizada | Dos columnas: `parte_planta_id` (lista `Parte`) y `parte_animal_id` (lista `ParteAnimal`) más `parte_otro`. Regla `CHECK`: nunca pueden llenarse ambas a la vez; si la categoría corresponde a animal (`CatAnimal`), solo se habilita `parte_animal_id`; si es vegetal, `parte_planta_id`. El frontend filtra la lista dinámicamente al cambiar la categoría |
| Fichas incompletas | Campo `estado` (`'borrador'` o `'completa'`). En `'borrador'`, los campos no críticos (incluidos `plato_id` o `informante_id` si apenas inició el asistente) aceptan `NULL`. Al pasar a `'completa'`, FastAPI valida obligatorios, reglas condicionales, ≥ 1 ingrediente y ≥ 1 paso dentro de una transacción |
| Datos calculados (`4_Resumen`) | No se almacenan columnas redundantes: vista SQL `v_resumen_ficha` que calcula total de ingredientes, indispensables, conteo por disponibilidad (`Abundante`, `Suficiente`, `Escasa`, `Muy escasa / en riesgo`, `Ya no se encuentra`), total de pasos y tiempo total (suma de `tiempo_minutos / 60.0`) |

Los scripts `db/02_catalogos.sql` cargarán las 33 listas y 371 opciones de la hoja «Listas», sin la fila de ejemplo.

## 4. Interfaz y experiencia de usuario

El formulario en React dividirá la ficha en 6 pasos cortos con indicador de avance, en el mismo orden del Excel: 1) Registro e informante, 2) Plato, 3) Significado y servicio, 4) Ingredientes, 5) Preparación, 6) Resumen. La Actividad 6 pide construir el formulario a partir de un prototipo y la rúbrica lo evalúa: haremos un prototipo de baja fidelidad (papel o Figma) antes de programar y lo documentaremos en `docs/04_ux.md` junto con las consideraciones de usabilidad (tamaño táctil mínimo para tableta, orden lógico, prevención de pérdida de datos).

| Aspecto de la Actividad 6 | Cómo lo resolveremos en React |
| --- | --- |
| Secciones cortas con avance | Asistente de 6 pasos con barra de progreso y navegación libre entre pasos guardados |
| Listas largas con búsqueda | Combos buscables (autocomplete/filter) para técnicas, partes de animal/planta, meses, ingredientes y utensilios |
| Campos condicionales | «Otro» despliega el input de texto libre; «Ya casi no se prepara» habilita el motivo; la categoría filtra si mostrar `Parte` o `ParteAnimal` |
| Ingredientes y pasos sin recargar | Estado reactivo con tarjetas/tablas editables y acciones **agregar, editar, duplicar y eliminar** sin recargar la página; selector múltiple de ingredientes por paso |
| Errores junto al campo | Respuestas HTTP 422 de FastAPI/Pydantic mapeadas directamente al campo correspondiente en rojo claro |
| No perder cambios | Autoguardado periódico en estado `borrador` (con respaldo temporal en `localStorage` para tolerar cortes breves de pantalla) + diálogo de confirmación (`beforeunload`) al intentar salir con cambios sin guardar |
| Teclado y pantallas pequeñas | Orden de tabulación lógico, atajos de teclado (`Enter` para confirmar fila), botones amplios para tableta y diseño responsivo para celular/tableta |

En la Actividad 8 **2 personas ajenas al equipo** llenarán una ficha completa sin ayuda (usando solo datos ficticios). Mediremos tiempo, errores y puntos de duda, compararemos contra el tiempo medido en Excel y aplicaremos **al menos 2 mejoras reales** con evidencia comparativa de antes y después en `docs/04_ux.md`.

## 5. Equipo y trabajo en Git

Cada integrante es dueño de una capa, pero todos hacen commits en todas, porque en la defensa el docente puede preguntar a cualquiera por el modelo, el backend, el frontend o la instalación.

| Integrante | Responsable principal | Apoya en | Documentos que lidera |
| --- | --- | --- | --- |
| Persona 1 | Base de datos: normalización, diagrama, diccionario, scripts SQL, vista de resumen | Backend (pruebas) | `01_hallazgos.md`, `03_modelo_datos.md` |
| Persona 2 | Backend: API, validaciones, transacciones, OpenAPI, pruebas automáticas | Instalación y nota Fedora/AlmaLinux | `02_requisitos.md`, `README.md` |
| Persona 3 | Frontend: prototipo, formulario por pasos, pruebas con usuarios | Requisitos con IA | `04_ux.md`, `BITACORA_IA.md` |

La conclusión (`05_conclusion.md`) la escriben los tres juntos.

**Reglas de Git (desde el primer día):**

- Un solo repositorio en GitHub o GitLab con los tres integrantes y **acceso otorgado al docente** desde el inicio.
- Registrar las tareas como **issues** con responsable asignado; usar ramas `main` (estable), `develop` (integración) y `feature/<tarea>` por cada issue.
- Integrar cada rama mediante *merge request* / *pull request* revisado por otro integrante antes de hacer merge (obligatorio).
- Commits pequeños, frecuentes y con mensajes claros, cada integrante desde su propia cuenta (no subir todo al final).
- `.gitignore` excluye `.env`, `node_modules/`, `.venv/`, `__pycache__/`, credenciales y archivos generados.
- La versión final entregada lleva la etiqueta `v1.0-poc`.

## 6. Plan por hitos

Proponemos 7 semanas en ciclos de 1 semana, con una reunión corta de revisión al final de cada una. Ajustaremos las semanas cuando se publique la fecha de entrega en el aula virtual.

| Semana | Hito | Actividades | P1 (BD) | P2 (Backend) | P3 (Frontend) |
| --- | --- | --- | --- | --- | --- |
| 1 | 1. Análisis y diseño | 0 Repositorio y 1 Revisión del Excel | Ficha de prueba en Excel con tiempo medido; 6+ hallazgos | Repositorio, ramas, issues, `.gitignore` | Recorrido de listas y fórmulas |
| 2 | 1. Análisis y diseño | 2 Requisitos con IA y 3 Modelo | Normalización, diagrama E-R, diccionario | 12–20 requisitos revisados | Prompt mejorado y bitácora de IA |
| 3 | 1. Análisis y diseño | 3 Scripts y 4 Selección de tecnologías | `01_esquema.sql`, `02_catalogos.sql`, vista resumen | React + FastAPI justificados en `README.md`, esqueleto FastAPI y conexión PG | Prototipo de baja fidelidad del formulario (papel/Figma) |
| 4 | 2. Construcción | 5 y 6 Datos generales | Ajustes al modelo y pruebas SQL sobre base vacía | Endpoints CRUD de ficha (`borrador`/`completa`) y catálogos | Pasos 1–3 del formulario en React |
| 5 | 2. Construcción | 5 y 6 Ingredientes y preparación | Datos de prueba (ficha con ≥ 10 ingredientes y ≥ 6 pasos) | Endpoints de ingredientes/pasos con transacciones, OpenAPI y **≥ 3 pruebas `pytest`** | Pasos 4–6 (tablas editables, filtros dinámicos, resumen) |
| 6 | 3. Instalación y validación | 7 Instalación y 8 Pruebas con usuarios | Prueba de persistencia al reiniciar app y PostgreSQL | `README.md` (guía desde cero), `.env.example`, **nota técnica Fedora/AlmaLinux** (paquetes, versiones, servicios, puertos, SELinux y firewall) | Prueba con 2 usuarios externos, comparación con Excel y ≥ 2 mejoras |
| 7 | 3. Defensa | 9 Conclusión y ensayo | Instalar desde cero siguiendo `README.md` en la PC de otro integrante | Etiqueta `v1.0-poc` y checklist de entrega (sección 9 de la guía) | Ensayo del **escenario de demostración de 9 pasos** en 5 min |

**Hallazgos ya detectados en el Excel** (punto de partida para `docs/01_hallazgos.md`, donde se completará hoja, celda exacta y decisión):

1. `2_Ingredientes`, columna de meses: se permiten/escriben varios valores en una celda y la lista `Meses` (`Listas!P2:P22`) mezcla meses calendario con periodos globales (*«Todo el año»*, *«Tiempo de cosecha»*) → tabla puente `ficha_ingrediente_mes` y criterio claro de catálogo.
2. `3_Preparacion`, columna «Ingredientes que intervienen (N°)»: varios números separados por texto en una celda → tabla puente `paso_ingrediente` con validación de pertenencia a la misma ficha.
3. `Listas`: categorías animales (*«Bovino (res)»*, *«Porcino»*, *«Cuy»*, etc.) se repiten entre `Categoria` (`Listas!M2:M24`) y `CatAnimal` → evitar duplicación derivando la condición desde el catálogo unificado.
4. `1_Datos_generales` (Significado 3) vs `2_Ingredientes` (Valor energético): `Listas!U2:U3` (*«Caliente»*, *«Fresco»*) se usa en *Tercer significado* del plato, pero duplica los valores térmicos incluidos dentro de `ValorEnerg` (`Listas!V2:V5`), que además mezcla propiedad térmica (*Caliente/Fresco*) con sexo del animal (*Hembra/Macho*) → separar/documentar claramente ambos conceptos en el modelo.
5. `1_Datos_generales` vs `4_Resumen`: «Tiempo total de preparación (horas)» se ingresa manualmente en datos generales mientras `4_Resumen` lo calcula automáticamente desde los pasos → dos fuentes que pueden contradecirse; conservar valor declarado como referencia opcional o derivarlo en la vista resumen.
6. `1_Datos_generales`, «Nombre o código del informante»: mezcla dos atributos en una celda y conlleva riesgo de privacidad si se ingresan personas reales → separar `codigo` y `nombre` en `informante`, usando exclusivamente datos ficticios en la PoC.

Estos puntos se confirmarán contra las validaciones y celdas exactas en la semana 1.

## 7. IA, ética, entregables y rúbrica

### 7.1 Uso de IA y formato de requisitos

- Usaremos IA en requisitos y desarrollo partiendo del prompt sugerido en la sección 5.2 de la guía (exigir preguntas aclaratorias previas y separar requisitos supuestos).
- Entregaremos **entre 12 y 20 requisitos funcionales** en `docs/02_requisitos.md` con las 6 columnas exactas: `Código | Descripción | Prioridad (Debe/Debería/Podría) | Origen (hoja/celda) | Criterio de aceptación (Dado/Cuando/Entonces) | Decisión del equipo (Aceptado/Modificado/Rechazado + justificación)`.
- `BITACORA_IA.md`: al menos **8 interacciones relevantes**, y al menos **3 errores o limitaciones detectados y corregidos**, con el formato exacto: `N.° | Fase | Herramienta | Qué se pidió | Qué entregó | Qué se corrigió o rechazó, y por qué | Responsable`.
- Nada se acepta "porque lo generó la IA": el equipo responde por todo el código, modelo y documentación.

### 7.2 Ética y datos

- Solo informantes, relatos y coordenadas ficticios, en la PoC, en las pruebas y en lo que se envíe a la IA.
- Los saberes pertenecen a la comunidad: lo tendremos en cuenta en los requisitos y en la conclusión.

### 7.3 Estructura del repositorio

```
poc-fichas-equipo-XX/
├── README.md          integrantes, tecnologías, instalación
├── BITACORA_IA.md
├── .gitignore  .env.example  compose.yaml (opcional)
├── docs/  01_hallazgos · 02_requisitos · 03_modelo_datos · 04_ux · 05_conclusion
├── db/    01_esquema.sql · 02_catalogos.sql
├── backend/
└── frontend/
```

### 7.4 Control de la rúbrica y pruebas mínimas del backend

**Pruebas automatizadas mínimas en `pytest` (para asegurar el 1,5/1,5 del criterio Backend):**
1. **Regla «Otro»:** rechazar HTTP 422 si se elige una opción con `es_otro = true` sin texto en `*_otro`, y rechazar si se envía texto en `*_otro` con una opción normal.
2. **Regla categoría → parte utilizada:** rechazar si se mezclan `parte_planta_id` y `parte_animal_id`, o si la parte no coincide con la categoría del ingrediente.
3. **Borrador vs. completa + transacción atómica:** permitir guardar ficha incompleta como `borrador`, exigir campos completos + ≥ 1 ingrediente + ≥ 1 paso al pasar a `completa`, y verificar rollback si falla un `paso_ingrediente` inexistente.
4. **Cálculo de resumen:** verificar que `v_resumen_ficha` devuelve totales exactos por disponibilidad, indispensables, pasos y minutos/horas.

| Criterio | Puntos | Responsable | Cómo aseguramos el nivel excelente |
| --- | --- | --- | --- |
| 1. Análisis y requisitos | 1,5 | P2 | ≥ 6 hallazgos con hoja, celda y decisión; 12–20 requisitos Dado/Cuando/Entonces con decisión del equipo |
| 2. Modelo de datos | 2,0 | P1 | 3FN explicada, 5 casos resueltos, tipos/claves/CHECK correctos, scripts ejecutados sin error sobre BD vacía |
| 3. Backend | 1,5 | P2 | Funcionalidad mínima, validación servidor, transacciones, Swagger/OpenAPI y ≥ 3 pruebas `pytest` pasando |
| 4. Frontend y UX | 2,0 | P3 | Los 7 aspectos de Act. 6, prototipo baja fidelidad, 2 usuarios externos, comparación con Excel, ≥ 2 mejoras |
| 5. Git e instalación | 1,0 | Todos | Issues, ramas, PR revisados, acceso docente, guía probada en otra PC, persistencia al reiniciar, `.env.example`, nota Fedora/AlmaLinux |
| 6. IA y conclusión | 1,0 | Todos | Bitácora con ≥ 8 interacciones y ≥ 3 correcciones; conclusión (máx. 1 pág.) con evidencia y riesgos |
| 7. Defensa individual | 1,0 c/u | Cada uno | Commits propios continuos, dominio de cualquier capa y ensayo del escenario de 9 pasos |

Antes de etiquetar `v1.0-poc` revisaremos punto por punto la lista de verificación de la sección 9 de la tarea: scripts SQL limpios sobre base vacía, ficha cargada con ≥ 10 ingredientes y ≥ 6 pasos, persistencia tras reiniciar PostgreSQL/app, cero contraseñas ni informantes reales en el repo, y PoC funcionando en una segunda computadora como respaldo.
