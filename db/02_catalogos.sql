-- ============================================================================
-- Proyecto: EMPOWER2LIV@UTN - Subproyecto 6 (Saberes Ancestrales)
-- Archivo : db/02_catalogos.sql
-- Propósito: Carga inicial de 29 catálogos (350 opciones) y 6 comunidades
--            extraídos de la hoja Listas de la ficha de campo CIGAS.
-- Motor   : PostgreSQL 16+
-- ============================================================================

SET client_encoding = 'UTF8';

BEGIN;

-- ----------------------------------------------------------------------------
-- 1. Catálogos (29 listas normalizadas)
-- ----------------------------------------------------------------------------
INSERT INTO catalogo (codigo, nombre) VALUES
    ('PISO_ECOLOGICO', 'Piso ecológico'),
    ('SEXO', 'Sexo del informante'),
    ('RANGO_EDAD', 'Rango de edad del informante'),
    ('ROL', 'Rol comunitario del informante'),
    ('IDIOMA', 'Idioma de la entrevista'),
    ('APRENDIO_DE', 'De quién aprendió el saber'),
    ('TIPO_PLATO', 'Tipo de plato'),
    ('OCASION', 'Ocasión principal del plato'),
    ('FRECUENCIA', 'Frecuencia de preparación'),
    ('QUIEN_PREPARA', 'Quién prepara el plato actualmente'),
    ('SIGNIFICADO', 'Significado del plato'),
    ('VALOR_TERMICO', 'Naturaleza o valor térmico'),
    ('VALOR_DUAL', 'Clasificación dual andina'),
    ('COMO_COME', 'Cómo se come el plato'),
    ('COMO_SIRVE', 'Cómo se sirve el plato'),
    ('ORDEN_SERVICIO', 'Orden de servicio (hospitalidad)'),
    ('COMIDA_DIA', 'Momento o comida del día'),
    ('CATEGORIA_INGREDIENTE', 'Categoría del ingrediente'),
    ('PARTE_UTILIZADA', 'Parte utilizada del ingrediente'),
    ('UNIDAD', 'Unidad de medida'),
    ('PROCESAMIENTO', 'Procesamiento previo'),
    ('FORMA_OBTENCION', 'Forma de obtención'),
    ('DISPONIBILIDAD', 'Disponibilidad actual'),
    ('MES_DISPONIBLE', 'Mes o período de disponibilidad'),
    ('TECNICA', 'Técnica culinaria'),
    ('TECNICA_LOCAL', 'Técnica culinaria local'),
    ('UTENSILIO', 'Utensilio tradicional o doméstico'),
    ('EQUIPO', 'Equipo de cocina'),
    ('RESPONSABLE_PASO', 'Responsable del paso de preparación');

-- ----------------------------------------------------------------------------
-- 2. Opciones de catálogo (350 opciones)
-- ----------------------------------------------------------------------------
-- PISO_ECOLOGICO: Piso ecológico
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('PISO_ECOLOGICO', 'Valle cálido (<2000 m)', 1, FALSE, NULL),
    ('PISO_ECOLOGICO', 'Valle templado (2000–2800 m)', 2, FALSE, NULL),
    ('PISO_ECOLOGICO', 'Zona de cultivo andino (2800–3500 m)', 3, FALSE, NULL),
    ('PISO_ECOLOGICO', 'Páramo (>3500 m)', 4, FALSE, NULL),
    ('PISO_ECOLOGICO', 'Varios pisos', 5, FALSE, NULL);

-- SEXO: Sexo del informante
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('SEXO', 'Mujer', 1, FALSE, NULL),
    ('SEXO', 'Hombre', 2, FALSE, NULL),
    ('SEXO', 'Otro / prefiere no decir', 3, FALSE, NULL);

-- RANGO_EDAD: Rango de edad del informante
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('RANGO_EDAD', '20 – 40 años', 1, FALSE, NULL),
    ('RANGO_EDAD', '41 – 60 años', 2, FALSE, NULL),
    ('RANGO_EDAD', 'Más de 60 años', 3, FALSE, NULL);

