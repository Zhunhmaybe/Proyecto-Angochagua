from uuid import UUID
import psycopg
from app.errors import AppValidationError, field_error


UNIDADES_SIN_CANTIDAD = {"Al gusto", "Pizca"}


def _clean_text(value: str | None) -> str | None:
    if value is None:
        return None
    stripped = value.strip()
    return stripped if stripped else None


def upsert_informante(conn: psycopg.Connection, data) -> UUID:
    codigo = data.codigo.strip().upper()
    row = None
    if data.id:
        row = conn.execute("SELECT id FROM informante WHERE id = %s", (data.id,)).fetchone()
    if row is None:
        row = conn.execute(
            "SELECT id FROM informante WHERE LOWER(codigo) = LOWER(%s)", (codigo,)
        ).fetchone()

    params = (
        codigo,
        _clean_text(data.nombre),
        data.rango_edad_id,
        data.sexo_id,
        data.rol_id,
        _clean_text(data.rol_otro),
    )
    if row:
        conn.execute(
            """
            UPDATE informante
            SET codigo = %s, nombre = %s, rango_edad_id = %s, sexo_id = %s, rol_id = %s, rol_otro = %s
            WHERE id = %s
            """,
            (*params, row["id"]),
        )
        return row["id"]

    created = conn.execute(
        """
        INSERT INTO informante (codigo, nombre, rango_edad_id, sexo_id, rol_id, rol_otro)
        VALUES (%s, %s, %s, %s, %s, %s)
        RETURNING id
        """,
        params,
    ).fetchone()
    return created["id"]


def upsert_plato(conn: psycopg.Connection, data) -> UUID:
    nombre = data.nombre_comun.strip()
    row = None
    if data.id:
        row = conn.execute("SELECT id FROM plato WHERE id = %s", (data.id,)).fetchone()
    if row is None:
        row = conn.execute(
            "SELECT id FROM plato WHERE LOWER(BTRIM(nombre_comun)) = LOWER(BTRIM(%s))", (nombre,)
        ).fetchone()

    params = (nombre, data.tipo_plato_id, _clean_text(data.tipo_plato_otro))
    if row:
        conn.execute(
            """
            UPDATE plato SET nombre_comun = %s, tipo_plato_id = %s, tipo_plato_otro = %s
            WHERE id = %s
            """,
            (*params, row["id"]),
        )
        return row["id"]

    created = conn.execute(
        """
        INSERT INTO plato (nombre_comun, tipo_plato_id, tipo_plato_otro)
        VALUES (%s, %s, %s)
        RETURNING id
        """,
        params,
    ).fetchone()
    return created["id"]


def upsert_ingrediente(conn: psycopg.Connection, data) -> UUID:
    nombre = data.nombre_comun.strip()
    row = None
    if data.ingrediente_id:
        row = conn.execute("SELECT id FROM ingrediente WHERE id = %s", (data.ingrediente_id,)).fetchone()
    if row is None:
        row = conn.execute(
            "SELECT id FROM ingrediente WHERE LOWER(BTRIM(nombre_comun)) = LOWER(BTRIM(%s))",
            (nombre,),
        ).fetchone()

    params = (
        nombre,
        _clean_text(data.nombre_cientifico),
        data.categoria_id,
        _clean_text(data.categoria_otro),
    )
    if row:
        conn.execute(
            """
            UPDATE ingrediente
            SET nombre_comun = %s, nombre_cientifico = %s, categoria_id = %s, categoria_otro = %s
            WHERE id = %s
            """,
            (*params, row["id"]),
        )
        return row["id"]

    created = conn.execute(
        """
        INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id, categoria_otro)
        VALUES (%s, %s, %s, %s)
        RETURNING id
        """,
        params,
    ).fetchone()
    return created["id"]


def validar_cantidad_por_unidad(conn: psycopg.Connection, unidad_id: int | None, cantidad) -> None:
    if unidad_id is None:
        return
    opt = conn.execute(
        "SELECT valor FROM catalogo_opcion WHERE id = %s AND catalogo_codigo = 'UNIDAD'",
        (unidad_id,),
    ).fetchone()
    if opt and opt["valor"] not in UNIDADES_SIN_CANTIDAD and cantidad is None:
        raise field_error(
            "cantidad",
            f"Debe ingresar una cantidad mayor que 0 para la unidad '{opt['valor']}'.",
        )


