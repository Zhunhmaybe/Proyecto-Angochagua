import type {
  CatalogosData,
  CatalogoOpcion,
  FichaCompleta,
  FichaListItem,
  FichaResumen,
  MaestroIngrediente,
} from "./types";

const BASE_URL = import.meta.env.VITE_API_URL || "";

export class ApiFieldError extends Error {
  fieldErrors: Record<string, string>;
  errorList: Array<{ field: string; message: string }>;

  constructor(errorList: Array<{ field: string; message: string }>) {
    super(errorList.map((e) => e.message).join(" | "));
    this.errorList = errorList;
    this.fieldErrors = {};
    for (const item of errorList) {
      const normalized = item.field.includes(".")
        ? item.field.split(".").pop() || item.field
        : item.field;
      if (!this.fieldErrors[item.field]) {
        this.fieldErrors[item.field] = item.message;
      }
      if (!this.fieldErrors[normalized]) {
        this.fieldErrors[normalized] = item.message;
      }
    }
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    let payload: unknown = null;
    try {
      payload = await res.json();
    } catch {
      throw new ApiFieldError([{ field: "general", message: `Error HTTP ${res.status}` }]);
    }

    if (
      payload &&
      typeof payload === "object" &&
      "detail" in payload &&
      Array.isArray((payload as { detail: unknown }).detail)
    ) {
      throw new ApiFieldError(
        (payload as { detail: Array<{ field?: string; message?: string; msg?: string }> }).detail.map(
          (item) => ({
            field: item.field || "general",
            message: item.message || item.msg || "Dato inválido.",
          })
        )
      );
    }
    throw new ApiFieldError([{ field: "general", message: "Ocurrió un error en el servidor." }]);
  }

  return res.json() as Promise<T>;
}

export const api = {
  getCatalogos: () => request<CatalogosData>("/api/catalogos"),

  getPartesPorCategoria: (categoriaId: number) =>
    request<{ grupo_categoria: string | null; opciones: CatalogoOpcion[] }>(
      `/api/catalogos/partes?categoria_id=${categoriaId}`
    ),

  buscarIngredientesMaestros: (q: string) =>
    request<MaestroIngrediente[]>(`/api/maestros/ingredientes?q=${encodeURIComponent(q)}`),

  listarFichas: (estado?: string, q?: string) => {
    const params = new URLSearchParams();
    if (estado) params.set("estado", estado);
    if (q) params.set("q", q);
    const qs = params.toString();
    return request<FichaListItem[]>(`/api/fichas${qs ? `?${qs}` : ""}`);
  },

  crearFicha: (codigo: string) =>
    request<FichaCompleta>("/api/fichas", {
      method: "POST",
      body: JSON.stringify({ codigo }),
    }),

  getFicha: (id: string) => request<FichaCompleta>(`/api/fichas/${id}`),

  guardarDatosGenerales: (id: string, body: Record<string, unknown>) =>
    request<FichaCompleta>(`/api/fichas/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  completarFicha: (id: string) =>
    request<FichaCompleta>(`/api/fichas/${id}/completar`, {
      method: "POST",
    }),

  getResumen: (id: string) => request<FichaResumen>(`/api/fichas/${id}/resumen`),

  agregarIngrediente: (fichaId: string, body: Record<string, unknown>) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/ingredientes`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  editarIngrediente: (fichaId: string, fiId: string, body: Record<string, unknown>) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/ingredientes/${fiId}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  duplicarIngrediente: (fichaId: string, fiId: string) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/ingredientes/${fiId}/duplicar`, {
      method: "POST",
    }),

  eliminarIngrediente: (fichaId: string, fiId: string) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/ingredientes/${fiId}`, {
      method: "DELETE",
    }),

  agregarPaso: (fichaId: string, body: Record<string, unknown>) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/pasos`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  editarPaso: (fichaId: string, pasoId: string, body: Record<string, unknown>) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/pasos/${pasoId}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  duplicarPaso: (fichaId: string, pasoId: string) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/pasos/${pasoId}/duplicar`, {
      method: "POST",
    }),

  eliminarPaso: (fichaId: string, pasoId: string) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/pasos/${pasoId}`, {
      method: "DELETE",
    }),

  reordenarPasos: (fichaId: string, pasosIds: string[]) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/pasos/reordenar`, {
      method: "PUT",
      body: JSON.stringify({ pasos_ids: pasosIds }),
    }),

  subirEvidencia: (
    fichaId: string,
    pasoId: string,
    body: {
      nombre_archivo: string;
      mime_type: string;
      contenido_base64: string;
      miniatura_data_url?: string | null;
    }
  ) =>
    request<FichaCompleta>(`/api/fichas/${fichaId}/pasos/${pasoId}/evidencias`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  eliminarEvidencia: (fichaId: string, pasoId: string, evidenciaId: string) =>
    request<FichaCompleta>(
      `/api/fichas/${fichaId}/pasos/${pasoId}/evidencias/${evidenciaId}`,
      { method: "DELETE" }
    ),

  sincronizarEvidencias: () =>
    request<{ sincronizadas: number; pendientes: number; mensaje: string }>(
      "/api/evidencias/sincronizar",
      { method: "POST" }
    ),
};