-- ROL: Rol comunitario del informante
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('ROL', 'Cocinera/o del hogar', 1, FALSE, NULL),
    ('ROL', 'Abuela/o – sabia/o', 2, FALSE, NULL),
    ('ROL', 'Prioste / organizador de fiesta', 3, FALSE, NULL),
    ('ROL', 'Yachak / curandera/o', 4, FALSE, NULL),
    ('ROL', 'Agricultor/a', 5, FALSE, NULL),
    ('ROL', 'Comerciante', 6, FALSE, NULL),
    ('ROL', 'Mama cocinera', 7, FALSE, NULL),
    ('ROL', 'Taita cocinero', 8, FALSE, NULL),
    ('ROL', 'Otro', 9, TRUE, NULL);

-- IDIOMA: Idioma de la entrevista
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('IDIOMA', 'Kichwa', 1, FALSE, NULL),
    ('IDIOMA', 'Español', 2, FALSE, NULL),
    ('IDIOMA', 'Kichwa y español', 3, FALSE, NULL),
    ('IDIOMA', 'Otro', 4, TRUE, NULL);

-- APRENDIO_DE: De quién aprendió el saber
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('APRENDIO_DE', 'Padres (madre / padre)', 1, FALSE, NULL),
    ('APRENDIO_DE', 'Abuelos o bisabuelos', 2, FALSE, NULL),
    ('APRENDIO_DE', 'Tías o tíos', 3, FALSE, NULL),
    ('APRENDIO_DE', 'Hermanos o primos', 4, FALSE, NULL),
    ('APRENDIO_DE', 'Familia política (suegros, cuñados, cónyuge)', 5, FALSE, NULL),
    ('APRENDIO_DE', 'Persona mayor de la comunidad', 6, FALSE, NULL),
    ('APRENDIO_DE', 'Cocinera/o tradicional', 7, FALSE, NULL),
    ('APRENDIO_DE', 'Amiga/o o vecina/o', 8, FALSE, NULL),
    ('APRENDIO_DE', 'Aprendió observando o practicando por cuenta propia', 9, FALSE, NULL),
    ('APRENDIO_DE', 'No recuerda', 10, FALSE, NULL);

-- TIPO_PLATO: Tipo de plato
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('TIPO_PLATO', 'Sopa / locro', 1, FALSE, NULL),
    ('TIPO_PLATO', 'Colada / mazamorra', 2, FALSE, NULL),
    ('TIPO_PLATO', 'Bebida / chicha', 3, FALSE, NULL),
    ('TIPO_PLATO', 'Plato principal', 4, FALSE, NULL),
    ('TIPO_PLATO', 'Acompañante (mote, tostado…)', 5, FALSE, NULL),
    ('TIPO_PLATO', 'Pan / masa', 6, FALSE, NULL),
    ('TIPO_PLATO', 'Postre / dulce', 7, FALSE, NULL),
    ('TIPO_PLATO', 'Otro', 8, TRUE, NULL);

-- OCASION: Ocasión principal del plato
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('OCASION', 'Kuya Raymi', 1, FALSE, NULL),
    ('OCASION', 'Capac Raymi', 2, FALSE, NULL),
    ('OCASION', 'Pawkar Raymi', 3, FALSE, NULL),
    ('OCASION', 'Inti Raymi', 4, FALSE, NULL),
    ('OCASION', 'Difuntos (Aya Markay)', 5, FALSE, NULL),
    ('OCASION', 'Semana Santa', 6, FALSE, NULL),
    ('OCASION', 'Navidad', 7, FALSE, NULL),
    ('OCASION', 'Fiesta patronal', 8, FALSE, NULL),
    ('OCASION', 'Minga', 9, FALSE, NULL),
    ('OCASION', 'Trabajo comunitario', 10, FALSE, NULL),
    ('OCASION', 'Pedida de mano', 11, FALSE, NULL),
    ('OCASION', 'Matrimonio', 12, FALSE, NULL),
    ('OCASION', 'Bautizo / nacimiento', 13, FALSE, NULL),
    ('OCASION', 'Velorio / funeral', 14, FALSE, NULL),
    ('OCASION', 'Posparto', 15, FALSE, NULL),
    ('OCASION', 'Enfermedad / curación', 16, FALSE, NULL),
    ('OCASION', 'Visita / hospitalidad', 17, FALSE, NULL),
    ('OCASION', 'Cotidiano', 18, FALSE, NULL),
    ('OCASION', 'Para todas las ocasiones', 19, FALSE, NULL),
    ('OCASION', 'Otro', 20, TRUE, NULL);

