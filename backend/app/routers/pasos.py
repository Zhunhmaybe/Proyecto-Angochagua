from uuid import UUID
from fastapi import APIRouter, Depends
import psycopg
from app.db import get_db
from app.errors import field_error
from app.schemas import PasoPreparacionIn, PasosReordenIn
from app.services import _clean_text, obtener_ficha_completa, renumerar_tabla_ficha

router = APIRouter(prefix="/api/fichas/{ficha_id}/pasos", tags=["Pasos de Preparación"])


def _reemplazar_paso_ingredientes(conn: psycopg.Connection, paso_id: UUID, ingredientes_ids: list[UUID]) -> None:
    conn.execute("DELETE FROM paso_ingrediente WHERE paso_id = %s", (paso_id,))
    seen = set()
    for fi_id in ingredientes_ids:
        if fi_id in seen:
            continue
        seen.add(fi_id)
        conn.execute(
            "INSERT INTO paso_ingrediente (paso_id, ficha_ingrediente_id) VALUES (%s, %s)",
            (paso_id, fi_id),
        )


@router.post("", status_code=201)
def agregar_paso(
    ficha_id: UUID,
    payload: PasoPreparacionIn,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        if not db.execute("SELECT 1 FROM ficha WHERE id = %s", (ficha_id,)).fetchone():
            raise field_error("general", "Ficha no encontrada.", status_code=404)

        next_num = db.execute(
            "SELECT COALESCE(MAX(numero), 0) + 1 AS sig FROM paso_preparacion WHERE ficha_id = %s",
            (ficha_id,),
        ).fetchone()["sig"]

        paso = db.execute(
            """
            INSERT INTO paso_preparacion (
                ficha_id, numero, descripcion, tecnica_id, tecnica_otro,
                tecnica_local_id, tecnica_local_otro, utensilio_id, utensilio_otro,
                equipo_id, equipo_otro, tiempo_minutos, responsable_id, gesto_ritual, evidencia_archivo
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING id
            """,
            (
                ficha_id,
                next_num,
                payload.descripcion.strip(),
                payload.tecnica_id,
                _clean_text(payload.tecnica_otro),
                payload.tecnica_local_id,
                _clean_text(payload.tecnica_local_otro),
                payload.utensilio_id,
                _clean_text(payload.utensilio_otro),
                payload.equipo_id,
                _clean_text(payload.equipo_otro),
                payload.tiempo_minutos,
                payload.responsable_id,
                _clean_text(payload.gesto_ritual),
                _clean_text(payload.evidencia_archivo),
            ),
        ).fetchone()
        _reemplazar_paso_ingredientes(db, paso["id"], payload.ingredientes_ids)
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)


@router.put("/reordenar")
def reordenar_pasos(
    ficha_id: UUID,
    payload: PasosReordenIn,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        actuales = db.execute(
            "SELECT id FROM paso_preparacion WHERE ficha_id = %s", (ficha_id,)
        ).fetchall()
        actual_ids = {r["id"] for r in actuales}
        if set(payload.pasos_ids) != actual_ids or len(payload.pasos_ids) != len(actual_ids):
            raise field_error("pasos", "La lista de pasos a reordenar no coincide con la ficha.")

        db.execute(
            "UPDATE paso_preparacion SET numero = numero + 10000 WHERE ficha_id = %s",
            (ficha_id,),
        )
        for idx, pid in enumerate(payload.pasos_ids, start=1):
            db.execute("UPDATE paso_preparacion SET numero = %s WHERE id = %s", (idx, pid))
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)


@router.put("/{paso_id}")
def editar_paso(
    ficha_id: UUID,
    paso_id: UUID,
    payload: PasoPreparacionIn,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        actual = db.execute(
            "SELECT id FROM paso_preparacion WHERE id = %s AND ficha_id = %s",
            (paso_id, ficha_id),
        ).fetchone()
        if not actual:
            raise field_error("general", "Paso de preparación no encontrado.", status_code=404)

        db.execute(
            """
            UPDATE paso_preparacion
            SET descripcion = %s,
                tecnica_id = %s,
                tecnica_otro = %s,
                tecnica_local_id = %s,
                tecnica_local_otro = %s,
                utensilio_id = %s,
                utensilio_otro = %s,
                equipo_id = %s,
                equipo_otro = %s,
                tiempo_minutos = %s,
                responsable_id = %s,
                gesto_ritual = %s,
                evidencia_archivo = %s
            WHERE id = %s
            """,
            (
                payload.descripcion.strip(),
                payload.tecnica_id,
                _clean_text(payload.tecnica_otro),
                payload.tecnica_local_id,
                _clean_text(payload.tecnica_local_otro),
                payload.utensilio_id,
                _clean_text(payload.utensilio_otro),
                payload.equipo_id,
                _clean_text(payload.equipo_otro),
                payload.tiempo_minutos,
                payload.responsable_id,
                _clean_text(payload.gesto_ritual),
                _clean_text(payload.evidencia_archivo),
                paso_id,
            ),
        )
        _reemplazar_paso_ingredientes(db, paso_id, payload.ingredientes_ids)
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)


@router.post("/{paso_id}/duplicar", status_code=201)
def duplicar_paso(
    ficha_id: UUID,
    paso_id: UUID,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        origen = db.execute(
            "SELECT * FROM paso_preparacion WHERE id = %s AND ficha_id = %s",
            (paso_id, ficha_id),
        ).fetchone()
        if not origen:
            raise field_error("general", "Paso de preparación no encontrado.", status_code=404)

        next_num = db.execute(
            "SELECT COALESCE(MAX(numero), 0) + 1 AS sig FROM paso_preparacion WHERE ficha_id = %s",
            (ficha_id,),
        ).fetchone()["sig"]

        copia = db.execute(
            """
            INSERT INTO paso_preparacion (
                ficha_id, numero, descripcion, tecnica_id, tecnica_otro,
                tecnica_local_id, tecnica_local_otro, utensilio_id, utensilio_otro,
                equipo_id, equipo_otro, tiempo_minutos, responsable_id, gesto_ritual, evidencia_archivo
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING id
            """,
            (
                ficha_id,
                next_num,
                origen["descripcion"],
                origen["tecnica_id"],
                origen["tecnica_otro"],
                origen["tecnica_local_id"],
                origen["tecnica_local_otro"],
                origen["utensilio_id"],
                origen["utensilio_otro"],
                origen["equipo_id"],
                origen["equipo_otro"],
                origen["tiempo_minutos"],
                origen["responsable_id"],
                origen["gesto_ritual"],
                origen["evidencia_archivo"],
            ),
        ).fetchone()

        db.execute(
            """
            INSERT INTO paso_ingrediente (paso_id, ficha_ingrediente_id)
            SELECT %s, ficha_ingrediente_id
            FROM paso_ingrediente
            WHERE paso_id = %s
            """,
            (copia["id"], paso_id),
        )
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)


@router.delete("/{paso_id}")
def eliminar_paso(
    ficha_id: UUID,
    paso_id: UUID,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        res = db.execute(
            "DELETE FROM paso_preparacion WHERE id = %s AND ficha_id = %s",
            (paso_id, ficha_id),
        )
        if res.rowcount == 0:
            raise field_error("general", "Paso de preparación no encontrado.", status_code=404)
        renumerar_tabla_ficha(db, "paso_preparacion", ficha_id)
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)