def renumerar_tabla_ficha(conn: psycopg.Connection, tabla: str, ficha_id: UUID) -> None:
    """Renumera secuencialmente 1..N sin chocar con UNIQUE(ficha_id, numero) ni CHECK(numero > 0)."""
    rows = conn.execute(
        f"SELECT id FROM {tabla} WHERE ficha_id = %s ORDER BY numero ASC, id ASC",
        (ficha_id,),
    ).fetchall()
    if not rows:
        return
    conn.execute(f"UPDATE {tabla} SET numero = numero + 10000 WHERE ficha_id = %s", (ficha_id,))
    for idx, row in enumerate(rows, start=1):
        conn.execute(f"UPDATE {tabla} SET numero = %s WHERE id = %s", (idx, row["id"]))


def obtener_ficha_completa(conn: psycopg.Connection, ficha_id: UUID) -> dict | None:
    ficha = conn.execute("SELECT * FROM ficha WHERE id = %s", (ficha_id,)).fetchone()
    if not ficha:
        return None

    informante = None
    if ficha["informante_id"]:
        informante = conn.execute(
            "SELECT * FROM informante WHERE id = %s", (ficha["informante_id"],)
        ).fetchone()

    plato = None
    if ficha["plato_id"]:
        plato = conn.execute("SELECT * FROM plato WHERE id = %s", (ficha["plato_id"],)).fetchone()

    significados = conn.execute(
        """
        SELECT fs.orden, fs.significado_id, co.valor
        FROM ficha_significado fs
        JOIN catalogo_opcion co ON co.id = fs.significado_id
        WHERE fs.ficha_id = %s
        ORDER BY fs.orden
        """,
        (ficha_id,),
    ).fetchall()

    ingredientes = conn.execute(
        """
        SELECT fi.*,
               i.nombre_comun, i.nombre_cientifico, i.categoria_id, i.categoria_otro,
               cat.valor AS categoria_valor, cat.grupo AS categoria_grupo,
               parte.valor AS parte_valor,
               uni.valor AS unidad_valor,
               disp.valor AS disponibilidad_valor
        FROM ficha_ingrediente fi
        JOIN ingrediente i ON i.id = fi.ingrediente_id
        LEFT JOIN catalogo_opcion cat ON cat.id = i.categoria_id
        LEFT JOIN catalogo_opcion parte ON parte.id = fi.parte_id
        LEFT JOIN catalogo_opcion uni ON uni.id = fi.unidad_id
        LEFT JOIN catalogo_opcion disp ON disp.id = fi.disponibilidad_id
        WHERE fi.ficha_id = %s
        ORDER BY fi.numero
        """,
        (ficha_id,),
    ).fetchall()

    if ingredientes:
        fi_ids = [item["id"] for item in ingredientes]
        meses_rows = conn.execute(
            """
            SELECT fim.ficha_ingrediente_id, fim.mes_id, fim.mes_otro, co.valor
            FROM ficha_ingrediente_mes fim
            JOIN catalogo_opcion co ON co.id = fim.mes_id
            WHERE fim.ficha_ingrediente_id = ANY(%s)
            ORDER BY co.orden
            """,
            (fi_ids,),
        ).fetchall()
        meses_map: dict[UUID, list[dict]] = {}
        for m in meses_rows:
            meses_map.setdefault(m["ficha_ingrediente_id"], []).append(
                {"mes_id": m["mes_id"], "mes_otro": m["mes_otro"], "valor": m["valor"]}
            )
        for item in ingredientes:
            item["meses"] = meses_map.get(item["id"], [])

    pasos = conn.execute(
        """
        SELECT pp.*,
               tec.valor AS tecnica_valor,
               tecl.valor AS tecnica_local_valor,
               ut.valor AS utensilio_valor,
               eq.valor AS equipo_valor,
               resp.valor AS responsable_valor
        FROM paso_preparacion pp
        LEFT JOIN catalogo_opcion tec ON tec.id = pp.tecnica_id
        LEFT JOIN catalogo_opcion tecl ON tecl.id = pp.tecnica_local_id
        LEFT JOIN catalogo_opcion ut ON ut.id = pp.utensilio_id
        LEFT JOIN catalogo_opcion eq ON eq.id = pp.equipo_id
        LEFT JOIN catalogo_opcion resp ON resp.id = pp.responsable_id
        WHERE pp.ficha_id = %s
        ORDER BY pp.numero
        """,
        (ficha_id,),
    ).fetchall()

    if pasos:
        paso_ids = [p["id"] for p in pasos]
        pi_rows = conn.execute(
            """
            SELECT pi.paso_id, pi.ficha_ingrediente_id, fi.numero, i.nombre_comun
            FROM paso_ingrediente pi
            JOIN ficha_ingrediente fi ON fi.id = pi.ficha_ingrediente_id
            JOIN ingrediente i ON i.id = fi.ingrediente_id
            WHERE pi.paso_id = ANY(%s)
            ORDER BY fi.numero
            """,
            (paso_ids,),
        ).fetchall()
        pi_map: dict[UUID, list[dict]] = {}
        for row in pi_rows:
            pi_map.setdefault(row["paso_id"], []).append(
                {
                    "ficha_ingrediente_id": row["ficha_ingrediente_id"],
                    "numero": row["numero"],
                    "nombre_comun": row["nombre_comun"],
                }
            )
        ev_rows = conn.execute(
            """
            SELECT id, paso_id, nombre_archivo, mime_type, tamano_bytes, sha256,
                   estado_sync, url_remota, miniatura_data_url, creado_en
            FROM paso_evidencia
            WHERE paso_id = ANY(%s)
            ORDER BY creado_en ASC
            """,
            (paso_ids,),
        ).fetchall()
        ev_map: dict[UUID, list[dict]] = {}
        for ev in ev_rows:
            ev_map.setdefault(ev["paso_id"], []).append(ev)

        for p in pasos:
            linked = pi_map.get(p["id"], [])
            p["ingredientes"] = linked
            p["ingredientes_ids"] = [x["ficha_ingrediente_id"] for x in linked]
            p["evidencias"] = ev_map.get(p["id"], [])

    resumen = conn.execute(
        "SELECT * FROM v_ficha_resumen WHERE ficha_id = %s", (ficha_id,)
    ).fetchone()

    return {
        **ficha,
        "informante": informante,
        "plato": plato,
        "significados": significados,
        "ingredientes": ingredientes,
        "pasos": pasos,
        "resumen": resumen,
    }


