from uuid import UUID
from fastapi import APIRouter, Depends
import psycopg
from app.db import get_db
from app.errors import field_error
from app.schemas import FichaIngredienteIn
from app.services import (
    _clean_text,
    obtener_ficha_completa,
    renumerar_tabla_ficha,
    upsert_ingrediente,
    validar_cantidad_por_unidad,
)

router = APIRouter(prefix="/api/fichas/{ficha_id}/ingredientes", tags=["Ingredientes"])


def _reemplazar_meses(conn: psycopg.Connection, fi_id: UUID, meses) -> None:
    conn.execute("DELETE FROM ficha_ingrediente_mes WHERE ficha_ingrediente_id = %s", (fi_id,))
    seen = set()
    for item in meses:
        if item.mes_id in seen:
            continue
        seen.add(item.mes_id)
        conn.execute(
            """
            INSERT INTO ficha_ingrediente_mes (ficha_ingrediente_id, mes_id, mes_otro)
            VALUES (%s, %s, %s)
            """,
            (fi_id, item.mes_id, _clean_text(item.mes_otro)),
        )


@router.post("", status_code=201)
def agregar_ingrediente(
    ficha_id: UUID,
    payload: FichaIngredienteIn,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        if not db.execute("SELECT 1 FROM ficha WHERE id = %s", (ficha_id,)).fetchone():
            raise field_error("general", "Ficha no encontrada.", status_code=404)

        validar_cantidad_por_unidad(db, payload.unidad_id, payload.cantidad)
        ing_id = upsert_ingrediente(db, payload)
        next_num = db.execute(
            "SELECT COALESCE(MAX(numero), 0) + 1 AS sig FROM ficha_ingrediente WHERE ficha_id = %s",
            (ficha_id,),
        ).fetchone()["sig"]

        row = db.execute(
            """
            INSERT INTO ficha_ingrediente (
                ficha_id, numero, ingrediente_id, nombre_local, valor_termico_id, valor_dual_id,
                parte_id, parte_otro, unidad_id, unidad_otro, cantidad,
                procesamiento_id, procesamiento_otro, es_indispensable, obtencion_id, disponibilidad_id
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING id
            """,
            (
                ficha_id,
                next_num,
                ing_id,
                _clean_text(payload.nombre_local),
                payload.valor_termico_id,
                payload.valor_dual_id,
                payload.parte_id,
                _clean_text(payload.parte_otro),
                payload.unidad_id,
                _clean_text(payload.unidad_otro),
                payload.cantidad,
                payload.procesamiento_id,
                _clean_text(payload.procesamiento_otro),
                payload.es_indispensable,
                payload.obtencion_id,
                payload.disponibilidad_id,
            ),
        ).fetchone()
        _reemplazar_meses(db, row["id"], payload.meses)
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)


@router.put("/{fi_id}")
def editar_ingrediente(
    ficha_id: UUID,
    fi_id: UUID,
    payload: FichaIngredienteIn,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        actual = db.execute(
            "SELECT id FROM ficha_ingrediente WHERE id = %s AND ficha_id = %s",
            (fi_id, ficha_id),
        ).fetchone()
        if not actual:
            raise field_error("general", "Ingrediente de la ficha no encontrado.", status_code=404)

        validar_cantidad_por_unidad(db, payload.unidad_id, payload.cantidad)
        ing_id = upsert_ingrediente(db, payload)

        db.execute(
            """
            UPDATE ficha_ingrediente
            SET ingrediente_id = %s,
                nombre_local = %s,
                valor_termico_id = %s,
                valor_dual_id = %s,
                parte_id = %s,
                parte_otro = %s,
                unidad_id = %s,
                unidad_otro = %s,
                cantidad = %s,
                procesamiento_id = %s,
                procesamiento_otro = %s,
                es_indispensable = %s,
                obtencion_id = %s,
                disponibilidad_id = %s
            WHERE id = %s
            """,
            (
                ing_id,
                _clean_text(payload.nombre_local),
                payload.valor_termico_id,
                payload.valor_dual_id,
                payload.parte_id,
                _clean_text(payload.parte_otro),
                payload.unidad_id,
                _clean_text(payload.unidad_otro),
                payload.cantidad,
                payload.procesamiento_id,
                _clean_text(payload.procesamiento_otro),
                payload.es_indispensable,
                payload.obtencion_id,
                payload.disponibilidad_id,
                fi_id,
            ),
        )
        _reemplazar_meses(db, fi_id, payload.meses)
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)


@router.post("/{fi_id}/duplicar", status_code=201)
def duplicar_ingrediente(
    ficha_id: UUID,
    fi_id: UUID,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        origen = db.execute(
            "SELECT * FROM ficha_ingrediente WHERE id = %s AND ficha_id = %s",
            (fi_id, ficha_id),
        ).fetchone()
        if not origen:
            raise field_error("general", "Ingrediente de la ficha no encontrado.", status_code=404)

        next_num = db.execute(
            "SELECT COALESCE(MAX(numero), 0) + 1 AS sig FROM ficha_ingrediente WHERE ficha_id = %s",
            (ficha_id,),
        ).fetchone()["sig"]

        copia = db.execute(
            """
            INSERT INTO ficha_ingrediente (
                ficha_id, numero, ingrediente_id, nombre_local, valor_termico_id, valor_dual_id,
                parte_id, parte_otro, unidad_id, unidad_otro, cantidad,
                procesamiento_id, procesamiento_otro, es_indispensable, obtencion_id, disponibilidad_id
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING id
            """,
            (
                ficha_id,
                next_num,
                origen["ingrediente_id"],
                origen["nombre_local"],
                origen["valor_termico_id"],
                origen["valor_dual_id"],
                origen["parte_id"],
                origen["parte_otro"],
                origen["unidad_id"],
                origen["unidad_otro"],
                origen["cantidad"],
                origen["procesamiento_id"],
                origen["procesamiento_otro"],
                origen["es_indispensable"],
                origen["obtencion_id"],
                origen["disponibilidad_id"],
            ),
        ).fetchone()

        db.execute(
            """
            INSERT INTO ficha_ingrediente_mes (ficha_ingrediente_id, mes_id, mes_otro)
            SELECT %s, mes_id, mes_otro
            FROM ficha_ingrediente_mes
            WHERE ficha_ingrediente_id = %s
            """,
            (copia["id"], fi_id),
        )
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)


@router.delete("/{fi_id}")
def eliminar_ingrediente(
    ficha_id: UUID,
    fi_id: UUID,
    db: psycopg.Connection = Depends(get_db),
):
    with db.transaction():
        res = db.execute(
            "DELETE FROM ficha_ingrediente WHERE id = %s AND ficha_id = %s",
            (fi_id, ficha_id),
        )
        if res.rowcount == 0:
            raise field_error("general", "Ingrediente de la ficha no encontrado.", status_code=404)
        renumerar_tabla_ficha(db, "ficha_ingrediente", ficha_id)
        db.execute("UPDATE ficha SET actualizado_en = NOW() WHERE id = %s", (ficha_id,))

    return obtener_ficha_completa(db, ficha_id)