-- FRECUENCIA: Frecuencia de preparación
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('FRECUENCIA', 'Diaria', 1, FALSE, NULL),
    ('FRECUENCIA', 'Semanal', 2, FALSE, NULL),
    ('FRECUENCIA', 'Mensual', 3, FALSE, NULL),
    ('FRECUENCIA', 'Solo en fiestas / ocasiones', 4, FALSE, NULL),
    ('FRECUENCIA', 'Una vez al año', 5, FALSE, NULL),
    ('FRECUENCIA', 'Ya casi no se prepara', 6, FALSE, NULL);

-- QUIEN_PREPARA: Quién prepara el plato actualmente
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('QUIEN_PREPARA', 'La / el informante', 1, FALSE, NULL),
    ('QUIEN_PREPARA', 'Padres (madre / padre)', 2, FALSE, NULL),
    ('QUIEN_PREPARA', 'Abuelos o bisabuelos', 3, FALSE, NULL),
    ('QUIEN_PREPARA', 'Tías o tíos', 4, FALSE, NULL),
    ('QUIEN_PREPARA', 'Hermanos o primos', 5, FALSE, NULL),
    ('QUIEN_PREPARA', 'Hijas o hijos', 6, FALSE, NULL),
    ('QUIEN_PREPARA', 'Familia política (suegros, cuñados, cónyuge)', 7, FALSE, NULL),
    ('QUIEN_PREPARA', 'Persona mayor de la comunidad', 8, FALSE, NULL),
    ('QUIEN_PREPARA', 'Cocinera/o tradicional', 9, FALSE, NULL),
    ('QUIEN_PREPARA', 'Amiga/o o vecina/o', 10, FALSE, NULL),
    ('QUIEN_PREPARA', 'Toda la familia', 11, FALSE, NULL),
    ('QUIEN_PREPARA', 'Grupo comunitario / priostes', 12, FALSE, NULL),
    ('QUIEN_PREPARA', 'Otro', 13, TRUE, NULL);

-- SIGNIFICADO: Significado del plato
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('SIGNIFICADO', 'Identidad', 1, FALSE, NULL),
    ('SIGNIFICADO', 'Memoria y ancestros', 2, FALSE, NULL),
    ('SIGNIFICADO', 'Sagrado o ritual', 3, FALSE, NULL),
    ('SIGNIFICADO', 'Reciprocidad y unión', 4, FALSE, NULL),
    ('SIGNIFICADO', 'Celebración', 5, FALSE, NULL),
    ('SIGNIFICADO', 'Salud y cuidado', 6, FALSE, NULL),
    ('SIGNIFICADO', 'Transmisión', 7, FALSE, NULL),
    ('SIGNIFICADO', 'Prestigio y estatus', 8, FALSE, NULL);

-- VALOR_TERMICO: Naturaleza o valor térmico
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('VALOR_TERMICO', 'Caliente', 1, FALSE, NULL),
    ('VALOR_TERMICO', 'Fresco', 2, FALSE, NULL);

-- VALOR_DUAL: Clasificación dual andina
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('VALOR_DUAL', 'Hembra', 1, FALSE, NULL),
    ('VALOR_DUAL', 'Macho', 2, FALSE, NULL);

-- COMO_COME: Cómo se come el plato
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('COMO_COME', 'Con la mano', 1, FALSE, NULL),
    ('COMO_COME', 'Con cuchara', 2, FALSE, NULL),
    ('COMO_COME', 'Con cuchara de palo', 3, FALSE, NULL),
    ('COMO_COME', 'Con cubiertos (cuchara, tenedor, cuchillo)', 4, FALSE, NULL),
    ('COMO_COME', 'Bebido en pilche, mate o jarro', 5, FALSE, NULL),
    ('COMO_COME', 'En plato individual', 6, FALSE, NULL),
    ('COMO_COME', 'De una misma fuente compartida', 7, FALSE, NULL),
    ('COMO_COME', 'Sentados en el suelo, en pampamesa', 8, FALSE, NULL),
    ('COMO_COME', 'Sentados a la mesa', 9, FALSE, NULL),
    ('COMO_COME', 'En la chakra o en la minga', 10, FALSE, NULL),
    ('COMO_COME', 'En el cementerio', 11, FALSE, NULL),
    ('COMO_COME', 'Otro (escriba cuál)', 12, TRUE, NULL);

