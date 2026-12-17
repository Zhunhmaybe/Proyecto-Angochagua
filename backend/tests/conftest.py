from pathlib import Path
from urllib.parse import urlparse, urlunparse
import psycopg
from psycopg.rows import dict_row
import pytest
from fastapi.testclient import TestClient

from app.config import ROOT_DIR, get_test_database_url
from app.db import get_db
from app.main import app


def _ensure_test_db(test_url: str) -> None:
    parsed = urlparse(test_url)
    db_name = parsed.path.lstrip("/")
    admin_url = urlunparse(parsed._replace(path="/postgres"))

    with psycopg.connect(admin_url, autocommit=True) as admin_conn:
        admin_conn.execute(f'DROP DATABASE IF EXISTS "{db_name}" WITH (FORCE)')
        admin_conn.execute(f'CREATE DATABASE "{db_name}" ENCODING \'UTF8\'')

    esquema_sql = (ROOT_DIR / "db" / "01_esquema.sql").read_text(encoding="utf-8")
    catalogos_sql = (ROOT_DIR / "db" / "02_catalogos.sql").read_text(encoding="utf-8")
    evidencias_sql = (ROOT_DIR / "db" / "04_evidencias.sql").read_text(encoding="utf-8")

    with psycopg.connect(test_url, autocommit=True) as conn:
        conn.execute(esquema_sql)
        conn.execute(catalogos_sql)
        conn.execute(evidencias_sql)


@pytest.fixture(scope="session")
def test_db_url():
    url = get_test_database_url()
    _ensure_test_db(url)
    return url


@pytest.fixture()
def db_conn(test_db_url):
    conn = psycopg.connect(test_db_url, row_factory=dict_row)
    try:
        yield conn
    finally:
        conn.close()


@pytest.fixture()
def client(test_db_url):
    # Limpia solo tablas de fichas/maestros antes de cada test conservando catálogos y comunidades
    with psycopg.connect(test_db_url, autocommit=True) as clean_conn:
        clean_conn.execute(
            "TRUNCATE TABLE paso_evidencia, paso_ingrediente, paso_preparacion, ficha_ingrediente_mes, "
            "ficha_ingrediente, ficha_significado, ficha, ingrediente, plato, informante CASCADE"
        )

    def override_get_db():
        conn = psycopg.connect(test_db_url, row_factory=dict_row)
        try:
            yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as tc:
        yield tc
    app.dependency_overrides.clear()
