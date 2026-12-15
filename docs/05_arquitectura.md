# Issue #6: Definir la arquitectura y las tecnologías

**Hito 1: Análisis y diseño** · Rama: `feature/arquitectura` · Se integra a `develop` con un pull request revisado por otro integrante.

---

## Actividad 4. Arquitectura de componentes

### 4.1 Tecnologías

| Componente     | Tecnología elegida                                                           | Justificación                                                                                                                                                                                      |
| -------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base de datos  | **PostgreSQL 16**                                                            | Exigida por la tarea; soporte sólido para `CHECK`, claves compuestas, vistas y disponible de forma nativa en Fedora y AlmaLinux                                                                    |
| Backend        | **Python 3.12+ con FastAPI + Pydantic v2 + SQLAlchemy / psycopg**            | Multiplataforma (Windows/macOS/Linux); tipado fuerte con validaciones por campo listas para el frontend; genera documentación **OpenAPI / Swagger** automática (`/docs`) exigida en la Actividad 5 |
| Acceso a datos | Scripts SQL puros (`db/01_esquema.sql` y `db/02_catalogos.sql`)              | La tarea exige scripts SQL que se ejecuten sin errores sobre una base vacía                                                                                                                        |
| Frontend       | **React (Vite + TypeScript)**                                                | Componentes reutilizables para asistente por pasos, tablas dinámicas de ingredientes/pasos sin recargar la página, búsqueda en listas largas y diseño responsivo para tableta/celular              |
| Pruebas        | **pytest** contra una base PostgreSQL de prueba                              | Cubre el criterio de excelencia de la rúbrica (3 o más reglas de negocio con pruebas automatizadas que pasan)                                                                                      |
| Configuración  | Variables de entorno (`python-dotenv`), `.env` local y `.env.example` en Git | Ninguna contraseña ni dato sensible en el repositorio                                                                                                                                              |
| Contenedores   | Docker o Podman con `compose.yaml` (opcional).                               | Opcional según la guía; no obligatorio para ejecutar ni defender la PoC                                                                                                                            |

### 4.2 Diagrama de componentes

```mermaid
flowchart LR
    U[Navegador<br/>PC / tableta / celular] -->|HTTP| FE
    subgraph FE[Frontend: React + Vite + TypeScript]
        F1[Formulario por secciones<br/>con indicador de avance]
        F2[Tablas de ingredientes y pasos]
        F3[Resumen de la ficha]
    end
    FE -->|REST / JSON| BE
    subgraph BE[Backend: FastAPI]
        B1[Routers REST<br/>OpenAPI en /docs]
        B2[Esquemas Pydantic v2<br/>validación por campo]
        B3[Servicios: reglas de la ficha]
        B4[SQLAlchemy / psycopg<br/>transacciones]
    end
    B1 --> B2 --> B3 --> B4
    B4 -->|SQL| DB[(PostgreSQL 16)]
    T[pytest] -.-> BE
```
