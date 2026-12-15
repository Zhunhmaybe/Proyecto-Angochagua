# PoC — Registro Digital de Fichas de Campo (EMPOWER2LIV@UTN)

Prueba de concepto web para reemplazar el registro manual en Excel de la ficha de campo **Ingredientes, saberes y territorio de un plato tradicional andino** (Red CIGAS · Subproyecto 6 – Saberes Ancestrales), almacenando la información en una base de datos **PostgreSQL normalizada en 3FN**.

## Integrantes del equipo

| Integrante | Usuario GitHub | Enfoque principal en la PoC |
|---|---|---|
| Ramos Martínez Franklin David | `@Zhunhmaybe` | Análisis del Excel, scripts SQL y validación de datos |
| Esteban *(completar apellidos)* | `@TeboDev` | Normalización 3FN, diagrama E-R y diccionario de datos |
| Rueda Carlos *(completar apellidos)* | `@Carlos-Rueda` | Requisitos con IA, arquitectura y coordinación de flujo |

> **Nota ética:** En toda la PoC, pruebas y ejemplos se utilizan exclusivamente informantes, relatos y datos ficticios (`docs/06_ficha_ejemplo.xlsx`). Los saberes registrados pertenecen a las comunidades.

---

## Tecnologías elegidas y justificación (Actividad 4)

| Componente | Tecnología elegida | Justificación |
|---|---|---|
| Base de datos | **PostgreSQL 16** | Exigida por la tarea; garantiza integridad en 3FN mediante `CHECK`, claves compuestas, triggers de validación (`fn_validar_catalogos`, `fn_validar_parte`, `fn_validar_paso_ingrediente`), vista `v_ficha_resumen` y disponibilidad nativa en Fedora y AlmaLinux |
| Backend | **Python 3.12+ con FastAPI + Pydantic v2 + SQLAlchemy / psycopg** | Multiplataforma (Windows/macOS/Linux); valida reglas y errores por campo en el servidor, maneja transacciones SQL explícitas y genera documentación automática OpenAPI / Swagger en `/docs` |
| Acceso a datos | **Scripts SQL puros (`db/01_esquema.sql`, `db/02_catalogos.sql`)** | Cumple el requisito de ejecutar esquema y carga inicial de catálogos sin errores sobre una base de datos vacía |
| Frontend | **React + Vite + TypeScript** | Permite construir un formulario guiado por secciones sin recargar la página, tablas dinámicas de ingredientes/pasos, búsqueda en catálogos largos y diseño adaptable a tableta o celular |
| Pruebas | **pytest** | Automatiza la verificación de al menos 3 reglas críticas del negocio contra PostgreSQL |
| Configuración | **Variables de entorno (`.env` local, `.env.example` en Git)** | Evita exponer contraseñas o credenciales en el repositorio |

Detalle completo de la arquitectura de componentes en [`docs/05_arquitectura.md`](docs/05_arquitectura.md).

---

## Estructura del repositorio

```text
Proyecto-Angochagua/
├── README.md                    Integrantes, tecnologías elegidas y guía de instalación
├── BITACORA_IA.md               Registro de interacciones y correcciones realizadas a la IA
├── .gitignore                   Exclusión de .env, entornos virtuales, node_modules y logs
├── .env.example                 Plantilla de variables de entorno sin contraseñas reales
├── Idea_2.md                    Planificación general del proyecto por hitos
├── docs/
│   ├── 01_hallazgos.md          Hito 1 (Act. 1): 14 hallazgos del Excel y tiempo base (40 min)
│   ├── 02_requisitos.md         Hito 1 (Act. 2): 19 requisitos funcionales con IA revisados
│   ├── 03_modelo_datos.md       Hito 1 (Act. 3): Normalización 3FN, E-R, diccionario y 5 casos
│   ├── 04_scripts_sql.md        Hito 1 (Act. 3): Guía de los scripts SQL y exclusiones
│   ├── 05_arquitectura.md       Hito 1 (Act. 4): Stack elegido y diagrama de componentes
│   └── 06_ficha_ejemplo.xlsx    Hito 1 (Act. 1): Ficha de prueba cronometrada (datos ficticios)
├── db/
│   ├── 01_esquema.sql           12 tablas 3FN, restricciones, 3 funciones trigger y v_ficha_resumen
│   └── 02_catalogos.sql         29 catálogos (350 opciones) y 6 comunidades
├── backend/                     (Hito 2) API REST en FastAPI
└── frontend/                    (Hito 2) Aplicación web en React
```

---

## Instalación inicial de la base de datos (Hito 1)

Requisitos previos: **PostgreSQL 16+**.

1. Crear las variables de entorno locales a partir de la plantilla:
   ```bash
   cp .env.example .env
   ```
2. Crear una base de datos vacía y ejecutar los scripts en orden:
   ```bash
   createdb fichas
   psql -v ON_ERROR_STOP=1 -d fichas -f db/01_esquema.sql
   psql -v ON_ERROR_STOP=1 -d fichas -f db/02_catalogos.sql
   ```

*(En el Hito 2 y Hito 3 se completarán aquí los pasos de ejecución de `backend/`, `frontend/` y la nota técnica de despliegue para Fedora y AlmaLinux).*
