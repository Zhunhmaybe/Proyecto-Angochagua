import { useEffect, useState } from "react";
import { api, ApiFieldError } from "../api";
import type {
  CatalogosData,
  CatalogoOpcion,
  FichaCompleta,
  FichaIngrediente,
  MaestroIngrediente,
} from "../types";
import { FieldError, SearchableSelect, SelectConOtro } from "./CatalogoFields";

interface IngFormState {
  editId: string | null;
  nombre_comun: string;
  nombre_cientifico: string;
  categoria_id: number | null;
  categoria_otro: string;
  nombre_local: string;
  valor_termico_id: number | null;
  valor_dual_id: number | null;
  parte_id: number | null;
  parte_otro: string;
  unidad_id: number | null;
  unidad_otro: string;
  cantidad: string;
  procesamiento_id: number | null;
  procesamiento_otro: string;
  es_indispensable: boolean;
  obtencion_id: number | null;
  disponibilidad_id: number | null;
  meses_ids: number[];
  mes_otro: string;
}

const emptyIngForm = (): IngFormState => ({
  editId: null,
  nombre_comun: "",
  nombre_cientifico: "",
  categoria_id: null,
  categoria_otro: "",
  nombre_local: "",
  valor_termico_id: null,
  valor_dual_id: null,
  parte_id: null,
  parte_otro: "",
  unidad_id: null,
  unidad_otro: "",
  cantidad: "",
  procesamiento_id: null,
  procesamiento_otro: "",
  es_indispensable: true,
  obtencion_id: null,
  disponibilidad_id: null,
  meses_ids: [],
  mes_otro: "",
});

const UNIDADES_SIN_CANTIDAD = new Set(["Al gusto", "Pizca"]);

interface Props {
  ficha: FichaCompleta;
  catalogosData: CatalogosData;
  onUpdated: (ficha: FichaCompleta) => void;
}

