-- ============================================================================
-- Proyecto: EMPOWER2LIV@UTN - Subproyecto 6 (Saberes Ancestrales)
-- Archivo : db/04_evidencias.sql
-- Propósito: Gestión ligera de archivos de evidencia (metadata + miniatura
--            comprimida + sincronización diferida hacia Supabase Storage).
-- ============================================================================

SET client_encoding = 'UTF8';

ALTER TABLE ficha
    ADD COLUMN IF NOT EXISTS hora_registro TIME;

CREATE TABLE IF NOT EXISTS paso_evidencia (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    paso_id            UUID NOT NULL REFERENCES paso_preparacion(id) ON DELETE CASCADE,
    nombre_archivo     VARCHAR(255) NOT NULL,
    mime_type          VARCHAR(100) NOT NULL,
    tamano_bytes       INT NOT NULL CHECK (tamano_bytes > 0 AND tamano_bytes <= 2097152),
    sha256             CHAR(64) NOT NULL,
    estado_sync        VARCHAR(20) NOT NULL DEFAULT 'LOCAL_PENDIENTE'
                       CHECK (estado_sync IN ('LOCAL_PENDIENTE', 'SUBIDO_SUPABASE')),
    ruta_local         VARCHAR(300),
    supabase_bucket    VARCHAR(100),
    supabase_path      VARCHAR(300),
    url_remota         TEXT,
    miniatura_data_url TEXT,
    creado_en          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_paso_evidencia_paso ON paso_evidencia(paso_id);
CREATE INDEX IF NOT EXISTS idx_paso_evidencia_sync ON paso_evidencia(estado_sync);
