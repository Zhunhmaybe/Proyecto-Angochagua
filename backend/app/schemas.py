from datetime import date, time
from decimal import Decimal
from uuid import UUID
from pydantic import BaseModel, Field, field_validator, model_validator


class CatalogoOpcionOut(BaseModel):
    id: int
    catalogo_codigo: str
    valor: str
    orden: int
    es_otro: bool
    grupo: str | None = None


class ComunidadOut(BaseModel):
    id: int
    nombre: str
    piso_ecologico_id: int | None = None


class CatalogosResponse(BaseModel):
    catalogos: dict[str, list[CatalogoOpcionOut]]
    comunidades: list[ComunidadOut]


class FichaCreateIn(BaseModel):
    codigo: str = Field(..., min_length=3, max_length=20)

    @field_validator("codigo")
    @classmethod
    def normalizar_codigo(cls, value: str) -> str:
        clean = value.strip().upper()
        if not clean:
            raise ValueError("El código es obligatorio.")
        return clean


class InformanteIn(BaseModel):
    id: UUID | None = None
    codigo: str = Field(..., min_length=1, max_length=20)
    nombre: str | None = Field(default=None, max_length=150)
    rango_edad_id: int | None = None
    sexo_id: int | None = None
    rol_id: int | None = None
    rol_otro: str | None = Field(default=None, max_length=150)


class PlatoIn(BaseModel):
    id: UUID | None = None
    nombre_comun: str = Field(..., min_length=1, max_length=150)
    tipo_plato_id: int | None = None
    tipo_plato_otro: str | None = Field(default=None, max_length=150)


class SignificadoIn(BaseModel):
    orden: int = Field(..., ge=1, le=3)
    significado_id: int


class FichaGeneralUpdateIn(BaseModel):
    fecha_registro: date | None = None
    hora_registro: time | None = None
    comunidad_id: int | None = None
    latitud: Decimal | None = Field(default=None, ge=Decimal("-90"), le=Decimal("90"))
    longitud: Decimal | None = Field(default=None, ge=Decimal("-180"), le=Decimal("180"))
    altitud_msnm: Decimal | None = Field(default=None, ge=Decimal("0"), le=Decimal("7000"))

    informante: InformanteIn | None = None
    idioma_id: int | None = None
    idioma_otro: str | None = Field(default=None, max_length=150)
    anios_preparando: int | None = Field(default=None, ge=0, le=100)
    aprendio_de_id: int | None = None
    relato_aprendizaje: str | None = None

    plato: PlatoIn | None = None
    nombre_local_plato: str | None = Field(default=None, max_length=150)
    ocasion_id: int | None = None
    ocasion_otro: str | None = Field(default=None, max_length=150)
    frecuencia_id: int | None = None
    motivo_abandono: str | None = None
    tiempo_declarado_horas: Decimal | None = Field(default=None, gt=Decimal("0"))
    quien_prepara_id: int | None = None
    quien_prepara_otro: str | None = Field(default=None, max_length=150)

    naturaleza_id: int | None = None
    como_come_id: int | None = None
    como_come_otro: str | None = Field(default=None, max_length=150)
    como_sirve_id: int | None = None
    como_sirve_otro: str | None = Field(default=None, max_length=150)
    orden_servicio_id: int | None = None
    orden_servicio_otro: str | None = Field(default=None, max_length=150)
    comida_dia_id: int | None = None
    comida_dia_otro: str | None = Field(default=None, max_length=150)

    significados: list[SignificadoIn] = Field(default_factory=list)

    @field_validator("fecha_registro")
    @classmethod
    def validar_fecha_no_futura(cls, value: date | None) -> date | None:
        if value and value > date.today():
            raise ValueError("La fecha de registro no puede ser futura.")
        return value

    @model_validator(mode="after")
    def validar_gps_y_significados(self):
        if (self.latitud is None) != (self.longitud is None):
            raise ValueError("Debe ingresar latitud y longitud juntas o dejar ambas vacías.")
        ids = [s.significado_id for s in self.significados]
        if len(ids) != len(set(ids)):
            raise ValueError("No puede repetir el mismo significado en una ficha.")
        ordenes = [s.orden for s in self.significados]
        if len(ordenes) != len(set(ordenes)):
            raise ValueError("Los órdenes de significado (1 a 3) no pueden repetirse.")
        return self


class IngredienteMesIn(BaseModel):
    mes_id: int
    mes_otro: str | None = Field(default=None, max_length=150)


class FichaIngredienteIn(BaseModel):
    ingrediente_id: UUID | None = None
    nombre_comun: str = Field(..., min_length=1, max_length=150)
    nombre_cientifico: str | None = Field(default=None, max_length=150)
    categoria_id: int
    categoria_otro: str | None = Field(default=None, max_length=150)

    nombre_local: str | None = Field(default=None, max_length=150)
    valor_termico_id: int | None = None
    valor_dual_id: int | None = None
    parte_id: int | None = None
    parte_otro: str | None = Field(default=None, max_length=150)
    unidad_id: int | None = None
    unidad_otro: str | None = Field(default=None, max_length=150)
    cantidad: Decimal | None = Field(default=None, gt=Decimal("0"))
    procesamiento_id: int | None = None
    procesamiento_otro: str | None = Field(default=None, max_length=150)
    es_indispensable: bool | None = None
    obtencion_id: int | None = None
    disponibilidad_id: int | None = None
    meses: list[IngredienteMesIn] = Field(default_factory=list)


class PasoPreparacionIn(BaseModel):
    descripcion: str = Field(..., min_length=1)
    tecnica_id: int | None = None
    tecnica_otro: str | None = Field(default=None, max_length=150)
    tecnica_local_id: int | None = None
    tecnica_local_otro: str | None = Field(default=None, max_length=150)
    utensilio_id: int | None = None
    utensilio_otro: str | None = Field(default=None, max_length=150)
    equipo_id: int | None = None
    equipo_otro: str | None = Field(default=None, max_length=150)
    tiempo_minutos: int | None = Field(default=None, ge=0)
    responsable_id: int | None = None
    gesto_ritual: str | None = None
    evidencia_archivo: str | None = Field(default=None, max_length=255)
    ingredientes_ids: list[UUID] = Field(default_factory=list)


class PasosReordenIn(BaseModel):
    pasos_ids: list[UUID] = Field(..., min_length=1)


class EvidenciaUploadIn(BaseModel):
    nombre_archivo: str = Field(..., min_length=1, max_length=255)
    mime_type: str = Field(..., min_length=3, max_length=100)
    contenido_base64: str = Field(..., min_length=4)
    miniatura_data_url: str | None = Field(default=None, max_length=40000)
