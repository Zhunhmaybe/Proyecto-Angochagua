from collections.abc import Generator
import psycopg
from psycopg.rows import dict_row
from app.config import get_database_url


def get_db() -> Generator[psycopg.Connection, None, None]:
    """Entrega una conexión por petición con commit/rollback automático."""
    conn = psycopg.connect(get_database_url(), row_factory=dict_row)
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()
