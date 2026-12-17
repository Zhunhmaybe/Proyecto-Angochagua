def _opt_id(catalogos: dict, codigo: str, valor: str | None = None, es_otro: bool | None = None) -> int:
    for item in catalogos[codigo]:
        if valor is not None and item["valor"] == valor:
            return item["id"]
        if es_otro is not None and item["es_otro"] is es_otro:
            return item["id"]
    raise KeyError(f"No encontrado: {codigo} ({valor=}, {es_otro=})")


def test_regla_otro_requiere_detalle_y_prohibe_en_opcion_normal(client):
    cats = client.get("/api/catalogos").json()
    catalogos = cats["catalogos"]
    comunidad_id = cats["comunidades"][0]["id"]

    ficha = client.post("/api/fichas", json={"codigo": "TST-001"}).json()
    rol_otro = _opt_id(catalogos, "ROL", es_otro=True)
    rol_normal = _opt_id(catalogos, "ROL", valor="Mama cocinera")

    # 1. Elegir "Otro" sin detalle -> 422 con campo rol_otro
    res_err = client.put(
        f"/api/fichas/{ficha['id']}",
        json={
            "comunidad_id": comunidad_id,
            "informante": {"codigo": "INF-T1", "nombre": "Ana Ficticia", "rol_id": rol_otro, "rol_otro": ""},
        },
    )
    assert res_err.status_code == 422
    assert any(e["field"] == "rol_otro" for e in res_err.json()["detail"])

    # 2. Escribir texto en rol_otro con opción normal -> 422
    res_err2 = client.put(
        f"/api/fichas/{ficha['id']}",
        json={
            "comunidad_id": comunidad_id,
            "informante": {"codigo": "INF-T1", "rol_id": rol_normal, "rol_otro": "Partera"},
        },
    )
    assert res_err2.status_code == 422

    # 3. Elegir "Otro" con detalle -> 200 y persiste
    res_ok = client.put(
        f"/api/fichas/{ficha['id']}",
        json={
            "comunidad_id": comunidad_id,
            "informante": {"codigo": "INF-T1", "rol_id": rol_otro, "rol_otro": "Partera"},
        },
    )
    assert res_ok.status_code == 200
    assert res_ok.json()["informante"]["rol_otro"] == "Partera"


def test_regla_categoria_parte_vegetal_animal_y_general(client):
    cats = client.get("/api/catalogos").json()["catalogos"]
    ficha = client.post("/api/fichas", json={"codigo": "TST-002"}).json()

    cat_cuy = _opt_id(cats, "CATEGORIA_INGREDIENTE", valor="Cuy")
    cat_grasa = _opt_id(cats, "CATEGORIA_INGREDIENTE", valor="Grasa")
    parte_raiz = _opt_id(cats, "PARTE_UTILIZADA", valor="Raíz")
    parte_carne = _opt_id(cats, "PARTE_UTILIZADA", valor="Carne")
    parte_manteca = _opt_id(cats, "PARTE_UTILIZADA", valor="Grasa animal (manteca, chicharrón)")

    # El endpoint de partes filtradas para "Cuy" no debe incluir "Raíz"
    partes_cuy = client.get(f"/api/catalogos/partes?categoria_id={cat_cuy}").json()
    assert partes_cuy["grupo_categoria"] == "ANIMAL"
    assert all(p["valor"] != "Raíz" for p in partes_cuy["opciones"])

    # Combinación inválida: Cuy + Raíz -> 422
    res_bad = client.post(
        f"/api/fichas/{ficha['id']}/ingredientes",
        json={"nombre_comun": "Cuy prueba", "categoria_id": cat_cuy, "parte_id": parte_raiz},
    )
    assert res_bad.status_code == 422
    assert res_bad.json()["detail"][0]["field"] == "parte_id"

    # Combinación válida: Cuy + Carne -> 201
    res_ok_animal = client.post(
        f"/api/fichas/{ficha['id']}/ingredientes",
        json={"nombre_comun": "Cuy prueba", "categoria_id": cat_cuy, "parte_id": parte_carne},
    )
    assert res_ok_animal.status_code == 201

    # Categoría GENERAL (Grasa) acepta parte ANIMAL (manteca) -> 201
    res_ok_grasa = client.post(
        f"/api/fichas/{ficha['id']}/ingredientes",
        json={"nombre_comun": "Manteca prueba", "categoria_id": cat_grasa, "parte_id": parte_manteca},
    )
    assert res_ok_grasa.status_code == 201