-- COMO_SIRVE: Cómo se sirve el plato
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('COMO_SIRVE', 'En pampamesa (sobre manteles en el suelo, comida compartida)', 1, FALSE, NULL),
    ('COMO_SIRVE', 'En plato individual servido por la cocinera / el cocinero', 2, FALSE, NULL),
    ('COMO_SIRVE', 'En fuente, batea u olla al centro para compartir', 3, FALSE, NULL),
    ('COMO_SIRVE', 'Envuelto o sobre hoja (achira, maíz, plátano)', 4, FALSE, NULL),
    ('COMO_SIRVE', 'En pilche, mate o pondo (bebidas)', 5, FALSE, NULL),
    ('COMO_SIRVE', 'Directo de la olla de barro', 6, FALSE, NULL),
    ('COMO_SIRVE', 'Para llevar (kukayu / fiambre)', 7, FALSE, NULL),
    ('COMO_SIRVE', 'Otro (escriba cuál)', 8, TRUE, NULL);

-- ORDEN_SERVICIO: Orden de servicio (hospitalidad)
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('ORDEN_SERVICIO', 'Primero a los mayores', 1, FALSE, NULL),
    ('ORDEN_SERVICIO', 'Primero a las autoridades o priostes', 2, FALSE, NULL),
    ('ORDEN_SERVICIO', 'Primero al invitado o compadre (en abundancia, como respeto)', 3, FALSE, NULL),
    ('ORDEN_SERVICIO', 'Primera porción a la Pachamama o a los difuntos', 4, FALSE, NULL),
    ('ORDEN_SERVICIO', 'A todos por igual, al mismo tiempo', 5, FALSE, NULL),
    ('ORDEN_SERVICIO', 'Primero a los hombres', 6, FALSE, NULL),
    ('ORDEN_SERVICIO', 'Primero a los niños', 7, FALSE, NULL),
    ('ORDEN_SERVICIO', 'Otro (escriba cuál)', 8, TRUE, NULL);

-- COMIDA_DIA: Momento o comida del día
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('COMIDA_DIA', 'Madrugada, antes de salir a la chakra (colada, café)', 1, FALSE, NULL),
    ('COMIDA_DIA', 'Desayuno', 2, FALSE, NULL),
    ('COMIDA_DIA', 'Media mañana / kukayu en la chakra o la minga', 3, FALSE, NULL),
    ('COMIDA_DIA', 'Almuerzo', 4, FALSE, NULL),
    ('COMIDA_DIA', 'Media tarde / café de la tarde', 5, FALSE, NULL),
    ('COMIDA_DIA', 'Merienda', 6, FALSE, NULL),
    ('COMIDA_DIA', 'Cena', 7, FALSE, NULL),
    ('COMIDA_DIA', 'En la fiesta, a cualquier hora', 8, FALSE, NULL),
    ('COMIDA_DIA', 'Otro (escriba cuál)', 9, TRUE, NULL);

