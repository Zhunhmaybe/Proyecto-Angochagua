-- ============================================================================
-- Proyecto: EMPOWER2LIV@UTN - Subproyecto 6 (Saberes Ancestrales)
-- Archivo : db/01_esquema.sql
-- Propósito: Esquema relacional en 3FN para el registro digital de fichas
--            de campo (ingredientes, saberes y territorio).
-- Motor   : PostgreSQL 16+
-- ============================================================================

SET client_encoding = 'UTF8';

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Catálogos normalizados (29 listas y opciones reutilizables)
-- ----------------------------------------------------------------------------
CREATE TABLE catalogo (
    codigo VARCHAR(30) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE catalogo_opcion (
    id              SERIAL PRIMARY KEY,
    catalogo_codigo VARCHAR(30) NOT NULL REFERENCES catalogo(codigo) ON UPDATE CASCADE,
    valor           VARCHAR(150) NOT NULL,
    orden           SMALLINT NOT NULL CHECK (orden > 0),
    es_otro         BOOLEAN NOT NULL DEFAULT FALSE,
    grupo           VARCHAR(10) CHECK (grupo IS NULL OR grupo IN ('VEGETAL', 'ANIMAL', 'GENERAL')),
    activo          BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT uq_catalogo_opcion_valor UNIQUE (catalogo_codigo, valor)
);

CREATE INDEX idx_catalogo_opcion_codigo ON catalogo_opcion(catalogo_codigo, orden);

-- ----------------------------------------------------------------------------
-- 2. Entidades maestras (Comunidad, Informante, Plato, Ingrediente)
-- ----------------------------------------------------------------------------
CREATE TABLE comunidad (
    id                SERIAL PRIMARY KEY,
    nombre            VARCHAR(100) NOT NULL UNIQUE,
    piso_ecologico_id INT REFERENCES catalogo_opcion(id)
);

CREATE TABLE informante (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo        VARCHAR(20) NOT NULL UNIQUE,
    nombre        VARCHAR(150),
    rango_edad_id INT REFERENCES catalogo_opcion(id),
    sexo_id       INT REFERENCES catalogo_opcion(id),
    rol_id        INT REFERENCES catalogo_opcion(id),
    rol_otro      VARCHAR(150)
);

CREATE TABLE plato (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre_comun    VARCHAR(150) NOT NULL UNIQUE,
    tipo_plato_id   INT REFERENCES catalogo_opcion(id),
    tipo_plato_otro VARCHAR(150)
);

CREATE TABLE ingrediente (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre_comun      VARCHAR(150) NOT NULL UNIQUE,
    nombre_cientifico VARCHAR(150),
    categoria_id      INT REFERENCES catalogo_opcion(id),
    categoria_otro    VARCHAR(150)
);

-- ----------------------------------------------------------------------------
-- 3. Registro de fichas (cabecera, significados, ingredientes y preparación)
-- ----------------------------------------------------------------------------
CREATE TABLE ficha (
    id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo                 VARCHAR(20) NOT NULL UNIQUE,
    estado                 VARCHAR(12) NOT NULL DEFAULT 'BORRADOR',
    fecha_registro         DATE,
    hora_registro          TIME,
    comunidad_id           INT REFERENCES comunidad(id),
    latitud                NUMERIC(9,6),
    longitud               NUMERIC(9,6),
    altitud_msnm           NUMERIC(6,1),
    informante_id          UUID REFERENCES informante(id),
    idioma_id              INT REFERENCES catalogo_opcion(id),
    idioma_otro            VARCHAR(150),
    anios_preparando       SMALLINT,
    aprendio_de_id         INT REFERENCES catalogo_opcion(id),
    relato_aprendizaje     TEXT,
    plato_id               UUID REFERENCES plato(id),
    nombre_local_plato     VARCHAR(150),
    ocasion_id             INT REFERENCES catalogo_opcion(id),
    ocasion_otro           VARCHAR(150),
    frecuencia_id          INT REFERENCES catalogo_opcion(id),
    motivo_abandono        TEXT,
    tiempo_declarado_horas NUMERIC(5,2),
    quien_prepara_id       INT REFERENCES catalogo_opcion(id),
    quien_prepara_otro     VARCHAR(150),
    naturaleza_id          INT REFERENCES catalogo_opcion(id),
    como_come_id           INT REFERENCES catalogo_opcion(id),
    como_come_otro         VARCHAR(150),
    como_sirve_id          INT REFERENCES catalogo_opcion(id),
    como_sirve_otro        VARCHAR(150),
    orden_servicio_id      INT REFERENCES catalogo_opcion(id),
    orden_servicio_otro    VARCHAR(150),
    comida_dia_id          INT REFERENCES catalogo_opcion(id),
    comida_dia_otro        VARCHAR(150),
    actualizado_en         TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT ck_ficha_codigo_formato CHECK (codigo ~ '^[A-Z]{3}-[0-9]{3}$'),
    CONSTRAINT ck_ficha_estado CHECK (estado IN ('BORRADOR', 'COMPLETA')),
    CONSTRAINT ck_ficha_latitud CHECK (latitud IS NULL OR latitud BETWEEN -90 AND 90),
    CONSTRAINT ck_ficha_longitud CHECK (longitud IS NULL OR longitud BETWEEN -180 AND 180),
    CONSTRAINT ck_ficha_gps_par CHECK ((latitud IS NULL) = (longitud IS NULL)),
    CONSTRAINT ck_ficha_altitud CHECK (altitud_msnm IS NULL OR altitud_msnm BETWEEN 0 AND 7000),
    CONSTRAINT ck_ficha_anios CHECK (anios_preparando IS NULL OR anios_preparando BETWEEN 0 AND 100),
    CONSTRAINT ck_ficha_tiempo_decl CHECK (tiempo_declarado_horas IS NULL OR tiempo_declarado_horas > 0),
    CONSTRAINT ck_ficha_completa CHECK (
        estado <> 'COMPLETA' OR (
            fecha_registro IS NOT NULL
            AND comunidad_id IS NOT NULL
            AND informante_id IS NOT NULL
            AND plato_id IS NOT NULL
            AND ocasion_id IS NOT NULL
            AND frecuencia_id IS NOT NULL
        )
    )
);

CREATE TABLE ficha_significado (
    ficha_id       UUID NOT NULL REFERENCES ficha(id) ON DELETE CASCADE,
    orden          SMALLINT NOT NULL CHECK (orden BETWEEN 1 AND 3),
    significado_id INT NOT NULL REFERENCES catalogo_opcion(id),
    PRIMARY KEY (ficha_id, orden),
    CONSTRAINT uq_ficha_significado_unico UNIQUE (ficha_id, significado_id)
);

CREATE TABLE ficha_ingrediente (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ficha_id           UUID NOT NULL REFERENCES ficha(id) ON DELETE CASCADE,
    numero             SMALLINT NOT NULL CHECK (numero > 0),
    ingrediente_id     UUID NOT NULL REFERENCES ingrediente(id),
    nombre_local       VARCHAR(150),
    valor_termico_id   INT REFERENCES catalogo_opcion(id),
    valor_dual_id      INT REFERENCES catalogo_opcion(id),
    parte_id           INT REFERENCES catalogo_opcion(id),
    parte_otro         VARCHAR(150),
    unidad_id          INT REFERENCES catalogo_opcion(id),
    unidad_otro        VARCHAR(150),
    cantidad           NUMERIC(10,3) CHECK (cantidad IS NULL OR cantidad > 0),
    procesamiento_id   INT REFERENCES catalogo_opcion(id),
    procesamiento_otro VARCHAR(150),
    es_indispensable   BOOLEAN,
    obtencion_id       INT REFERENCES catalogo_opcion(id),
    disponibilidad_id  INT REFERENCES catalogo_opcion(id),
    CONSTRAINT uq_ficha_ingrediente_num UNIQUE (ficha_id, numero)
);

CREATE TABLE ficha_ingrediente_mes (
    ficha_ingrediente_id UUID NOT NULL REFERENCES ficha_ingrediente(id) ON DELETE CASCADE,
    mes_id               INT NOT NULL REFERENCES catalogo_opcion(id),
    mes_otro             VARCHAR(150),
    PRIMARY KEY (ficha_ingrediente_id, mes_id)
);

CREATE TABLE paso_preparacion (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ficha_id           UUID NOT NULL REFERENCES ficha(id) ON DELETE CASCADE,
    numero             SMALLINT NOT NULL CHECK (numero > 0),
    descripcion        TEXT,
    tecnica_id         INT REFERENCES catalogo_opcion(id),
    tecnica_otro       VARCHAR(150),
    tecnica_local_id   INT REFERENCES catalogo_opcion(id),
    tecnica_local_otro VARCHAR(150),
    utensilio_id       INT REFERENCES catalogo_opcion(id),
    utensilio_otro     VARCHAR(150),
    equipo_id          INT REFERENCES catalogo_opcion(id),
    equipo_otro        VARCHAR(150),
    tiempo_minutos     INT CHECK (tiempo_minutos IS NULL OR tiempo_minutos >= 0),
    responsable_id     INT REFERENCES catalogo_opcion(id),
    gesto_ritual       TEXT,
    evidencia_archivo  VARCHAR(255),
    CONSTRAINT uq_paso_preparacion_num UNIQUE (ficha_id, numero)
);

CREATE TABLE paso_ingrediente (
    paso_id              UUID NOT NULL REFERENCES paso_preparacion(id) ON DELETE CASCADE,
    ficha_ingrediente_id UUID NOT NULL REFERENCES ficha_ingrediente(id) ON DELETE CASCADE,
    PRIMARY KEY (paso_id, ficha_ingrediente_id)
);

-- ----------------------------------------------------------------------------
-- 4. Funciones de validación y triggers (3 funciones)
-- ----------------------------------------------------------------------------

-- Función 1: Verifica que cada FK a catalogo_opcion pertenezca a su catálogo
--            y que el texto *_otro solo exista si la opción tiene es_otro = TRUE.
CREATE OR REPLACE FUNCTION fn_validar_catalogos()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_pares      TEXT[][];
    v_idx        INT;
    v_campo      TEXT;
    v_opcion_id  INT;
    v_cat_esp    TEXT;
    v_txt_otro   TEXT;
    v_perm_otro  BOOLEAN;
    v_cat_real   TEXT;
    v_es_otro    BOOLEAN;
BEGIN
    IF TG_TABLE_NAME = 'comunidad' THEN
        v_pares := ARRAY[
            ARRAY['piso_ecologico_id', NEW.piso_ecologico_id::TEXT, 'PISO_ECOLOGICO', NULL, 'false']
        ];
    ELSIF TG_TABLE_NAME = 'informante' THEN
        v_pares := ARRAY[
            ARRAY['rango_edad_id', NEW.rango_edad_id::TEXT, 'RANGO_EDAD', NULL, 'false'],
            ARRAY['sexo_id',       NEW.sexo_id::TEXT,       'SEXO',       NULL, 'false'],
            ARRAY['rol_id',        NEW.rol_id::TEXT,        'ROL',        NEW.rol_otro, 'true']
        ];
    ELSIF TG_TABLE_NAME = 'plato' THEN
        v_pares := ARRAY[
            ARRAY['tipo_plato_id', NEW.tipo_plato_id::TEXT, 'TIPO_PLATO', NEW.tipo_plato_otro, 'true']
        ];
    ELSIF TG_TABLE_NAME = 'ingrediente' THEN
        v_pares := ARRAY[
            ARRAY['categoria_id', NEW.categoria_id::TEXT, 'CATEGORIA_INGREDIENTE', NEW.categoria_otro, 'true']
        ];
    ELSIF TG_TABLE_NAME = 'ficha' THEN
        v_pares := ARRAY[
            ARRAY['idioma_id',         NEW.idioma_id::TEXT,         'IDIOMA',         NEW.idioma_otro,         'true'],
            ARRAY['aprendio_de_id',    NEW.aprendio_de_id::TEXT,    'APRENDIO_DE',    NULL,                    'false'],
            ARRAY['ocasion_id',        NEW.ocasion_id::TEXT,        'OCASION',        NEW.ocasion_otro,        'true'],
            ARRAY['frecuencia_id',     NEW.frecuencia_id::TEXT,     'FRECUENCIA',     NULL,                    'false'],
            ARRAY['quien_prepara_id',  NEW.quien_prepara_id::TEXT,  'QUIEN_PREPARA',  NEW.quien_prepara_otro,  'true'],
            ARRAY['naturaleza_id',     NEW.naturaleza_id::TEXT,     'VALOR_TERMICO',  NULL,                    'false'],
            ARRAY['como_come_id',      NEW.como_come_id::TEXT,      'COMO_COME',      NEW.como_come_otro,      'true'],
            ARRAY['como_sirve_id',     NEW.como_sirve_id::TEXT,     'COMO_SIRVE',     NEW.como_sirve_otro,     'true'],
            ARRAY['orden_servicio_id', NEW.orden_servicio_id::TEXT, 'ORDEN_SERVICIO', NEW.orden_servicio_otro, 'true'],
            ARRAY['comida_dia_id',     NEW.comida_dia_id::TEXT,     'COMIDA_DIA',     NEW.comida_dia_otro,     'true']
        ];
    ELSIF TG_TABLE_NAME = 'ficha_significado' THEN
        v_pares := ARRAY[
            ARRAY['significado_id', NEW.significado_id::TEXT, 'SIGNIFICADO', NULL, 'false']
        ];
    ELSIF TG_TABLE_NAME = 'ficha_ingrediente' THEN
        v_pares := ARRAY[
            ARRAY['valor_termico_id',  NEW.valor_termico_id::TEXT,  'VALOR_TERMICO',   NULL,                    'false'],
            ARRAY['valor_dual_id',     NEW.valor_dual_id::TEXT,     'VALOR_DUAL',      NULL,                    'false'],
            ARRAY['parte_id',          NEW.parte_id::TEXT,          'PARTE_UTILIZADA', NEW.parte_otro,          'true'],
            ARRAY['unidad_id',         NEW.unidad_id::TEXT,         'UNIDAD',          NEW.unidad_otro,         'true'],
            ARRAY['procesamiento_id',  NEW.procesamiento_id::TEXT,  'PROCESAMIENTO',   NEW.procesamiento_otro,  'true'],
            ARRAY['obtencion_id',      NEW.obtencion_id::TEXT,      'FORMA_OBTENCION', NULL,                    'false'],
            ARRAY['disponibilidad_id', NEW.disponibilidad_id::TEXT, 'DISPONIBILIDAD',  NULL,                    'false']
        ];
    ELSIF TG_TABLE_NAME = 'ficha_ingrediente_mes' THEN
        v_pares := ARRAY[
            ARRAY['mes_id', NEW.mes_id::TEXT, 'MES_DISPONIBLE', NEW.mes_otro, 'true']
        ];
    ELSIF TG_TABLE_NAME = 'paso_preparacion' THEN
        v_pares := ARRAY[
            ARRAY['tecnica_id',       NEW.tecnica_id::TEXT,       'TECNICA',          NEW.tecnica_otro,       'true'],
            ARRAY['tecnica_local_id', NEW.tecnica_local_id::TEXT, 'TECNICA_LOCAL',    NEW.tecnica_local_otro, 'true'],
            ARRAY['utensilio_id',     NEW.utensilio_id::TEXT,     'UTENSILIO',        NEW.utensilio_otro,     'true'],
            ARRAY['equipo_id',        NEW.equipo_id::TEXT,        'EQUIPO',           NEW.equipo_otro,        'true'],
            ARRAY['responsable_id',   NEW.responsable_id::TEXT,   'RESPONSABLE_PASO', NULL,                   'false']
        ];
    ELSE
        RETURN NEW;
    END IF;

    FOR v_idx IN 1..array_length(v_pares, 1) LOOP
        v_campo     := v_pares[v_idx][1];
        v_opcion_id := v_pares[v_idx][2]::INT;
        v_cat_esp   := v_pares[v_idx][3];
        v_txt_otro  := v_pares[v_idx][4];
        v_perm_otro := v_pares[v_idx][5]::BOOLEAN;

        IF v_opcion_id IS NULL THEN
            IF v_perm_otro AND NULLIF(BTRIM(v_txt_otro), '') IS NOT NULL THEN
                RAISE EXCEPTION 'En %.%, no puede registrar texto "otro" sin elegir una opción',
                    TG_TABLE_NAME, v_campo;
            END IF;
            CONTINUE;
        END IF;

        SELECT catalogo_codigo, es_otro
        INTO v_cat_real, v_es_otro
        FROM catalogo_opcion
        WHERE id = v_opcion_id;

        IF v_cat_real IS DISTINCT FROM v_cat_esp THEN
            RAISE EXCEPTION 'En %.%, la opción % pertenece al catálogo "%" y se esperaba "%"',
                TG_TABLE_NAME, v_campo, v_opcion_id, v_cat_real, v_cat_esp;
        END IF;

        IF v_perm_otro THEN
            IF NOT v_es_otro AND NULLIF(BTRIM(v_txt_otro), '') IS NOT NULL THEN
                RAISE EXCEPTION 'En %.%, solo se permite texto "otro" cuando la opción seleccionada es "Otro"',
                    TG_TABLE_NAME, v_campo;
            END IF;
            IF v_es_otro AND NULLIF(BTRIM(v_txt_otro), '') IS NULL THEN
                RAISE EXCEPTION 'En %.%, debe ingresar el detalle en el campo "otro" al elegir "Otro"',
                    TG_TABLE_NAME, v_campo;
            END IF;
        END IF;
    END LOOP;

    RETURN NEW;
END;
$$;

-- Función 2: Valida coherencia entre la categoría del ingrediente y la parte
--            utilizada según su grupo (VEGETAL / ANIMAL / GENERAL).
CREATE OR REPLACE FUNCTION fn_validar_parte()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_grupo_cat   VARCHAR(10);
    v_grupo_parte VARCHAR(10);
BEGIN
    IF NEW.parte_id IS NULL THEN
        RETURN NEW;
    END IF;

    SELECT co.grupo
    INTO v_grupo_cat
    FROM ingrediente i
    JOIN catalogo_opcion co ON co.id = i.categoria_id
    WHERE i.id = NEW.ingrediente_id;

    SELECT co.grupo
    INTO v_grupo_parte
    FROM catalogo_opcion co
    WHERE co.id = NEW.parte_id;

    IF v_grupo_cat IS NULL OR v_grupo_cat = 'GENERAL' OR v_grupo_parte = 'GENERAL' THEN
        RETURN NEW;
    END IF;

    IF v_grupo_cat IS DISTINCT FROM v_grupo_parte THEN
        RAISE EXCEPTION 'La parte utilizada (%) no corresponde al grupo "%" de la categoría del ingrediente',
            v_grupo_parte, v_grupo_cat;
    END IF;

    RETURN NEW;
END;
$$;

-- Función 3: Garantiza que el paso y el ingrediente vinculados en
--            paso_ingrediente pertenezcan a la misma ficha.
CREATE OR REPLACE FUNCTION fn_validar_paso_ingrediente()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_ficha_paso UUID;
    v_ficha_ing  UUID;
BEGIN
    SELECT ficha_id INTO v_ficha_paso FROM paso_preparacion WHERE id = NEW.paso_id;
    SELECT ficha_id INTO v_ficha_ing  FROM ficha_ingrediente WHERE id = NEW.ficha_ingrediente_id;

    IF v_ficha_paso IS DISTINCT FROM v_ficha_ing THEN
        RAISE EXCEPTION 'El paso (%) y el ingrediente (%) deben pertenecer a la misma ficha',
            NEW.paso_id, NEW.ficha_ingrediente_id;
    END IF;

    RETURN NEW;
END;
$$;

-- Asociación de triggers
CREATE TRIGGER trg_comunidad_catalogos
    BEFORE INSERT OR UPDATE ON comunidad
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_informante_catalogos
    BEFORE INSERT OR UPDATE ON informante
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_plato_catalogos
    BEFORE INSERT OR UPDATE ON plato
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_ingrediente_catalogos
    BEFORE INSERT OR UPDATE ON ingrediente
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_ficha_catalogos
    BEFORE INSERT OR UPDATE ON ficha
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_ficha_significado_catalogos
    BEFORE INSERT OR UPDATE ON ficha_significado
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_ficha_ingrediente_catalogos
    BEFORE INSERT OR UPDATE ON ficha_ingrediente
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_ficha_ingrediente_mes_catalogos
    BEFORE INSERT OR UPDATE ON ficha_ingrediente_mes
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_paso_preparacion_catalogos
    BEFORE INSERT OR UPDATE ON paso_preparacion
    FOR EACH ROW EXECUTE FUNCTION fn_validar_catalogos();

CREATE TRIGGER trg_ficha_ingrediente_parte
    BEFORE INSERT OR UPDATE OF ingrediente_id, parte_id ON ficha_ingrediente
    FOR EACH ROW EXECUTE FUNCTION fn_validar_parte();

CREATE TRIGGER trg_paso_ingrediente_ficha
    BEFORE INSERT OR UPDATE ON paso_ingrediente
    FOR EACH ROW EXECUTE FUNCTION fn_validar_paso_ingrediente();

-- ----------------------------------------------------------------------------
-- 5. Vista calculada equivalente a la hoja 4_Resumen
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW v_ficha_resumen AS
SELECT
    f.id                                              AS ficha_id,
    f.codigo,
    f.estado,
    p.nombre_comun                                    AS plato,
    c.nombre                                          AS comunidad,
    sig.valor                                         AS significado_principal,
    COALESCE(ing.total_ingredientes, 0)               AS total_ingredientes,
    COALESCE(ing.ingredientes_indispensables, 0)      AS ingredientes_indispensables,
    COALESCE(ing.disp_abundante, 0)                   AS disp_abundante,
    COALESCE(ing.disp_suficiente, 0)                  AS disp_suficiente,
    COALESCE(ing.disp_escasa, 0)                      AS disp_escasa,
    COALESCE(ing.disp_muy_escasa, 0)                  AS disp_muy_escasa,
    COALESCE(ing.disp_no_se_encuentra, 0)             AS disp_no_se_encuentra,
    COALESCE(pas.total_pasos, 0)                      AS total_pasos,
    f.tiempo_declarado_horas,
    ROUND(COALESCE(pas.total_minutos, 0) / 60.0, 2)   AS tiempo_calculado_horas
FROM ficha f
LEFT JOIN plato p     ON p.id = f.plato_id
LEFT JOIN comunidad c ON c.id = f.comunidad_id
LEFT JOIN (
    SELECT fs.ficha_id, co.valor
    FROM ficha_significado fs
    JOIN catalogo_opcion co ON co.id = fs.significado_id
    WHERE fs.orden = 1
) sig ON sig.ficha_id = f.id
LEFT JOIN (
    SELECT
        fi.ficha_id,
        COUNT(*)::INT                                                                AS total_ingredientes,
        COUNT(*) FILTER (WHERE fi.es_indispensable IS TRUE)::INT                     AS ingredientes_indispensables,
        COUNT(*) FILTER (WHERE disp.valor = 'Abundante')::INT                        AS disp_abundante,
        COUNT(*) FILTER (WHERE disp.valor = 'Suficiente')::INT                       AS disp_suficiente,
        COUNT(*) FILTER (WHERE disp.valor = 'Escasa')::INT                           AS disp_escasa,
        COUNT(*) FILTER (WHERE disp.valor = 'Muy escasa / en riesgo')::INT           AS disp_muy_escasa,
        COUNT(*) FILTER (WHERE disp.valor = 'Ya no se encuentra')::INT               AS disp_no_se_encuentra
    FROM ficha_ingrediente fi
    LEFT JOIN catalogo_opcion disp ON disp.id = fi.disponibilidad_id
    GROUP BY fi.ficha_id
) ing ON ing.ficha_id = f.id
LEFT JOIN (
    SELECT
        pp.ficha_id,
        COUNT(*)::INT                               AS total_pasos,
        COALESCE(SUM(pp.tiempo_minutos), 0)::INT    AS total_minutos
    FROM paso_preparacion pp
    GROUP BY pp.ficha_id
) pas ON pas.ficha_id = f.id;