def test_borrador_completa_y_rollback_transaccional(client):
    cats_data = client.get("/api/catalogos").json()
    cats = cats_data["catalogos"]
    comunidad_id = cats_data["comunidades"][0]["id"]

    ficha = client.post("/api/fichas", json={"codigo": "TST-003"}).json()
    assert ficha["estado"] == "BORRADOR"
    assert ficha["fecha_registro"] is not None

    # Intentar completar recién creada -> 422 indicando faltantes
    res_inc = client.post(f"/api/fichas/{ficha['id']}/completar")
    assert res_inc.status_code == 422
    campos = {e["field"] for e in res_inc.json()["detail"]}
    assert {"comunidad_id", "informante_id", "plato_id", "ingredientes", "pasos"} <= campos

    # Guardar ingrediente y provocar error transaccional al crear paso con UUID de ingrediente ajeno
    cat_tub = _opt_id(cats, "CATEGORIA_INGREDIENTE", valor="Tubérculo / raíz")
    ficha_otra = client.post("/api/fichas", json={"codigo": "TST-004"}).json()
    ing_otra = client.post(
        f"/api/fichas/{ficha_otra['id']}/ingredientes",
        json={"nombre_comun": "Oca", "categoria_id": cat_tub},
    ).json()["ingredientes"][0]["id"]

    res_paso_bad = client.post(
        f"/api/fichas/{ficha['id']}/pasos",
        json={"descripcion": "Paso que debe hacer rollback", "ingredientes_ids": [ing_otra]},
    )
    assert res_paso_bad.status_code == 422
    # Verificar rollback: no quedó guardado el paso huérfano en TST-003
    ficha_despues = client.get(f"/api/fichas/{ficha['id']}").json()
    assert len(ficha_despues["pasos"]) == 0

    # Completar con todos los obligatorios
    res_ing = client.post(
        f"/api/fichas/{ficha['id']}/ingredientes",
        json={"nombre_comun": "Papa", "categoria_id": cat_tub, "es_indispensable": True},
    ).json()
    fi_id = res_ing["ingredientes"][0]["id"]
    client.post(
        f"/api/fichas/{ficha['id']}/pasos",
        json={"descripcion": "Cocinar papas", "tiempo_minutos": 30, "ingredientes_ids": [fi_id]},
    )
    client.put(
        f"/api/fichas/{ficha['id']}",
        json={
            "fecha_registro": "2026-12-01",
            "comunidad_id": comunidad_id,
            "informante": {"codigo": "INF-T3", "nombre": "Luis Ficticio"},
            "plato": {"nombre_comun": "Locro prueba"},
            "ocasion_id": _opt_id(cats, "OCASION", valor="Cotidiano"),
            "frecuencia_id": _opt_id(cats, "FRECUENCIA", valor="Semanal"),
            "significados": [{"orden": 1, "significado_id": _opt_id(cats, "SIGNIFICADO", valor="Identidad")}],
        },
    )
    res_comp = client.post(f"/api/fichas/{ficha['id']}/completar")
    assert res_comp.status_code == 200
    assert res_comp.json()["estado"] == "COMPLETA"