def validar_ficha_para_completar(conn: psycopg.Connection, ficha_id: UUID) -> None:
    ficha = conn.execute("SELECT * FROM ficha WHERE id = %s", (ficha_id,)).fetchone()
    if not ficha:
        raise field_error("general", "Ficha no encontrada.", status_code=404)

    errors: list[dict[str, str]] = []
    required_fields = [
        ("fecha_registro", "La fecha de registro es obligatoria."),
        ("comunidad_id", "La comunidad es obligatoria."),
        ("informante_id", "Debe registrar los datos del informante."),
        ("plato_id", "Debe registrar los datos del plato."),
        ("ocasion_id", "La ocasión principal es obligatoria."),
        ("frecuencia_id", "La frecuencia de preparación es obligatoria."),
    ]
    for field, msg in required_fields:
        if ficha.get(field) is None:
            errors.append({"field": field, "message": msg})

    if ficha.get("frecuencia_id"):
        freq = conn.execute(
            "SELECT valor FROM catalogo_opcion WHERE id = %s", (ficha["frecuencia_id"],)
        ).fetchone()
        if freq and freq["valor"] == "Ya casi no se prepara" and not _clean_text(ficha.get("motivo_abandono")):
            errors.append(
                {
                    "field": "motivo_abandono",
                    "message": "Explique por qué ya casi no se prepara el plato.",
                }
            )

    sig_principal = conn.execute(
        "SELECT 1 FROM ficha_significado WHERE ficha_id = %s AND orden = 1", (ficha_id,)
    ).fetchone()
    if not sig_principal:
        errors.append({"field": "significados", "message": "Debe elegir el significado principal (orden 1)."})

    ing_count = conn.execute(
        "SELECT COUNT(*) AS total FROM ficha_ingrediente WHERE ficha_id = %s", (ficha_id,)
    ).fetchone()["total"]
    if ing_count < 1:
        errors.append({"field": "ingredientes", "message": "Falta al menos un ingrediente en la ficha."})

    paso_count = conn.execute(
        "SELECT COUNT(*) AS total FROM paso_preparacion WHERE ficha_id = %s", (ficha_id,)
    ).fetchone()["total"]
    if paso_count < 1:
        errors.append({"field": "pasos", "message": "Falta al menos un paso de preparación."})

    if errors:
        raise AppValidationError(errors, status_code=422)
