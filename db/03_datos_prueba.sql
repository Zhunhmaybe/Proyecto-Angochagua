-- ============================================================================
-- Proyecto: EMPOWER2LIV@UTN - Subproyecto 6 (Saberes Ancestrales)
-- Archivo : db/03_datos_prueba.sql
-- Propósito: Ficha de prueba completa con datos FICTICIOS (10 ingredientes y
--            6 pasos) para validar v_ficha_resumen y preparar la demostración.
-- ============================================================================

SET client_encoding = 'UTF8';

BEGIN;

DO $$
DECLARE
    v_com_id       INT;
    v_inf_id       UUID;
    v_plato_id     UUID;
    v_ficha_id     UUID;
    v_ing_ids      UUID[] := ARRAY[]::UUID[];
    v_fi_ids       UUID[] := ARRAY[]::UUID[];
    v_paso_id      UUID;
    v_tmp_uuid     UUID;

    -- Helper inline via variables de catálogos frecuentes
    v_cat_cereal   INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Cereal / grano');
    v_cat_legum    INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Leguminosa');
    v_cat_tub      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Tubérculo / raíz');
    v_cat_hort     INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Hortaliza');
    v_cat_hierba   INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Hierba aromática / medicinal');
    v_cat_cuy      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Cuy');
    v_cat_ovino    INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Ovino (borrego)');
    v_cat_grasa    INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Grasa');
    v_cat_mineral  INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Mineral (sal, cal, ceniza)');
    v_cat_agua     INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='CATEGORIA_INGREDIENTE' AND valor='Agua / líquido');

    v_p_semilla    INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='PARTE_UTILIZADA' AND valor='Semilla o grano');
    v_p_tub        INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='PARTE_UTILIZADA' AND valor='Tubérculo');
    v_p_tallo      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='PARTE_UTILIZADA' AND valor='Tallo');
    v_p_hoja       INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='PARTE_UTILIZADA' AND valor='Hoja');
    v_p_carne      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='PARTE_UTILIZADA' AND valor='Carne');
    v_p_costilla   INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='PARTE_UTILIZADA' AND valor='Costillas');
    v_p_manteca    INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='PARTE_UTILIZADA' AND valor='Grasa animal (manteca, chicharrón)');
    v_p_na         INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='PARTE_UTILIZADA' AND valor='No aplica (ingrediente animal o mineral)');

    v_u_lb         INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UNIDAD' AND valor='Libras (lb)');
    v_u_g          INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UNIDAD' AND valor='Gramos (g)');
    v_u_atado      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UNIDAD' AND valor='Atado / manojo');
    v_u_pieza      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UNIDAD' AND valor='Unidad / pieza');
    v_u_cuch       INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UNIDAD' AND valor='Cucharada');
    v_u_litro      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UNIDAD' AND valor='Litros (l)');
    v_u_gusto      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UNIDAD' AND valor='Al gusto');

    v_disp_ab      INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='DISPONIBILIDAD' AND valor='Abundante');
    v_disp_suf     INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='DISPONIBILIDAD' AND valor='Suficiente');
    v_disp_esc     INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='DISPONIBILIDAD' AND valor='Escasa');

    v_mes_todo     INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='MES_DISPONIBLE' AND valor='Todo el año');
    v_mes_cosecha  INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='MES_DISPONIBLE' AND valor='Tiempo de cosecha – Inti Raymi (mayo a julio)');
    v_mes_junio    INT := (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='MES_DISPONIBLE' AND valor='Junio – Inti Raymi');
