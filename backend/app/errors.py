import re
import psycopg


class AppValidationError(Exception):
    """Error de negocio o BD mapeado a una lista uniforme de errores por campo."""

    def __init__(self, errors: list[dict[str, str]], status_code: int = 422):
        self.errors = errors
        self.status_code = status_code
        super().__init__("; ".join(e["message"] for e in errors))


def field_error(field: str, message: str, status_code: int = 422) -> AppValidationError:
    return AppValidationError([{"field": field, "message": message}], status_code=status_code)


def translate_pg_error(exc: psycopg.Error) -> AppValidationError:
    """Convierte excepciones de restricciones y triggers PostgreSQL en mensajes claros por campo."""
    msg = str(exc.diag.message_primary or exc)
    constraint = exc.diag.constraint_name or ""

    if constraint == "ficha_codigo_key":
        return field_error("codigo", "El código ya existe.", status_code=409)
    if constraint == "ck_ficha_codigo_formato":
        return field_error("codigo", "El código debe tener formato AAA-000 (ej. ANG-001).")
    if constraint == "ck_ficha_latitud":
        return field_error("latitud", "La latitud debe estar entre -90 y 90.")
    if constraint == "ck_ficha_longitud":
        return field_error("longitud", "La longitud debe estar entre -180 y 180.")
    if constraint == "ck_ficha_gps_par":
        return field_error("latitud", "Debe ingresar latitud y longitud juntas o dejar ambas vacías.")
    if constraint == "ck_ficha_altitud":
        return field_error("altitud_msnm", "La altitud debe estar entre 0 y 7000 m s.n.m.")
    if constraint == "ck_ficha_anios":
        return field_error("anios_preparando", "Los años preparando deben estar entre 0 y 100.")
    if constraint == "ck_ficha_tiempo_decl":
        return field_error("tiempo_declarado_horas", "El tiempo declarado debe ser mayor que 0.")
    if constraint == "uq_ficha_significado_unico":
        return field_error("significados", "Ya fue elegido ese significado en la misma ficha.")
    if "cantidad" in constraint or "cantidad > 0" in msg:
        return field_error("cantidad", "La cantidad debe ser mayor que 0.")
    if "tiempo_minutos" in constraint or "tiempo_minutos >= 0" in msg:
        return field_error("tiempo_minutos", "El tiempo del paso no puede ser negativo.")

    match = re.match(r"En ([a-z_]+)\.([a-z_]+),\s*(.+)", msg)
    if match:
        _, col, detail = match.groups()
        field = col[:-3] + "_otro" if "campo \"otro\"" in detail or "texto \"otro\"" in detail else col
        return field_error(field, detail.capitalize() + ".")

    if "no corresponde al grupo" in msg:
        return field_error("parte_id", msg)
    if "deben pertenecer a la misma ficha" in msg:
        return field_error("ingredientes_ids", msg)

    return field_error("general", msg)
