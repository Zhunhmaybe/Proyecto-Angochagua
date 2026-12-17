from fastapi import APIRouter, Depends, Query
import psycopg
from app.db import get_db
from app.schemas import CatalogosResponse

router = APIRouter(tags=["Catálogos y Maestros"])


@router.get("/api/catalogos", response_model=CatalogosResponse)
def listar_catalogos(db: psycopg.Connection = Depends(get_db)):
    opciones = db.execute(
        """
        SELECT id, catalogo_codigo, valor, orden, es_otro, grupo
        FROM catalogo_opcion
        WHERE activo = TRUE
        ORDER BY catalogo_codigo, orden
        """
    ).fetchall()

    agrupado: dict[str, list[dict]] = {}
    for opt in opciones:
        agrupado.setdefault(opt["catalogo_codigo"], []).append(opt)

    comunidades = db.execute(
        "SELECT id, nombre, piso_ecologico_id FROM comunidad ORDER BY nombre"
    ).fetchall()
    return {"catalogos": agrupado, "comunidades": comunidades}


@router.get("/api/catalogos/partes")
def listar_partes_por_categoria(
    categoria_id: int = Query(..., description="ID de la categoría del ingrediente"),
    db: psycopg.Connection = Depends(get_db),
):
    cat = db.execute(
        "SELECT grupo FROM catalogo_opcion WHERE id = %s AND catalogo_codigo = 'CATEGORIA_INGREDIENTE'",
        (categoria_id,),
    ).fetchone()
    grupo = cat["grupo"] if cat else None

    if not grupo or grupo == "GENERAL":
        rows = db.execute(
            """
            SELECT id, catalogo_codigo, valor, orden, es_otro, grupo
            FROM catalogo_opcion
            WHERE catalogo_codigo = 'PARTE_UTILIZADA' AND activo = TRUE
            ORDER BY orden
            """
        ).fetchall()
    else:
        rows = db.execute(
            """
            SELECT id, catalogo_codigo, valor, orden, es_otro, grupo
            FROM catalogo_opcion
            WHERE catalogo_codigo = 'PARTE_UTILIZADA'
              AND activo = TRUE
              AND (grupo = %s OR grupo = 'GENERAL')
            ORDER BY orden
            """,
            (grupo,),
        ).fetchall()
    return {"grupo_categoria": grupo, "opciones": rows}


@router.get("/api/maestros/informantes")
def buscar_informantes(q: str = "", db: psycopg.Connection = Depends(get_db)):
    like = f"%{q.strip()}%"
    return db.execute(
        """
        SELECT id, codigo, nombre, rango_edad_id, sexo_id, rol_id, rol_otro
        FROM informante
        WHERE codigo ILIKE %s OR COALESCE(nombre, '') ILIKE %s
        ORDER BY codigo
        LIMIT 30
        """,
        (like, like),
    ).fetchall()


@router.get("/api/maestros/platos")
def buscar_platos(q: str = "", db: psycopg.Connection = Depends(get_db)):
    like = f"%{q.strip()}%"
    return db.execute(
        """
        SELECT id, nombre_comun, tipo_plato_id, tipo_plato_otro
        FROM plato
        WHERE nombre_comun ILIKE %s
        ORDER BY nombre_comun
        LIMIT 30
        """,
        (like,),
    ).fetchall()


@router.get("/api/maestros/ingredientes")
def buscar_ingredientes(q: str = "", db: psycopg.Connection = Depends(get_db)):
    like = f"%{q.strip()}%"
    return db.execute(
        """
        SELECT i.id, i.nombre_comun, i.nombre_cientifico, i.categoria_id, i.categoria_otro,
               co.valor AS categoria_valor, co.grupo AS categoria_grupo
        FROM ingrediente i
        LEFT JOIN catalogo_opcion co ON co.id = i.categoria_id
        WHERE i.nombre_comun ILIKE %s OR COALESCE(i.nombre_cientifico, '') ILIKE %s
        ORDER BY i.nombre_comun
        LIMIT 40
        """,
        (like, like),
    ).fetchall()
