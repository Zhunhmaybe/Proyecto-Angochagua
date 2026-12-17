from datetime import datetime
from uuid import UUID
from fastapi import APIRouter, Depends, Query
import psycopg
from app.db import get_db
from app.errors import field_error
from app.schemas import FichaCreateIn, FichaGeneralUpdateIn
from app.services import (
    _clean_text,
    obtener_ficha_completa,
    upsert_informante,
    upsert_plato,
    validar_ficha_para_completar,
)

router = APIRouter(prefix="/api/fichas", tags=["Fichas"])


@router.get("")
def listar_fichas(
    estado: str | None = Query(default=None, pattern="^(BORRADOR|COMPLETA)$"),
    q: str = "",
    db: psycopg.Connection = Depends(get_db),
):
    like = f"%{q.strip()}%"
    sql = """
        SELECT f.id, f.codigo, f.estado, f.fecha_registro, f.actualizado_en,
               c.nombre AS comunidad, p.nombre_comun AS plato,
               COALESCE(vr.total_ingredientes, 0) AS total_ingredientes,
               COALESCE(vr.total_pasos, 0) AS total_pasos
        FROM ficha f
        LEFT JOIN comunidad c ON c.id = f.comunidad_id
        LEFT JOIN plato p ON p.id = f.plato_id
        LEFT JOIN v_ficha_resumen vr ON vr.ficha_id = f.id
        WHERE (%s::TEXT IS NULL OR f.estado = %s)
          AND (
              f.codigo ILIKE %s
              OR COALESCE(p.nombre_comun, '') ILIKE %s
              OR COALESCE(c.nombre, '') ILIKE %s
          )
        ORDER BY f.actualizado_en DESC
    """
    return db.execute(sql, (estado, estado, like, like, like)).fetchall()


@router.post("", status_code=201)
def crear_ficha(payload: FichaCreateIn, db: psycopg.Connection = Depends(get_db)):
    ahora = datetime.now()
    row = db.execute(
        """
        INSERT INTO ficha (codigo, estado, fecha_registro, hora_registro)
        VALUES (%s, 'BORRADOR', %s, %s)
        RETURNING id
        """,
        (payload.codigo, ahora.date(), ahora.time().replace(microsecond=0)),
    ).fetchone()
    return obtener_ficha_completa(db, row["id"])


@router.get("/{ficha_id}")
def consultar_ficha(ficha_id: UUID, db: psycopg.Connection = Depends(get_db)):
    ficha = obtener_ficha_completa(db, ficha_id)
    if not ficha:
        raise field_error("general", "Ficha no encontrada.", status_code=404)
    return ficha


@router.put("/{ficha_id}")
def actualizar_datos_generales(
    ficha_id: UUID,
    payload: FichaGeneralUpdateIn,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        existe = db.execute("SELECT id FROM ficha WHERE id = %s", (ficha_id,)).fetchone()
        if not existe:
            raise field_error("general", "Ficha no encontrada.", status_code=404)

        informante_id = upsert_informante(db, payload.informante) if payload.informante else None
        plato_id = upsert_plato(db, payload.plato) if payload.plato else None

        db.execute(
            """
            UPDATE ficha
            SET fecha_registro = %s,
                hora_registro = %s,
                comunidad_id = %s,
                latitud = %s,
                longitud = %s,
                altitud_msnm = %s,
                informante_id = %s,
                idioma_id = %s,
                idioma_otro = %s,
                anios_preparando = %s,
                aprendio_de_id = %s,
                relato_aprendizaje = %s,
                plato_id = %s,
                nombre_local_plato = %s,
                ocasion_id = %s,
                ocasion_otro = %s,
                frecuencia_id = %s,
                motivo_abandono = %s,
                tiempo_declarado_horas = %s,
                quien_prepara_id = %s,
                quien_prepara_otro = %s,
                naturaleza_id = %s,
                como_come_id = %s,
                como_come_otro = %s,
                como_sirve_id = %s,
                como_sirve_otro = %s,
                orden_servicio_id = %s,
                orden_servicio_otro = %s,
                comida_dia_id = %s,
                comida_dia_otro = %s,
                actualizado_en = NOW()
            WHERE id = %s
            """,
            (
                payload.fecha_registro,
                payload.hora_registro,
                payload.comunidad_id,
                payload.latitud,
                payload.longitud,
                payload.altitud_msnm,
                informante_id,
                payload.idioma_id,
                _clean_text(payload.idioma_otro),
                payload.anios_preparando,
                payload.aprendio_de_id,
                _clean_text(payload.relato_aprendizaje),
                plato_id,
                _clean_text(payload.nombre_local_plato),
                payload.ocasion_id,
                _clean_text(payload.ocasion_otro),
                payload.frecuencia_id,
                _clean_text(payload.motivo_abandono),
                payload.tiempo_declarado_horas,
                payload.quien_prepara_id,
                _clean_text(payload.quien_prepara_otro),
                payload.naturaleza_id,
                payload.como_come_id,
                _clean_text(payload.como_come_otro),
                payload.como_sirve_id,
                _clean_text(payload.como_sirve_otro),
                payload.orden_servicio_id,
                _clean_text(payload.orden_servicio_otro),
                payload.comida_dia_id,
                _clean_text(payload.comida_dia_otro),
                ficha_id,
            ),
        )

        db.execute("DELETE FROM ficha_significado WHERE ficha_id = %s", (ficha_id,))
        for sig in payload.significados:
            db.execute(
                """
                INSERT INTO ficha_significado (ficha_id, orden, significado_id)
                VALUES (%s, %s, %s)
                """,
                (ficha_id, sig.orden, sig.significado_id),
            )

    return obtener_ficha_completa(db, ficha_id)


@router.post("/{ficha_id}/completar")
def completar_ficha(ficha_id: UUID, db: psycopg.Connection = Depends(get_db)):
    with db.transaction():
        validar_ficha_para_completar(db, ficha_id)
        db.execute(
            "UPDATE ficha SET estado = 'COMPLETA', actualizado_en = NOW() WHERE id = %s",
            (ficha_id,),
        )
    return obtener_ficha_completa(db, ficha_id)


@router.get("/{ficha_id}/resumen")
def obtener_resumen(ficha_id: UUID, db: psycopg.Connection = Depends(get_db)):
    row = db.execute("SELECT * FROM v_ficha_resumen WHERE ficha_id = %s", (ficha_id,)).fetchone()
    if not row:
        raise field_error("general", "Ficha no encontrada.", status_code=404)
    return row
