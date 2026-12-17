import base64
import hashlib
import re
from pathlib import Path
from uuid import UUID
from fastapi import APIRouter, Depends
import httpx
import psycopg
from app.config import get_local_storage_dir, get_supabase_config
from app.db import get_db
from app.errors import field_error
from app.schemas import EvidenciaUploadIn
from app.services import obtener_ficha_completa

router = APIRouter(tags=["Evidencias"])

MAX_EVIDENCIA_BYTES = 2 * 1024 * 1024  # 2 MB máximo por documento/foto comprimida


def _safe_filename(name: str) -> str:
    clean = Path(name).name
    return re.sub(r"[^A-Za-z0-9._-]", "_", clean) or "evidencia.bin"


def _try_upload_supabase(storage_path: str, raw_bytes: bytes, mime_type: str) -> tuple[str, str] | None:
    cfg = get_supabase_config()
    if not cfg["url"] or not cfg["service_key"]:
        return None
    endpoint = f"{cfg['url']}/storage/v1/object/{cfg['bucket']}/{storage_path}"
    headers = {
        "Authorization": f"Bearer {cfg['service_key']}",
        "apikey": cfg["service_key"],
        "Content-Type": mime_type,
        "x-upsert": "true",
    }
    try:
        resp = httpx.post(endpoint, content=raw_bytes, headers=headers, timeout=10.0)
        if resp.status_code in (200, 201):
            public_url = f"{cfg['url']}/storage/v1/object/public/{cfg['bucket']}/{storage_path}"
            return cfg["bucket"], public_url
    except httpx.HTTPError:
        return None
    return None


@router.post("/api/fichas/{ficha_id}/pasos/{paso_id}/evidencias", status_code=201)
def subir_evidencia(
    ficha_id: UUID,
    paso_id: UUID,
    payload: EvidenciaUploadIn,
    db: psycopg.Connection = Depends(get_db),
):
    paso = db.execute(
        "SELECT id FROM paso_preparacion WHERE id = %s AND ficha_id = %s",
        (paso_id, ficha_id),
    ).fetchone()
    if not paso:
        raise field_error("general", "Paso de preparación no encontrado.", status_code=404)

    b64_data = payload.contenido_base64.split(",", 1)[-1]
    try:
        raw_bytes = base64.b64decode(b64_data, validate=True)
    except Exception:
        raise field_error("evidencia", "El archivo codificado no es válido.")

    if len(raw_bytes) == 0 or len(raw_bytes) > MAX_EVIDENCIA_BYTES:
        raise field_error(
            "evidencia",
            "El archivo comprimido debe pesar entre 1 byte y 2 MB para no saturar la base.",
        )

    sha = hashlib.sha256(raw_bytes).hexdigest()
    safe_name = _safe_filename(payload.nombre_archivo)
    storage_path = f"{ficha_id}/{paso_id}/{sha[:12]}_{safe_name}"

    uploaded = _try_upload_supabase(storage_path, raw_bytes, payload.mime_type)
    ruta_local: str | None = None
    estado_sync = "LOCAL_PENDIENTE"
    bucket = None
    supa_path = None
    url_remota = None

    if uploaded:
        bucket, url_remota = uploaded
        supa_path = storage_path
        estado_sync = "SUBIDO_SUPABASE"
    else:
        target_dir = get_local_storage_dir() / str(paso_id)
        target_dir.mkdir(parents=True, exist_ok=True)
        local_file = target_dir / f"{sha[:12]}_{safe_name}"
        local_file.write_bytes(raw_bytes)
        ruta_local = str(local_file)

    with db.transaction():
        db.execute(
            """
            INSERT INTO paso_evidencia (
                paso_id, nombre_archivo, mime_type, tamano_bytes, sha256,
                estado_sync, ruta_local, supabase_bucket, supabase_path, url_remota, miniatura_data_url
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (
                paso_id,
                safe_name,
                payload.mime_type,
                len(raw_bytes),
                sha,
                estado_sync,
                ruta_local,
                bucket,
                supa_path,
                url_remota,
                payload.miniatura_data_url,
            ),
        )
        db.execute(
            "UPDATE paso_preparacion SET evidencia_archivo = %s WHERE id = %s",
            (safe_name, paso_id),
        )
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)


@router.post("/api/evidencias/sincronizar")
def sincronizar_evidencias(db: psycopg.Connection = Depends(get_db)):
    cfg = get_supabase_config()
    if not cfg["url"] or not cfg["service_key"]:
        return {
            "sincronizadas": 0,
            "pendientes": db.execute(
                "SELECT COUNT(*) AS c FROM paso_evidencia WHERE estado_sync = 'LOCAL_PENDIENTE'"
            ).fetchone()["c"],
            "mensaje": "Supabase no configurado en .env; las evidencias siguen resguardadas localmente.",
        }

    pendientes = db.execute(
        """
        SELECT pe.id, pe.paso_id, pp.ficha_id, pe.nombre_archivo, pe.mime_type, pe.sha256, pe.ruta_local
        FROM paso_evidencia pe
        JOIN paso_preparacion pp ON pp.id = pe.paso_id
        WHERE pe.estado_sync = 'LOCAL_PENDIENTE'
        """
    ).fetchall()

    sincronizadas = 0
    for item in pendientes:
        if not item["ruta_local"] or not Path(item["ruta_local"]).exists():
            continue
        raw_bytes = Path(item["ruta_local"]).read_bytes()
        storage_path = f"{item['ficha_id']}/{item['paso_id']}/{item['sha256'][:12]}_{item['nombre_archivo']}"
        uploaded = _try_upload_supabase(storage_path, raw_bytes, item["mime_type"])
        if uploaded:
            bucket, url_remota = uploaded
            db.execute(
                """
                UPDATE paso_evidencia
                SET estado_sync = 'SUBIDO_SUPABASE',
                    supabase_bucket = %s,
                    supabase_path = %s,
                    url_remota = %s
                WHERE id = %s
                """,
                (bucket, storage_path, url_remota, item["id"]),
            )
            sincronizadas += 1

    restantes = db.execute(
        "SELECT COUNT(*) AS c FROM paso_evidencia WHERE estado_sync = 'LOCAL_PENDIENTE'"
    ).fetchone()["c"]
    return {
        "sincronizadas": sincronizadas,
        "pendientes": restantes,
        "mensaje": f"Se sincronizaron {sincronizadas} archivo(s) con Supabase.",
    }


@router.delete("/api/fichas/{ficha_id}/pasos/{paso_id}/evidencias/{evidencia_id}")
def eliminar_evidencia(
    ficha_id: UUID,
    paso_id: UUID,
    evidencia_id: UUID,
    db: psycopg.Connection = Depends(get_db),
):
    row = db.execute(
        """
        SELECT pe.id, pe.ruta_local
        FROM paso_evidencia pe
        JOIN paso_preparacion pp ON pp.id = pe.paso_id
        WHERE pe.id = %s AND pe.paso_id = %s AND pp.ficha_id = %s
        """,
        (evidencia_id, paso_id, ficha_id),
    ).fetchone()
    if not row:
        raise field_error("general", "Evidencia no encontrada.", status_code=404)

    with db.transaction():
        db.execute("DELETE FROM paso_evidencia WHERE id = %s", (evidencia_id,))
        if row["ruta_local"] and Path(row["ruta_local"]).exists():
            Path(row["ruta_local"]).unlink(missing_ok=True)
    return obtener_ficha_completa(db, ficha_id)