def test_unidad_no_medible_duplicado_y_resumen(client):
    cats = client.get("/api/catalogos").json()["catalogos"]
    ficha = client.post("/api/fichas", json={"codigo": "TST-005"}).json()

    cat_min = _opt_id(cats, "CATEGORIA_INGREDIENTE", valor="Mineral (sal, cal, ceniza)")
    u_lb = _opt_id(cats, "UNIDAD", valor="Libras (lb)")
    u_gusto = _opt_id(cats, "UNIDAD", valor="Al gusto")
    disp_esc = _opt_id(cats, "DISPONIBILIDAD", valor="Escasa")
    mes_todo = _opt_id(cats, "MES_DISPONIBLE", valor="Todo el año")

    # Unidad medible sin cantidad -> 422
    res_no_cant = client.post(
        f"/api/fichas/{ficha['id']}/ingredientes",
        json={"nombre_comun": "Sal", "categoria_id": cat_min, "unidad_id": u_lb},
    )
    assert res_no_cant.status_code == 422

    # Unidad "Al gusto" permite cantidad None -> 201
    res_gusto = client.post(
        f"/api/fichas/{ficha['id']}/ingredientes",
        json={
            "nombre_comun": "Sal",
            "categoria_id": cat_min,
            "unidad_id": u_gusto,
            "es_indispensable": True,
            "disponibilidad_id": disp_esc,
            "meses": [{"mes_id": mes_todo}],
        },
    )
    assert res_gusto.status_code == 201
    fi_id = res_gusto.json()["ingredientes"][0]["id"]

    # Duplicar ingrediente copia meses y suma número
    res_dup = client.post(f"/api/fichas/{ficha['id']}/ingredientes/{fi_id}/duplicar")
    assert res_dup.status_code == 201
    assert len(res_dup.json()["ingredientes"]) == 2
    assert len(res_dup.json()["ingredientes"][1]["meses"]) == 1

    # Paso de 90 min -> resumen calcula 1.50 h y 2 ingredientes indispensables
    client.post(f"/api/fichas/{ficha['id']}/pasos", json={"descripcion": "Hervir", "tiempo_minutos": 90})
    resumen = client.get(f"/api/fichas/{ficha['id']}/resumen").json()
    assert resumen["total_ingredientes"] == 2
    assert resumen["ingredientes_indispensables"] == 2
    assert resumen["disp_escasa"] == 2
    assert resumen["total_pasos"] == 1
    assert float(resumen["tiempo_calculado_horas"]) == 1.5


def test_fecha_hora_automatica_y_evidencia_ligera(client):
    import base64
    from pathlib import Path

    ficha = client.post("/api/fichas", json={"codigo": "TST-006"}).json()
    assert ficha["fecha_registro"] is not None
    assert ficha["hora_registro"] is not None

    # Editar fecha y hora manualmente
    res_edit = client.put(
        f"/api/fichas/{ficha['id']}",
        json={"fecha_registro": "2026-12-10", "hora_registro": "08:45:00"},
    )
    assert res_edit.status_code == 200
    assert res_edit.json()["hora_registro"] == "08:45:00"

    # Crear paso y subir evidencia ligera (resguardada en modo LOCAL_PENDIENTE)
    ficha_paso = client.post(
        f"/api/fichas/{ficha['id']}/pasos",
        json={"descripcion": "Paso con foto"},
    ).json()
    paso_id = ficha_paso["pasos"][0]["id"]

    # Rechazar > 2MB
    huge_b64 = base64.b64encode(b"x" * (2 * 1024 * 1024 + 50)).decode("ascii")
    res_big = client.post(
        f"/api/fichas/{ficha['id']}/pasos/{paso_id}/evidencias",
        json={
            "nombre_archivo": "muy_pesada.jpg",
            "mime_type": "image/jpeg",
            "contenido_base64": huge_b64,
        },
    )
    assert res_big.status_code == 422

    # Subida válida pequeña -> metadata en PostgreSQL + archivo en storage_local
    small_b64 = base64.b64encode(b"webp-simulado-comprimido").decode("ascii")
    res_ev = client.post(
        f"/api/fichas/{ficha['id']}/pasos/{paso_id}/evidencias",
        json={
            "nombre_archivo": "fogon.webp",
            "mime_type": "image/webp",
            "contenido_base64": small_b64,
            "miniatura_data_url": "data:image/webp;base64," + small_b64,
        },
    )
    assert res_ev.status_code == 201
    evidencias = res_ev.json()["pasos"][0]["evidencias"]
    assert len(evidencias) == 1
    assert evidencias[0]["estado_sync"] == "LOCAL_PENDIENTE"
    assert evidencias[0]["tamano_bytes"] == len(b"webp-simulado-comprimido")

    # Limpiar archivo local generado por test
    ev_id = evidencias[0]["id"]
    res_del = client.delete(f"/api/fichas/{ficha['id']}/pasos/{paso_id}/evidencias/{ev_id}")
    assert res_del.status_code == 200
    assert len(res_del.json()["pasos"][0]["evidencias"]) == 0