BEGIN
    IF EXISTS (SELECT 1 FROM ficha WHERE codigo = 'ANG-001') THEN
        RETURN;
    END IF;

    SELECT id INTO v_com_id FROM comunidad WHERE nombre = 'Angochagua';

    INSERT INTO informante (codigo, nombre, rango_edad_id, sexo_id, rol_id)
    VALUES (
        'INF-FIC-01',
        'Rosa Elena Pillajo (Ficticio)',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='RANGO_EDAD' AND valor='41 – 60 años'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='SEXO' AND valor='Mujer'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='ROL' AND valor='Mama cocinera')
    )
    ON CONFLICT (codigo) DO UPDATE SET nombre = EXCLUDED.nombre
    RETURNING id INTO v_inf_id;

    INSERT INTO plato (nombre_comun, tipo_plato_id)
    VALUES (
        'Locro de granos tiernos con carne de fiesta',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TIPO_PLATO' AND valor='Sopa / locro')
    )
    ON CONFLICT (nombre_comun) DO UPDATE SET tipo_plato_id = EXCLUDED.tipo_plato_id
    RETURNING id INTO v_plato_id;

    INSERT INTO ficha (
        codigo, estado, fecha_registro, comunidad_id, latitud, longitud, altitud_msnm,
        informante_id, idioma_id, anios_preparando, aprendio_de_id, relato_aprendizaje,
        plato_id, nombre_local_plato, ocasion_id, frecuencia_id, tiempo_declarado_horas,
        quien_prepara_id, naturaleza_id, como_come_id, como_sirve_id, orden_servicio_id, comida_dia_id
    )
    VALUES (
        'ANG-001', 'COMPLETA', CURRENT_DATE - 2, v_com_id, 0.246700, -78.084700, 2920.0,
        v_inf_id,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='IDIOMA' AND valor='Kichwa y español'),
        28,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='APRENDIO_DE' AND valor='Abuelos o bisabuelos'),
        'Relato ficticio de prueba: aprendió preparando junto al fogón durante las cosechas comunitarias.',
        v_plato_id, 'Murukunapi api',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='OCASION' AND valor='Inti Raymi'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='FRECUENCIA' AND valor='Solo en fiestas / ocasiones'),
        2.50,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='QUIEN_PREPARA' AND valor='La / el informante'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='VALOR_TERMICO' AND valor='Caliente'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='COMO_COME' AND valor='Con cuchara de palo'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='COMO_SIRVE' AND valor='En fuente, batea u olla al centro para compartir'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='ORDEN_SERVICIO' AND valor='Primero a los mayores'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='COMIDA_DIA' AND valor='Almuerzo')
    )
    RETURNING id INTO v_ficha_id;

    INSERT INTO ficha_significado (ficha_id, orden, significado_id) VALUES
    (v_ficha_id, 1, (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='SIGNIFICADO' AND valor='Identidad')),
    (v_ficha_id, 2, (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='SIGNIFICADO' AND valor='Reciprocidad y unión'));

    -- 10 ingredientes ficticios de prueba (vegetales, animales y generales)
    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Maíz blanco', 'Zea mays', v_cat_cereal)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Fréjol canario', 'Phaseolus vulgaris', v_cat_legum)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Papa chola', 'Solanum tuberosum', v_cat_tub)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Cebolla blanca', 'Allium fistulosum', v_cat_hort)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Cilantro', 'Coriandrum sativum', v_cat_hierba)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Cuy criollo', 'Cavia porcellus', v_cat_cuy)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Costilla de borrego', 'Ovis aries', v_cat_ovino)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Manteca de chancho', NULL, v_cat_grasa)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Sal en grano', NULL, v_cat_mineral)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ingrediente (nombre_comun, nombre_cientifico, categoria_id) VALUES ('Agua de vertiente', NULL, v_cat_agua)
    ON CONFLICT (nombre_comun) DO UPDATE SET categoria_id = EXCLUDED.categoria_id RETURNING id INTO v_tmp_uuid;
    v_ing_ids := array_append(v_ing_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 1, v_ing_ids[1], 'Yurak sara', v_p_semilla, v_u_lb, 2.0, TRUE, v_disp_ab) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 2, v_ing_ids[2], 'Purutu', v_p_semilla, v_u_lb, 1.5, TRUE, v_disp_suf) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 3, v_ing_ids[3], 'Papa', v_p_tub, v_u_lb, 3.0, TRUE, v_disp_ab) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 4, v_ing_ids[4], 'Sibulla', v_p_tallo, v_u_atado, 1.0, FALSE, v_disp_ab) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 5, v_ing_ids[5], 'Kulantru', v_p_hoja, v_u_atado, 0.5, FALSE, v_disp_suf) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 6, v_ing_ids[6], 'Kuy', v_p_carne, v_u_pieza, 2.0, TRUE, v_disp_esc) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 7, v_ing_ids[7], 'Llamka aycha', v_p_costilla, v_u_lb, 2.0, FALSE, v_disp_suf) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 8, v_ing_ids[8], 'Wira', v_p_manteca, v_u_cuch, 2.0, FALSE, v_disp_suf) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 9, v_ing_ids[9], 'Kachi', v_p_na, v_u_gusto, NULL, TRUE, v_disp_ab) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente (ficha_id, numero, ingrediente_id, nombre_local, parte_id, unidad_id, cantidad, es_indispensable, disponibilidad_id)
    VALUES (v_ficha_id, 10, v_ing_ids[10], 'Yaku', v_p_na, v_u_litro, 4.0, TRUE, v_disp_ab) RETURNING id INTO v_tmp_uuid;
    v_fi_ids := array_append(v_fi_ids, v_tmp_uuid);

    INSERT INTO ficha_ingrediente_mes (ficha_ingrediente_id, mes_id) VALUES
    (v_fi_ids[1], v_mes_cosecha),
    (v_fi_ids[1], v_mes_junio),
    (v_fi_ids[3], v_mes_todo),
    (v_fi_ids[6], v_mes_todo),
    (v_fi_ids[10], v_mes_todo);

    -- 6 pasos de preparación enlazados con sus ingredientes
    INSERT INTO paso_preparacion (ficha_id, numero, descripcion, tecnica_id, utensilio_id, equipo_id, tiempo_minutos, responsable_id)
    VALUES (
        v_ficha_id, 1, 'Remojar el maíz blanco y el fréjol canario en agua limpia desde la víspera.',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TECNICA' AND valor='Remojar'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UTENSILIO' AND valor='Olla de barro'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='EQUIPO' AND valor='Ninguno'),
        20,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='RESPONSABLE_PASO' AND valor='Mujer adulta')
    ) RETURNING id INTO v_paso_id;
    INSERT INTO paso_ingrediente (paso_id, ficha_ingrediente_id) VALUES (v_paso_id, v_fi_ids[1]), (v_paso_id, v_fi_ids[2]), (v_paso_id, v_fi_ids[10]);

    INSERT INTO paso_preparacion (ficha_id, numero, descripcion, tecnica_id, utensilio_id, equipo_id, tiempo_minutos, responsable_id)
    VALUES (
        v_ficha_id, 2, 'Picar la cebolla blanca y el cilantro con cuchillo sobre tabla.',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TECNICA' AND valor='Picar / cortar'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UTENSILIO' AND valor='Tabla de picar'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='EQUIPO' AND valor='Ninguno'),
        15,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='RESPONSABLE_PASO' AND valor='Mujer adulta')
    ) RETURNING id INTO v_paso_id;
    INSERT INTO paso_ingrediente (paso_id, ficha_ingrediente_id) VALUES (v_paso_id, v_fi_ids[4]), (v_paso_id, v_fi_ids[5]);

    INSERT INTO paso_preparacion (ficha_id, numero, descripcion, tecnica_id, tecnica_local_id, utensilio_id, equipo_id, tiempo_minutos, responsable_id)
    VALUES (
        v_ficha_id, 3, 'Preparar el refrito con manteca de chancho y cebolla en olla de barro sobre fogón de leña.',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TECNICA' AND valor='Sofreír / refrito'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TECNICA_LOCAL' AND valor='Cocción lenta a leña en olla de barro'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UTENSILIO' AND valor='Cuchara de palo'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='EQUIPO' AND valor='Fogón de leña'),
        10,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='RESPONSABLE_PASO' AND valor='Mujer adulta')
    ) RETURNING id INTO v_paso_id;
    INSERT INTO paso_ingrediente (paso_id, ficha_ingrediente_id) VALUES (v_paso_id, v_fi_ids[4]), (v_paso_id, v_fi_ids[8]);

    INSERT INTO paso_preparacion (ficha_id, numero, descripcion, tecnica_id, utensilio_id, equipo_id, tiempo_minutos, responsable_id)
    VALUES (
        v_ficha_id, 4, 'Cocer los granos remojados junto con la costilla de borrego hasta ablandar.',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TECNICA' AND valor='Hervir / cocer en agua'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UTENSILIO' AND valor='Olla de barro'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='EQUIPO' AND valor='Fogón de leña'),
        45,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='RESPONSABLE_PASO' AND valor='Mujer adulta')
    ) RETURNING id INTO v_paso_id;
    INSERT INTO paso_ingrediente (paso_id, ficha_ingrediente_id) VALUES (v_paso_id, v_fi_ids[1]), (v_paso_id, v_fi_ids[2]), (v_paso_id, v_fi_ids[7]), (v_paso_id, v_fi_ids[10]);

    INSERT INTO paso_preparacion (ficha_id, numero, descripcion, tecnica_id, utensilio_id, equipo_id, tiempo_minutos, responsable_id)
    VALUES (
        v_ficha_id, 5, 'Incorporar la papa chola pelada y ajustar la sal en grano hasta espesar.',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TECNICA' AND valor='Guisar / estofar'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='UTENSILIO' AND valor='Cuchara de palo'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='EQUIPO' AND valor='Fogón de leña'),
        25,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='RESPONSABLE_PASO' AND valor='Mujer adulta')
    ) RETURNING id INTO v_paso_id;
    INSERT INTO paso_ingrediente (paso_id, ficha_ingrediente_id) VALUES (v_paso_id, v_fi_ids[3]), (v_paso_id, v_fi_ids[9]);

    INSERT INTO paso_preparacion (ficha_id, numero, descripcion, tecnica_id, tecnica_local_id, equipo_id, tiempo_minutos, responsable_id, gesto_ritual)
    VALUES (
        v_ficha_id, 6, 'Asar el cuy a la brasa como acompañamiento principal y servir espolvoreando cilantro.',
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TECNICA' AND valor='Asar a la brasa'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='TECNICA_LOCAL' AND valor='Asado de cuy al carbón con vara'),
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='EQUIPO' AND valor='Fogón de leña'),
        35,
        (SELECT id FROM catalogo_opcion WHERE catalogo_codigo='RESPONSABLE_PASO' AND valor='Toda la familia'),
        'Se comparte la primera porción agradeciendo la cosecha.'
    ) RETURNING id INTO v_paso_id;
    INSERT INTO paso_ingrediente (paso_id, ficha_ingrediente_id) VALUES (v_paso_id, v_fi_ids[5]), (v_paso_id, v_fi_ids[6]);
END $$;

COMMIT;
