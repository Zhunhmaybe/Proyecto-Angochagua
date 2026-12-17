export interface CatalogoOpcion {
  id: number;
  catalogo_codigo: string;
  valor: string;
  orden: number;
  es_otro: boolean;
  grupo: string | null;
}

export interface Comunidad {
  id: number;
  nombre: string;
  piso_ecologico_id: number | null;
}

export interface CatalogosData {
  catalogos: Record<string, CatalogoOpcion[]>;
  comunidades: Comunidad[];
}

export interface Informante {
  id?: string;
  codigo: string;
  nombre: string | null;
  rango_edad_id: number | null;
  sexo_id: number | null;
  rol_id: number | null;
  rol_otro: string | null;
}

export interface Plato {
  id?: string;
  nombre_comun: string;
  tipo_plato_id: number | null;
  tipo_plato_otro: string | null;
}

export interface SignificadoItem {
  orden: number;
  significado_id: number;
  valor?: string;
}

export interface IngredienteMesItem {
  mes_id: number;
  mes_otro: string | null;
  valor?: string;
}

export interface FichaIngrediente {
  id: string;
  ficha_id: string;
  numero: number;
  ingrediente_id: string;
  nombre_comun: string;
  nombre_cientifico: string | null;
  categoria_id: number;
  categoria_otro: string | null;
  categoria_valor?: string | null;
  categoria_grupo?: string | null;
  nombre_local: string | null;
  valor_termico_id: number | null;
  valor_dual_id: number | null;
  parte_id: number | null;
  parte_otro: string | null;
  parte_valor?: string | null;
  unidad_id: number | null;
  unidad_otro: string | null;
  unidad_valor?: string | null;
  cantidad: string | number | null;
  procesamiento_id: number | null;
  procesamiento_otro: string | null;
  es_indispensable: boolean | null;
  obtencion_id: number | null;
  disponibilidad_id: number | null;
  disponibilidad_valor?: string | null;
  meses: IngredienteMesItem[];
}

export interface PasoIngredienteRef {
  ficha_ingrediente_id: string;
  numero: number;
  nombre_comun: string;
}

export interface EvidenciaItem {
  id: string;
  paso_id: string;
  nombre_archivo: string;
  mime_type: string;
  tamano_bytes: number;
  sha256: string;
  estado_sync: "LOCAL_PENDIENTE" | "SUBIDO_SUPABASE";
  url_remota: string | null;
  miniatura_data_url: string | null;
  creado_en: string;
}

export interface PasoPreparacion {
  id: string;
  ficha_id: string;
  numero: number;
  descripcion: string | null;
  tecnica_id: number | null;
  tecnica_otro: string | null;
  tecnica_valor?: string | null;
  tecnica_local_id: number | null;
  tecnica_local_otro: string | null;
  tecnica_local_valor?: string | null;
  utensilio_id: number | null;
  utensilio_otro: string | null;
  utensilio_valor?: string | null;
  equipo_id: number | null;
  equipo_otro: string | null;
  equipo_valor?: string | null;
  tiempo_minutos: number | null;
  responsable_id: number | null;
  responsable_valor?: string | null;
  gesto_ritual: string | null;
  evidencia_archivo: string | null;
  ingredientes: PasoIngredienteRef[];
  ingredientes_ids: string[];
  evidencias: EvidenciaItem[];
}

export interface FichaResumen {
  ficha_id: string;
  codigo: string;
  estado: "BORRADOR" | "COMPLETA";
  plato: string | null;
  comunidad: string | null;
  significado_principal: string | null;
  total_ingredientes: number;
  ingredientes_indispensables: number;
  disp_abundante: number;
  disp_suficiente: number;
  disp_escasa: number;
  disp_muy_escasa: number;
  disp_no_se_encuentra: number;
  total_pasos: number;
  tiempo_declarado_horas: string | number | null;
  tiempo_calculado_horas: string | number;
}

export interface FichaCompleta {
  id: string;
  codigo: string;
  estado: "BORRADOR" | "COMPLETA";
  fecha_registro: string | null;
  hora_registro: string | null;
  comunidad_id: number | null;
  latitud: string | number | null;
  longitud: string | number | null;
  altitud_msnm: string | number | null;
  informante_id: string | null;
  informante: Informante | null;
  idioma_id: number | null;
  idioma_otro: string | null;
  anios_preparando: number | null;
  aprendio_de_id: number | null;
  relato_aprendizaje: string | null;
  plato_id: string | null;
  plato: Plato | null;
  nombre_local_plato: string | null;
  ocasion_id: number | null;
  ocasion_otro: string | null;
  frecuencia_id: number | null;
  motivo_abandono: string | null;
  tiempo_declarado_horas: string | number | null;
  quien_prepara_id: number | null;
  quien_prepara_otro: string | null;
  naturaleza_id: number | null;
  como_come_id: number | null;
  como_come_otro: string | null;
  como_sirve_id: number | null;
  como_sirve_otro: string | null;
  orden_servicio_id: number | null;
  orden_servicio_otro: string | null;
  comida_dia_id: number | null;
  comida_dia_otro: string | null;
  actualizado_en: string;
  significados: SignificadoItem[];
  ingredientes: FichaIngrediente[];
  pasos: PasoPreparacion[];
  resumen: FichaResumen | null;
}

export interface FichaListItem {
  id: string;
  codigo: string;
  estado: "BORRADOR" | "COMPLETA";
  fecha_registro: string | null;
  actualizado_en: string;
  comunidad: string | null;
  plato: string | null;
  total_ingredientes: number;
  total_pasos: number;
}

export interface MaestroIngrediente {
  id: string;
  nombre_comun: string;
  nombre_cientifico: string | null;
  categoria_id: number;
  categoria_otro: string | null;
  categoria_valor: string | null;
}
