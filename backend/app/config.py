import os
from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parents[2]
load_dotenv(ROOT_DIR / ".env")


def get_database_url() -> str:
    return os.getenv(
        "DATABASE_URL",
        f"postgresql://{os.getenv('PGUSER', 'postgres')}:{os.getenv('PGPASSWORD', '')}"
        f"@{os.getenv('PGHOST', 'localhost')}:{os.getenv('PGPORT', '5432')}/{os.getenv('PGDATABASE', 'fichas')}",
    )


def get_test_database_url() -> str:
    return os.getenv(
        "TEST_DATABASE_URL",
        f"postgresql://{os.getenv('PGUSER', 'postgres')}:{os.getenv('PGPASSWORD', '')}"
        f"@{os.getenv('PGHOST', 'localhost')}:{os.getenv('PGPORT', '5432')}/fichas_test",
    )


def get_cors_origins() -> list[str]:
    raw = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
    return [item.strip() for item in raw.split(",") if item.strip()]


def get_supabase_config() -> dict[str, str]:
    return {
        "url": os.getenv("SUPABASE_URL", "").strip().rstrip("/"),
        "service_key": os.getenv("SUPABASE_SERVICE_KEY", "").strip(),
        "bucket": os.getenv("SUPABASE_BUCKET", "evidencias").strip() or "evidencias",
    }


def get_local_storage_dir() -> Path:
    path = ROOT_DIR / "backend" / "storage_local"
    path.mkdir(parents=True, exist_ok=True)
    return path
