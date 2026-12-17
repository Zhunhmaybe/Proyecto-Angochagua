from fastapi import Depends, FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import psycopg
from app.config import get_cors_origins
from app.db import get_db
from app.errors import AppValidationError, translate_pg_error
from app.routers import catalogos, evidencias, fichas, ingredientes, pasos

app = FastAPI(
    title="API PoC Saberes Ancestrales — EMPOWER2LIV@UTN",
    description="Registro digital de fichas de campo (datos generales, ingredientes, preparación y resumen).",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(AppValidationError)
async def handle_app_validation(_request: Request, exc: AppValidationError):
    return JSONResponse(status_code=exc.status_code, content={"detail": exc.errors})


@app.exception_handler(RequestValidationError)
async def handle_pydantic_validation(_request: Request, exc: RequestValidationError):
    errors = []
    for err in exc.errors():
        loc = [str(part) for part in err.get("loc", []) if part != "body"]
        field = ".".join(loc) if loc else "general"
        errors.append({"field": field, "message": err.get("msg", "Dato inválido.")})
    return JSONResponse(status_code=422, content={"detail": errors})


@app.exception_handler(psycopg.Error)
async def handle_pg_error(_request: Request, exc: psycopg.Error):
    translated = translate_pg_error(exc)
    return JSONResponse(status_code=translated.status_code, content={"detail": translated.errors})


@app.get("/health", tags=["Sistema"])
def health(db: psycopg.Connection = Depends(get_db)):
    row = db.execute("SELECT COUNT(*) AS catalogos FROM catalogo").fetchone()
    return {"status": "ok", "catalogos": row["catalogos"]}


app.include_router(catalogos.router)
app.include_router(fichas.router)
app.include_router(ingredientes.router)
app.include_router(pasos.router)
app.include_router(evidencias.router)