export function PasoIngredientes({ ficha, catalogosData, onUpdated }: Props) {
  const cats = catalogosData.catalogos;
  const [form, setForm] = useState<IngFormState>(emptyIngForm);
  const [partesCompatibles, setPartesCompatibles] = useState<CatalogoOpcion[]>(
    cats.PARTE_UTILIZADA || []
  );
  const [grupoActual, setGrupoActual] = useState<string | null>(null);
  const [sugerencias, setSugerencias] = useState<MaestroIngrediente[]>([]);
  const [mesFiltro, setMesFiltro] = useState("");
  const [mesModalAbierto, setMesModalAbierto] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  // Al cambiar categoría, consultar partes compatibles y limpiar parte incompatible (H-04)
  useEffect(() => {
    let cancelled = false;
    if (!form.categoria_id) {
      setPartesCompatibles(cats.PARTE_UTILIZADA || []);
      setGrupoActual(null);
      return;
    }
    api.getPartesPorCategoria(form.categoria_id).then((res) => {
      if (cancelled) return;
      setPartesCompatibles(res.opciones);
      setGrupoActual(res.grupo_categoria);
      setForm((prev) => {
        if (prev.parte_id && !res.opciones.some((o) => o.id === prev.parte_id)) {
          return { ...prev, parte_id: null, parte_otro: "" };
        }
        return prev;
      });
    });
    return () => {
      cancelled = true;
    };
  }, [form.categoria_id, cats.PARTE_UTILIZADA]);

  const buscarExistentes = async (texto: string) => {
    setForm((prev) => ({ ...prev, nombre_comun: texto }));
    if (texto.trim().length >= 2) {
      const res = await api.buscarIngredientesMaestros(texto);
      setSugerencias(res);
    } else {
      setSugerencias([]);
    }
  };

  const cargarParaEditar = (item: FichaIngrediente) => {
    setErrors({});
    const mesOtroEntry = item.meses.find((m) => m.mes_otro);
    setForm({
      editId: item.id,
      nombre_comun: item.nombre_comun,
      nombre_cientifico: item.nombre_cientifico || "",
      categoria_id: item.categoria_id,
      categoria_otro: item.categoria_otro || "",
      nombre_local: item.nombre_local || "",
      valor_termico_id: item.valor_termico_id,
      valor_dual_id: item.valor_dual_id,
      parte_id: item.parte_id,
      parte_otro: item.parte_otro || "",
      unidad_id: item.unidad_id,
      unidad_otro: item.unidad_otro || "",
      cantidad: item.cantidad !== null && item.cantidad !== undefined ? String(item.cantidad) : "",
      procesamiento_id: item.procesamiento_id,
      procesamiento_otro: item.procesamiento_otro || "",
      es_indispensable: Boolean(item.es_indispensable),
      obtencion_id: item.obtencion_id,
      disponibilidad_id: item.disponibilidad_id,
      meses_ids: item.meses.map((m) => m.mes_id),
      mes_otro: mesOtroEntry?.mes_otro || "",
    });
  };

  const toggleMes = (mesId: number) => {
    setForm((prev) => {
      const exists = prev.meses_ids.includes(mesId);
      const next = exists ? prev.meses_ids.filter((id) => id !== mesId) : [...prev.meses_ids, mesId];
      const mesOtroOpt = (cats.MES_DISPONIBLE || []).find((m) => m.es_otro);
      return {
        ...prev,
        meses_ids: next,
        mes_otro: mesOtroOpt && next.includes(mesOtroOpt.id) ? prev.mes_otro : "",
      };
    });
  };

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    if (!form.categoria_id) {
      setErrors({ categoria_id: "Debe seleccionar una categoría del ingrediente." });
      return;
    }

    const mesesOpts = cats.MES_DISPONIBLE || [];
    const payload = {
      nombre_comun: form.nombre_comun.trim(),
      nombre_cientifico: form.nombre_cientifico.trim() || null,
      categoria_id: form.categoria_id,
      categoria_otro: form.categoria_otro.trim() || null,
      nombre_local: form.nombre_local.trim() || null,
      valor_termico_id: form.valor_termico_id,
      valor_dual_id: form.valor_dual_id,
      parte_id: form.parte_id,
      parte_otro: form.parte_otro.trim() || null,
      unidad_id: form.unidad_id,
      unidad_otro: form.unidad_otro.trim() || null,
      cantidad: form.cantidad.trim() ? Number(form.cantidad) : null,
      procesamiento_id: form.procesamiento_id,
      procesamiento_otro: form.procesamiento_otro.trim() || null,
      es_indispensable: form.es_indispensable,
      obtencion_id: form.obtencion_id,
      disponibilidad_id: form.disponibilidad_id,
      meses: form.meses_ids.map((mesId) => {
        const opt = mesesOpts.find((m) => m.id === mesId);
        return {
          mes_id: mesId,
          mes_otro: opt?.es_otro ? form.mes_otro.trim() || null : null,
        };
      }),
    };

    setSaving(true);
    try {
      const updated = form.editId
        ? await api.editarIngrediente(ficha.id, form.editId, payload)
        : await api.agregarIngrediente(ficha.id, payload);
      onUpdated(updated);
      setForm(emptyIngForm());
      setSugerencias([]);
    } catch (err) {
      if (err instanceof ApiFieldError) {
        setErrors(err.fieldErrors);
      } else {
        setErrors({ general: "Error al guardar el ingrediente." });
      }
    } finally {
      setSaving(false);
    }
  };

  const unidadOpt = (cats.UNIDAD || []).find((u) => u.id === form.unidad_id);
  const sinCantidad = Boolean(unidadOpt && UNIDADES_SIN_CANTIDAD.has(unidadOpt.valor));
  const mesOtroOpt = (cats.MES_DISPONIBLE || []).find((m) => m.es_otro);
  const mesesVisibles = (cats.MES_DISPONIBLE || []).filter((m) =>
    m.valor.toLowerCase().includes(mesFiltro.trim().toLowerCase())
  );

  return (
    <>
      <div className="card">
        <div className="card-header">
          <h3>{form.editId ? "Editar ingrediente" : "Agregar ingrediente"}</h3>
          {grupoActual && (
            <span className="badge badge-draft">
              Grupo categoría: {grupoActual} (partes filtradas automáticamente)
            </span>
          )}
        </div>

        {errors.general && <div className="alert-banner alert-danger">{errors.general}</div>}

        <form onSubmit={guardar}>
          <div className="grid-3">
            <div className="field">
              <label>
                Nombre común <span className="req">*</span>
              </label>
              <input
                type="text"
                placeholder="Ej. Papa chola, Cuy..."
                className={errors.nombre_comun ? "input-error" : ""}
                value={form.nombre_comun}
                onChange={(e) => buscarExistentes(e.target.value)}
              />
              <FieldError error={errors.nombre_comun} />
              {sugerencias.length > 0 && !form.editId && (
                <div className="chips-wrap">
                  {sugerencias.slice(0, 5).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className="chip-toggle"
                      onClick={() => {
                        setForm((prev) => ({
                          ...prev,
                          nombre_comun: s.nombre_comun,
                          nombre_cientifico: s.nombre_cientifico || "",
                          categoria_id: s.categoria_id,
                          categoria_otro: s.categoria_otro || "",
                        }));
                        setSugerencias([]);
                      }}
                    >
                      Usar: {s.nombre_comun}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="field">
              <label>Nombre kichwa / local</label>
              <input
                type="text"
                placeholder="Ej. Sara, Kuy..."
                value={form.nombre_local}
                onChange={(e) => setForm((p) => ({ ...p, nombre_local: e.target.value }))}
              />
            </div>

            <div className="field">
              <label>Nombre científico (opcional)</label>
              <input
                type="text"
                placeholder="Ej. Zea mays"
                value={form.nombre_cientifico}
                onChange={(e) => setForm((p) => ({ ...p, nombre_cientifico: e.target.value }))}
              />
            </div>

            <SelectConOtro
              label="Categoría"
              required
              searchable
              options={cats.CATEGORIA_INGREDIENTE || []}
              value={form.categoria_id}
              otroValue={form.categoria_otro}
              onChangeValue={(id) => setForm((p) => ({ ...p, categoria_id: id }))}
              onChangeOtro={(txt) => setForm((p) => ({ ...p, categoria_otro: txt }))}
              errorId={errors.categoria_id}
              errorOtro={errors.categoria_otro}
            />

            <SelectConOtro
              label="Parte utilizada"
              searchable
              options={partesCompatibles}
              value={form.parte_id}
              otroValue={form.parte_otro}
              onChangeValue={(id) => setForm((p) => ({ ...p, parte_id: id }))}
              onChangeOtro={(txt) => setForm((p) => ({ ...p, parte_otro: txt }))}
              errorId={errors.parte_id}
              errorOtro={errors.parte_otro}
            />

            <SelectConOtro
              label="Unidad de medida"
              searchable
              options={cats.UNIDAD || []}
              value={form.unidad_id}
              otroValue={form.unidad_otro}
              onChangeValue={(id) => {
                const chosen = (cats.UNIDAD || []).find((u) => u.id === id);
                setForm((p) => ({
                  ...p,
                  unidad_id: id,
                  cantidad: chosen && UNIDADES_SIN_CANTIDAD.has(chosen.valor) ? "" : p.cantidad,
                }));
              }}
              onChangeOtro={(txt) => setForm((p) => ({ ...p, unidad_otro: txt }))}
              errorId={errors.unidad_id}
              errorOtro={errors.unidad_otro}
            />

            <div className="field">
              <label>Cantidad {sinCantidad ? "(opcional)" : ""}</label>
              <input
                type="number"
                step="0.001"
                min="0.001"
                disabled={sinCantidad}
                placeholder={sinCantidad ? "No aplica para esta unidad" : "Ej. 2.5"}
                className={errors.cantidad ? "input-error" : ""}
                value={form.cantidad}
                onChange={(e) => setForm((p) => ({ ...p, cantidad: e.target.value }))}
              />
              <FieldError error={errors.cantidad} />
            </div>

            <SelectConOtro
              label="Valor térmico"
              options={cats.VALOR_TERMICO || []}
              value={form.valor_termico_id}
              otroValue=""
              onChangeValue={(id) => setForm((p) => ({ ...p, valor_termico_id: id }))}
              onChangeOtro={() => {}}
            />

            <SelectConOtro
              label="Clasificación dual (Hembra / Macho)"
              options={cats.VALOR_DUAL || []}
              value={form.valor_dual_id}
              otroValue=""
              onChangeValue={(id) => setForm((p) => ({ ...p, valor_dual_id: id }))}
              onChangeOtro={() => {}}
            />

            <SelectConOtro
              label="Procesamiento previo"
              searchable
              options={cats.PROCESAMIENTO || []}
              value={form.procesamiento_id}
              otroValue={form.procesamiento_otro}
              onChangeValue={(id) => setForm((p) => ({ ...p, procesamiento_id: id }))}
              onChangeOtro={(txt) => setForm((p) => ({ ...p, procesamiento_otro: txt }))}
              errorId={errors.procesamiento_id}
              errorOtro={errors.procesamiento_otro}
            />

            <SelectConOtro
              label="Forma de obtención"
              options={cats.FORMA_OBTENCION || []}
              value={form.obtencion_id}
              otroValue=""
              onChangeValue={(id) => setForm((p) => ({ ...p, obtencion_id: id }))}
              onChangeOtro={() => {}}
            />

            <div className="field">
              <label>Disponibilidad actual</label>
              <SearchableSelect
                options={(cats.DISPONIBILIDAD || []).map((o) => ({ id: o.id, label: o.valor }))}
                value={form.disponibilidad_id}
                onChange={(id) => setForm((p) => ({ ...p, disponibilidad_id: id }))}
              />
            </div>
          </div>

          <div className="field" style={{ marginTop: "0.9rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input
                type="checkbox"
                checked={form.es_indispensable}
                onChange={(e) => setForm((p) => ({ ...p, es_indispensable: e.target.checked }))}
                style={{ width: "auto", minHeight: "auto" }}
              />
              ¿Es un ingrediente indispensable para preparar este plato?
            </label>
          </div>

          <div className="field" style={{ marginTop: "0.9rem" }}>
            <label>Meses o períodos de disponibilidad (selección múltiple)</label>
            <div className="selected-summary-box">
              <div className="actions-row" style={{ justifyContent: "space-between" }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setMesFiltro("");
                    setMesModalAbierto(true);
                  }}
                >
                  Seleccionar meses o períodos ({form.meses_ids.length} elegidos)
                </button>
                {form.meses_ids.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setForm((p) => ({ ...p, meses_ids: [], mes_otro: "" }))}
                  >
                    Limpiar selección
                  </button>
                )}
              </div>

              {form.meses_ids.length === 0 ? (
                <small className="field-hint">
                  Ningún período seleccionado todavía. Haz clic en el botón para elegir en una
                  ventana ordenada.
                </small>
              ) : (
                <div className="chips-wrap">
                  {form.meses_ids.map((id) => {
                    const opt = (cats.MES_DISPONIBLE || []).find((m) => m.id === id);
                    if (!opt) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        className="chip-toggle selected"
                        title="Quitar"
                        onClick={() => toggleMes(id)}
                      >
                        {opt.valor} ×
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {mesOtroOpt && form.meses_ids.includes(mesOtroOpt.id) && (
              <div className="otro-box">
                <label className="otro-label">
                  Especifique otro período / mes <span className="req">*</span>
                </label>
                <input
                  type="text"
                  className={errors.mes_otro ? "input-error" : ""}
                  value={form.mes_otro}
                  onChange={(e) => setForm((p) => ({ ...p, mes_otro: e.target.value }))}
                />
                <FieldError error={errors.mes_otro} />
              </div>
            )}
          </div>

          {mesModalAbierto && (
            <div
              className="modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label="Seleccionar meses o períodos de disponibilidad"
              onClick={() => setMesModalAbierto(false)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setMesModalAbierto(false);
              }}
            >
              <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <div>
                    <h3>Meses y períodos de disponibilidad</h3>
                    <small style={{ color: "var(--muted)" }}>
                      Marca todas las opciones que correspondan ({form.meses_ids.length} elegidas)
                    </small>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setMesModalAbierto(false)}
                  >
                    Cerrar ×
                  </button>
                </div>

                <div className="modal-body">
                  <input
                    type="text"
                    autoFocus
                    placeholder="Buscar mes, época o ciclo (ej. Junio, cosecha, lluvias)..."
                    value={mesFiltro}
                    onChange={(e) => setMesFiltro(e.target.value)}
                  />

                  <div className="modal-options-grid">
                    {mesesVisibles.map((m) => {
                      const active = form.meses_ids.includes(m.id);
                      return (
                        <label
                          key={m.id}
                          className={`modal-check-item ${active ? "is-checked" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleMes(m.id)}
                          />
                          <span>{m.valor}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setForm((p) => ({ ...p, meses_ids: [], mes_otro: "" }))}
                  >
                    Limpiar todo
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setMesModalAbierto(false)}
                  >
                    Confirmar selección ({form.meses_ids.length})
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="actions-row" style={{ marginTop: "1rem" }}>
            <button type="submit" className="btn" disabled={saving}>
              {saving ? "Guardando..." : form.editId ? "Guardar cambios" : "+ Agregar ingrediente"}
            </button>
            {form.editId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setForm(emptyIngForm());
                  setErrors({});
                }}
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h3>Ingredientes registrados ({ficha.ingredientes.length})</h3>
        {ficha.ingredientes.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Aún no hay ingredientes en esta ficha.</p>
        ) : (
          ficha.ingredientes.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-card-head">
                <div>
                  <strong>
                    {item.numero}. {item.nombre_comun}
                  </strong>
                  {item.nombre_local ? ` (${item.nombre_local})` : ""}
                  <div style={{ fontSize: "0.86rem", color: "var(--muted)" }}>
                    Categoría: {item.categoria_valor || "—"}
                    {item.categoria_otro ? ` (${item.categoria_otro})` : ""} · Parte:{" "}
                    {item.parte_valor || "—"}
                    {item.parte_otro ? ` (${item.parte_otro})` : ""} · Cantidad:{" "}
                    {item.cantidad ?? "—"} {item.unidad_valor || ""} ·{" "}
                    {item.es_indispensable ? "Indispensable" : "Opcional"}
                    {item.disponibilidad_valor ? ` · ${item.disponibilidad_valor}` : ""}
                  </div>
                  {item.meses.length > 0 && (
                    <div style={{ fontSize: "0.82rem", color: "var(--accent)", marginTop: "0.2rem" }}>
                      Disponibilidad: {item.meses.map((m) => m.valor).join(", ")}
                    </div>
                  )}
                </div>

                <div className="actions-row">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => cargarParaEditar(item)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={async () => onUpdated(await api.duplicarIngrediente(ficha.id, item.id))}
                  >
                    Duplicar
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={async () => onUpdated(await api.eliminarIngrediente(ficha.id, item.id))}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
