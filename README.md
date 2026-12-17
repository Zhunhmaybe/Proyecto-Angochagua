# PoC — Registro Digital de Fichas de Campo (EMPOWER2LIV@UTN)

Prueba de concepto web para reemplazar la ficha manual en Excel **Ingredientes, saberes y territorio de un plato tradicional andino** (Red CIGAS · Subproyecto 6 – Saberes Ancestrales), almacenando la información en una base de datos **PostgreSQL normalizada en 3FN**.

## Integrantes del equipo

| Integrante | Usuario GitHub | Responsabilidad principal |
|---|---|---|
| Ramos Martínez Franklin David | `@Zhunhmaybe` | Scripts SQL, API de fichas/resumen y pruebas `pytest` |
| Esteban *(completar apellidos)* | `@TeboDev` | Normalización 3FN, diagrama E-R, diccionario y catálogos |
| Rueda Carlos *(completar apellidos)* | `@Carlos-Rueda` | Requisitos con IA, arquitectura y frontend React |

> **Ética y protección de datos:** En la PoC, las semillas de prueba y las herramientas de IA se usan exclusivamente **informantes, relatos y coordenadas ficticios**. Los saberes pertenecen a las comunidades.

---

## Tecnologías elegidas y justificación

| Componente | Tecnología elegida | Justificación |
|---|---|---|
| **Base de datos** | **PostgreSQL 16+** | Exigida por la guía; soporta `CHECK`, claves compuestas, triggers PL/pgSQL (`fn_validar_catalogos`, `fn_validar_parte`, `fn_validar_paso_ingrediente`), vista calculada `v_ficha_resumen` y disponibilidad nativa en Fedora/AlmaLinux |
| **Backend** | **Python 3.12+ + FastAPI + Pydantic v2 + psycopg 3** | Multiplataforma; validación estricta con errores por campo en HTTP 422, transacciones explícitas (`COMMIT`/`ROLLBACK`) y documentación OpenAPI automática en `/docs` |
| **Scripts SQL** | **SQL puro** (`db/01_esquema.sql`, `db/02_catalogos.sql`, `db/03_datos_prueba.sql`) | Se ejecutan sin errores sobre una base PostgreSQL vacía |
| **Frontend** | **React 18+ + Vite + TypeScript** | Asistente guiado de 6 pasos sin recargar página, combos con búsqueda, filtros dinámicos vegetal/animal, gestión en vivo de ingredientes/pasos y diseño adaptable a tableta/celular |
| **Pruebas** | **pytest + httpx** | Pruebas automatizadas contra una base PostgreSQL limpia para validar las reglas críticas de negocio |

Ver diagrama de arquitectura en [`docs/05_arquitectura.md`](docs/05_arquitectura.md).

---

## Instalación desde cero (Windows / Linux / macOS)

### Requisitos previos
- **PostgreSQL 16+** (con `psql` y `createdb`)
- **Python 3.12+**
- **Node.js 20+ (LTS)** y **npm**

### 1. Configurar variables de entorno
```bash
cp .env.example .env
# Edita .env con tu usuario y contraseña local de PostgreSQL (nunca subas .env a Git)
```

### 2. Crear la base de datos y cargar esquema, catálogos y ficha de prueba (≥10 ingredientes, ≥6 pasos)
```bash
createdb fichas
psql -v ON_ERROR_STOP=1 -d fichas -f db/01_esquema.sql
psql -v ON_ERROR_STOP=1 -d fichas -f db/02_catalogos.sql
psql -v ON_ERROR_STOP=1 -d fichas -f db/03_datos_prueba.sql
psql -v ON_ERROR_STOP=1 -d fichas -f db/04_evidencias.sql
```

### 3. Instalar y ejecutar el backend (`FastAPI`)
```bash
cd backend
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# Linux / macOS:     source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
- API disponible en `http://localhost:8000`
- Documentación OpenAPI (Swagger) en `http://localhost:8000/docs`

### 4. Ejecutar pruebas automatizadas (`pytest`)
*(Requiere que exista o pueda crearse la base de prueba `fichas_test` indicada en `TEST_DATABASE_URL` del `.env`)*
```bash
cd backend
pytest -v
```

### 5. Instalar y ejecutar el frontend (`React + Vite`)
En otra terminal:
```bash
cd frontend
npm install
npm run dev
```
- Aplicación web disponible en `http://localhost:5173`

---

## Nota de despliegue futuro en Fedora Linux (PoC) y AlmaLinux (producción)

La aplicación no depende de rutas ni librerías exclusivas de Windows/macOS. Para desplegar en **Fedora** o **AlmaLinux**:
- **Paquetes y versiones:** `postgresql-server` (16+), `python3.12` + `python3-pip`, `nodejs` (20+ LTS) y `nginx` (para servir el build estático `frontend/dist` y hacer proxy reverso hacia Uvicorn/Gunicorn).
- **Servicios (`systemd`):** habilitar `postgresql`, un servicio `fichas-api.service` ejecutando `uvicorn app.main:app --host 127.0.0.1 --port 8000` y `nginx` en los puertos `80`/`443` (**HTTPS con Certbot/Let's Encrypt obligatorio para que el navegador habilite la geolocalización GPS en tabletas y celulares**).
- **Almacenamiento de evidencias:** el frontend comprime las fotos a WebP/JPEG ligero, guarda en PostgreSQL únicamente metadata, hash SHA-256 y miniatura ligera (`paso_evidencia`), y sincroniza el archivo hacia **Supabase Storage** cuando hay conexión (resguardando copia en `backend/storage_local/` e IndexedDB si está sin red).
- **Firewall (`firewalld`):** abrir solo `http` (`80/tcp`) y `https` (`443/tcp`); mantener `5432/tcp` y `8000/tcp` escuchando únicamente en `127.0.0.1`.
- **SELinux:** en modo `Enforcing`, habilitar `setsebool -P httpd_can_network_connect 1` para permitir que Nginx se conecte al backend en el puerto `8000` y asignar contexto `httpd_sys_content_t` a `frontend/dist`.