-- CATEGORIA_INGREDIENTE: Categoría del ingrediente
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('CATEGORIA_INGREDIENTE', 'Cereal / grano', 1, FALSE, 'VEGETAL'),
    ('CATEGORIA_INGREDIENTE', 'Leguminosa', 2, FALSE, 'VEGETAL'),
    ('CATEGORIA_INGREDIENTE', 'Tubérculo / raíz', 3, FALSE, 'VEGETAL'),
    ('CATEGORIA_INGREDIENTE', 'Hortaliza', 4, FALSE, 'VEGETAL'),
    ('CATEGORIA_INGREDIENTE', 'Fruta', 5, FALSE, 'VEGETAL'),
    ('CATEGORIA_INGREDIENTE', 'Hierba aromática / medicinal', 6, FALSE, 'VEGETAL'),
    ('CATEGORIA_INGREDIENTE', 'Especia / condimento', 7, FALSE, 'VEGETAL'),
    ('CATEGORIA_INGREDIENTE', 'Carne / animal', 8, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Bovino (res)', 9, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Porcino (cerdo)', 10, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Ovino (borrego)', 11, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Caprino (chivo)', 12, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Cuy', 13, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Conejo', 14, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Ave de corral (gallina, pollo)', 15, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Pato / pavo', 16, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Pescado (trucha, tilapia)', 17, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Camélido (llama, alpaca)', 18, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Lácteo / huevo', 19, FALSE, 'ANIMAL'),
    ('CATEGORIA_INGREDIENTE', 'Grasa', 20, FALSE, 'GENERAL'),
    ('CATEGORIA_INGREDIENTE', 'Endulzante', 21, FALSE, 'GENERAL'),
    ('CATEGORIA_INGREDIENTE', 'Agua / líquido', 22, FALSE, 'GENERAL'),
    ('CATEGORIA_INGREDIENTE', 'Mineral (sal, cal, ceniza)', 23, FALSE, 'GENERAL'),
    ('CATEGORIA_INGREDIENTE', 'Combustible (leña, carbón)', 24, FALSE, 'GENERAL'),
    ('CATEGORIA_INGREDIENTE', 'Otro', 25, TRUE, 'GENERAL');

-- PARTE_UTILIZADA: Parte utilizada del ingrediente
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('PARTE_UTILIZADA', 'Raíz', 1, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Tubérculo', 2, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Rizoma o bulbo', 3, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Tallo', 4, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Hoja', 5, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Flor', 6, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Fruto', 7, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Semilla o grano', 8, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Mazorca / choclo', 9, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Vaina', 10, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Brote o cogollo', 11, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Corteza', 12, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Planta entera', 13, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Grasa vegetal', 14, FALSE, 'VEGETAL'),
    ('PARTE_UTILIZADA', 'Carne', 15, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Piel / cuero (cuerito)', 16, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Pelo', 17, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Sangre', 18, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Patas', 19, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Vísceras / menudencia', 20, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Criadillas / testículos', 21, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Ojos', 22, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Sesos', 23, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Cabeza', 24, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Lengua', 25, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Orejas', 26, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Hocico / trompa', 27, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Cuello / pescuezo', 28, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Costillas', 29, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Lomo', 30, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Pierna', 31, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Brazuelo / paleta', 32, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Pechuga', 33, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Alas', 34, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Huesos', 35, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Tuétano / médula', 36, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Cartílago', 37, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Grasa animal (manteca, chicharrón)', 38, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Panza / mondongo', 39, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Tripas / intestinos', 40, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Hígado', 41, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Corazón', 42, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Riñones', 43, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Pulmones (bofe)', 44, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Bazo', 45, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Mollejas', 46, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Ubre', 47, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Rabo / cola', 48, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Animal entero (cuy, ave)', 49, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Leche', 50, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'Huevo', 51, FALSE, 'ANIMAL'),
    ('PARTE_UTILIZADA', 'No aplica (ingrediente animal o mineral)', 52, FALSE, 'GENERAL'),
    ('PARTE_UTILIZADA', 'Otro', 53, TRUE, 'GENERAL');

-- UNIDAD: Unidad de medida
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('UNIDAD', 'Gramos (g)', 1, FALSE, NULL),
    ('UNIDAD', 'Kilogramos (kg)', 2, FALSE, NULL),
    ('UNIDAD', 'Libras (lb)', 3, FALSE, NULL),
    ('UNIDAD', 'Onzas (oz)', 4, FALSE, NULL),
    ('UNIDAD', 'Arroba', 5, FALSE, NULL),
    ('UNIDAD', 'Mililitros (ml)', 6, FALSE, NULL),
    ('UNIDAD', 'Litros (l)', 7, FALSE, NULL),
    ('UNIDAD', 'Taza', 8, FALSE, NULL),
    ('UNIDAD', 'Cucharada', 9, FALSE, NULL),
    ('UNIDAD', 'Cucharadita', 10, FALSE, NULL),
    ('UNIDAD', 'Pizca', 11, FALSE, NULL),
    ('UNIDAD', 'Puñado', 12, FALSE, NULL),
    ('UNIDAD', 'Atado / manojo', 13, FALSE, NULL),
    ('UNIDAD', 'Unidad / pieza', 14, FALSE, NULL),
    ('UNIDAD', 'Medida local (mate, pilche, jarro)', 15, FALSE, NULL),
    ('UNIDAD', 'Al gusto', 16, FALSE, NULL),
    ('UNIDAD', 'Otro', 17, TRUE, NULL);

-- PROCESAMIENTO: Procesamiento previo
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('PROCESAMIENTO', 'Ninguno (fresco)', 1, FALSE, NULL),
    ('PROCESAMIENTO', 'Germinado', 2, FALSE, NULL),
    ('PROCESAMIENTO', 'Secado al sol', 3, FALSE, NULL),
    ('PROCESAMIENTO', 'Tostado', 4, FALSE, NULL),
    ('PROCESAMIENTO', 'Molido', 5, FALSE, NULL),
    ('PROCESAMIENTO', 'Remojado', 6, FALSE, NULL),
    ('PROCESAMIENTO', 'Fermentado', 7, FALSE, NULL),
    ('PROCESAMIENTO', 'Cocido / pelado (mote)', 8, FALSE, NULL),
    ('PROCESAMIENTO', 'Ahumado', 9, FALSE, NULL),
    ('PROCESAMIENTO', 'Refrigerado', 10, FALSE, NULL),
    ('PROCESAMIENTO', 'Congelado', 11, FALSE, NULL),
    ('PROCESAMIENTO', 'Otro', 12, TRUE, NULL);

-- FORMA_OBTENCION: Forma de obtención
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('FORMA_OBTENCION', 'Cultivo propio', 1, FALSE, NULL),
    ('FORMA_OBTENCION', 'Recolección silvestre', 2, FALSE, NULL),
    ('FORMA_OBTENCION', 'Crianza propia', 3, FALSE, NULL),
    ('FORMA_OBTENCION', 'Trueque / intercambio', 4, FALSE, NULL),
    ('FORMA_OBTENCION', 'Regalo', 5, FALSE, NULL),
    ('FORMA_OBTENCION', 'Reciprocidad (ranti ranti)', 6, FALSE, NULL),
    ('FORMA_OBTENCION', 'Compra', 7, FALSE, NULL);

-- DISPONIBILIDAD: Disponibilidad actual
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('DISPONIBILIDAD', 'Abundante', 1, FALSE, NULL),
    ('DISPONIBILIDAD', 'Suficiente', 2, FALSE, NULL),
    ('DISPONIBILIDAD', 'Escasa', 3, FALSE, NULL),
    ('DISPONIBILIDAD', 'Muy escasa / en riesgo', 4, FALSE, NULL),
    ('DISPONIBILIDAD', 'Ya no se encuentra', 5, FALSE, NULL);

-- MES_DISPONIBLE: Mes o período de disponibilidad
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('MES_DISPONIBLE', 'Todo el año', 1, FALSE, NULL),
    ('MES_DISPONIBLE', 'Tiempo de siembra – Kuya Raymi (septiembre a noviembre)', 2, FALSE, NULL),
    ('MES_DISPONIBLE', 'Tiempo de deshierbe y aporque – Capac Raymi (diciembre a enero)', 3, FALSE, NULL),
    ('MES_DISPONIBLE', 'Tiempo de florecimiento y granos tiernos – Pawkar Raymi (febrero a abril)', 4, FALSE, NULL),
    ('MES_DISPONIBLE', 'Tiempo de cosecha – Inti Raymi (mayo a julio)', 5, FALSE, NULL),
    ('MES_DISPONIBLE', 'Tiempo de descanso y preparación de la tierra (julio a agosto)', 6, FALSE, NULL),
    ('MES_DISPONIBLE', 'Época de lluvias (octubre a mayo)', 7, FALSE, NULL),
    ('MES_DISPONIBLE', 'Época seca / verano (junio a septiembre)', 8, FALSE, NULL),
    ('MES_DISPONIBLE', 'Enero – Kamay Killa', 9, FALSE, NULL),
    ('MES_DISPONIBLE', 'Febrero – Pawkar Waray', 10, FALSE, NULL),
    ('MES_DISPONIBLE', 'Marzo – Pacha Pukuy', 11, FALSE, NULL),
    ('MES_DISPONIBLE', 'Abril – Inka Raymi', 12, FALSE, NULL),
    ('MES_DISPONIBLE', 'Mayo – Aymuray', 13, FALSE, NULL),
    ('MES_DISPONIBLE', 'Junio – Inti Raymi', 14, FALSE, NULL),
    ('MES_DISPONIBLE', 'Julio – Chakra Kunakuy', 15, FALSE, NULL),
    ('MES_DISPONIBLE', 'Agosto – Chakra Yapuy', 16, FALSE, NULL),
    ('MES_DISPONIBLE', 'Septiembre – Kuya Raymi', 17, FALSE, NULL),
    ('MES_DISPONIBLE', 'Octubre – Uma Raymi', 18, FALSE, NULL),
    ('MES_DISPONIBLE', 'Noviembre – Aya Markay Killa', 19, FALSE, NULL),
    ('MES_DISPONIBLE', 'Diciembre – Capac Raymi', 20, FALSE, NULL),
    ('MES_DISPONIBLE', 'Otro (escriba cuál)', 21, TRUE, NULL);

-- TECNICA: Técnica culinaria
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('TECNICA', 'Hervir / cocer en agua', 1, FALSE, NULL),
    ('TECNICA', 'Cocer al vapor', 2, FALSE, NULL),
    ('TECNICA', 'Asar a la brasa', 3, FALSE, NULL),
    ('TECNICA', 'Asar a la parrilla', 4, FALSE, NULL),
    ('TECNICA', 'Hornear', 5, FALSE, NULL),
    ('TECNICA', 'Freír', 6, FALSE, NULL),
    ('TECNICA', 'Sofreír / refrito', 7, FALSE, NULL),
    ('TECNICA', 'Guisar / estofar', 8, FALSE, NULL),
    ('TECNICA', 'Tostar', 9, FALSE, NULL),
    ('TECNICA', 'Moler', 10, FALSE, NULL),
    ('TECNICA', 'Cernir / tamizar', 11, FALSE, NULL),
    ('TECNICA', 'Remojar', 12, FALSE, NULL),
    ('TECNICA', 'Pelar', 13, FALSE, NULL),
    ('TECNICA', 'Picar / cortar', 14, FALSE, NULL),
    ('TECNICA', 'Licuar / majar', 15, FALSE, NULL),
    ('TECNICA', 'Amasar', 16, FALSE, NULL),
    ('TECNICA', 'Envolver', 17, FALSE, NULL),
    ('TECNICA', 'Fermentar', 18, FALSE, NULL),
    ('TECNICA', 'Reducir / espesar', 19, FALSE, NULL),
    ('TECNICA', 'Otro', 20, TRUE, NULL);

-- TECNICA_LOCAL: Técnica culinaria local
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('TECNICA_LOCAL', 'Tostado en tiesto (kamcha)', 1, FALSE, NULL),
    ('TECNICA_LOCAL', 'Molienda en piedra o batán', 2, FALSE, NULL),
    ('TECNICA_LOCAL', 'Pelado de maíz con ceniza o cal (mote pelado)', 3, FALSE, NULL),
    ('TECNICA_LOCAL', 'Mote cocido en olla de barro', 4, FALSE, NULL),
    ('TECNICA_LOCAL', 'Chuchuca (maíz tierno cocido y secado al sol)', 5, FALSE, NULL),
    ('TECNICA_LOCAL', 'Germinado de maíz para jora', 6, FALSE, NULL),
    ('TECNICA_LOCAL', 'Fermentación de chicha (aswa) en pondo', 7, FALSE, NULL),
    ('TECNICA_LOCAL', 'Desamargado del chocho en agua corriente', 8, FALSE, NULL),
    ('TECNICA_LOCAL', 'Soleado o endulzado de ocas al sol', 9, FALSE, NULL),
    ('TECNICA_LOCAL', 'Secado o deshidratado al sol', 10, FALSE, NULL),
    ('TECNICA_LOCAL', 'Cocción en horno de tierra (pampa / huatia)', 11, FALSE, NULL),
    ('TECNICA_LOCAL', 'Envuelto en hoja de achira, maíz o plátano (humitas, tamales)', 12, FALSE, NULL),
    ('TECNICA_LOCAL', 'Asado de cuy al carbón con vara', 13, FALSE, NULL),
    ('TECNICA_LOCAL', 'Fritada en paila de bronce (cocción en su propia grasa)', 14, FALSE, NULL),
    ('TECNICA_LOCAL', 'Hornado en horno de leña', 15, FALSE, NULL),
    ('TECNICA_LOCAL', 'Ahumado al fogón', 16, FALSE, NULL),
    ('TECNICA_LOCAL', 'Colada o mazamorra espesada con harina de granos', 17, FALSE, NULL),
    ('TECNICA_LOCAL', 'Cocción lenta a leña en olla de barro', 18, FALSE, NULL),
    ('TECNICA_LOCAL', 'Otro (escriba cuál)', 19, TRUE, NULL);

-- UTENSILIO: Utensilio tradicional o doméstico
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('UTENSILIO', 'Olla de barro', 1, FALSE, NULL),
    ('UTENSILIO', 'Tiesto', 2, FALSE, NULL),
    ('UTENSILIO', 'Piedra de moler (kutana)', 3, FALSE, NULL),
    ('UTENSILIO', 'Batán', 4, FALSE, NULL),
    ('UTENSILIO', 'Molino de mano', 5, FALSE, NULL),
    ('UTENSILIO', 'Cedazo o cernidor', 6, FALSE, NULL),
    ('UTENSILIO', 'Cuchara de palo', 7, FALSE, NULL),
    ('UTENSILIO', 'Batea de madera', 8, FALSE, NULL),
    ('UTENSILIO', 'Olla de metal', 9, FALSE, NULL),
    ('UTENSILIO', 'Olla de presión', 10, FALSE, NULL),
    ('UTENSILIO', 'Paila de bronce', 11, FALSE, NULL),
    ('UTENSILIO', 'Pondo / pilche', 12, FALSE, NULL),
    ('UTENSILIO', 'Cuchillo', 13, FALSE, NULL),
    ('UTENSILIO', 'Tabla de picar', 14, FALSE, NULL),
    ('UTENSILIO', 'Mortero', 15, FALSE, NULL),
    ('UTENSILIO', 'Otro (escriba cuál)', 16, TRUE, NULL);

-- EQUIPO: Equipo de cocina
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('EQUIPO', 'Fogón de leña', 1, FALSE, NULL),
    ('EQUIPO', 'Horno de leña', 2, FALSE, NULL),
    ('EQUIPO', 'Cocina a gas', 3, FALSE, NULL),
    ('EQUIPO', 'Cocina de inducción', 4, FALSE, NULL),
    ('EQUIPO', 'Cocina eléctrica', 5, FALSE, NULL),
    ('EQUIPO', 'Horno a gas', 6, FALSE, NULL),
    ('EQUIPO', 'Horno eléctrico', 7, FALSE, NULL),
    ('EQUIPO', 'Microondas', 8, FALSE, NULL),
    ('EQUIPO', 'Licuadora', 9, FALSE, NULL),
    ('EQUIPO', 'Batidora', 10, FALSE, NULL),
    ('EQUIPO', 'Procesador de alimentos', 11, FALSE, NULL),
    ('EQUIPO', 'Molino eléctrico', 12, FALSE, NULL),
    ('EQUIPO', 'Refrigeradora', 13, FALSE, NULL),
    ('EQUIPO', 'Congelador', 14, FALSE, NULL),
    ('EQUIPO', 'Olla arrocera', 15, FALSE, NULL),
    ('EQUIPO', 'Freidora de aire', 16, FALSE, NULL),
    ('EQUIPO', 'Ninguno', 17, FALSE, NULL),
    ('EQUIPO', 'Otro (escriba cuál)', 18, TRUE, NULL);

-- RESPONSABLE_PASO: Responsable del paso de preparación
INSERT INTO catalogo_opcion (catalogo_codigo, valor, orden, es_otro, grupo) VALUES
    ('RESPONSABLE_PASO', 'Mujer adulta', 1, FALSE, NULL),
    ('RESPONSABLE_PASO', 'Hombre adulto', 2, FALSE, NULL),
    ('RESPONSABLE_PASO', 'Abuela / abuelo', 3, FALSE, NULL),
    ('RESPONSABLE_PASO', 'Jóvenes', 4, FALSE, NULL),
    ('RESPONSABLE_PASO', 'Niñas / niños', 5, FALSE, NULL),
    ('RESPONSABLE_PASO', 'Toda la familia', 6, FALSE, NULL),
    ('RESPONSABLE_PASO', 'Grupo comunitario', 7, FALSE, NULL);

-- ----------------------------------------------------------------------------
-- 3. Comunidades (6 comunidades de la hoja Listas)
-- ----------------------------------------------------------------------------
INSERT INTO comunidad (nombre, piso_ecologico_id) VALUES
    ('Angochagua', NULL),
    ('Cochas', NULL),
    ('El Chilco', NULL),
    ('La Magdalena', NULL),
    ('La Rinconada', NULL),
    ('Zuleta', NULL);

COMMIT;
