import { useCallback, useEffect, useState } from "react";
import { api, ApiFieldError } from "../api";
import type { CatalogosData, FichaCompleta, PasoPreparacion } from "../types";
import {
  comprimirArchivoEvidencia,
  eliminarEvidenciaOffline,
  guardarEvidenciaOffline,
  listarEvidenciasOffline,
  type EvidenciaOfflineRecord,
} from "../utils/evidencias";
import { FieldError, SelectConOtro } from "./CatalogoFields";

interface PasoFormState {
  editId: string | null;
  descripcion: string;
  tecnica_id: number | null;
  tecnica_otro: string;
  tecnica_local_id: number | null;
  tecnica_local_otro: string;
  utensilio_id: number | null;
  utensilio_otro: string;
  equipo_id: number | null;
  equipo_otro: string;
  tiempo_minutos: string;
  responsable_id: number | null;
  gesto_ritual: string;
  evidencia_archivo: string;
  ingredientes_ids: string[];
}

const emptyPasoForm = (): PasoFormState => ({
  editId: null,
  descripcion: "",
  tecnica_id: null,
  tecnica_otro: "",
  tecnica_local_id: null,
  tecnica_local_otro: "",
  utensilio_id: null,
  utensilio_otro: "",
  equipo_id: null,
  equipo_otro: "",
  tiempo_minutos: "",
  responsable_id: null,
  gesto_ritual: "",
  evidencia_archivo: "",
  ingredientes_ids: [],
});

interface Props {
  ficha: FichaCompleta;
  catalogosData: CatalogosData;
  onUpdated: (ficha: FichaCompleta) => void;
}

export function PasoPreparacionView({ ficha, catalogosData, onUpdated }: Props) {
  const cats = catalogosData.catalogos;
  const [form, setForm] = useState<PasoFormState>(emptyPasoForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [syncMsg, setSyncMsg] = useState<string>("");
  const [offlineQueue, setOfflineQueue] = useState<EvidenciaOfflineRecord[]>([]);

  const recargarOffline = useCallback(async () => {
    try {
      setOfflineQueue(await listarEvidenciasOffline(ficha.id));
    } catch {
      setOfflineQueue([]);
    }
  }, [ficha.id]);

  useEffect(() => {
    recargarOffline();
  }, [recargarOffline]);

  const cargarParaEditar = (paso: PasoPreparacion) => {
    setErrors({});
    setForm({
      editId: paso.id,
      descripcion: paso.descripcion || "",
      tecnica_id: paso.tecnica_id,
      tecnica_otro: paso.tecnica_otro || "",
      tecnica_local_id: paso.tecnica_local_id,
      tecnica_local_otro: paso.tecnica_local_otro || "",
      utensilio_id: paso.utensilio_id,
      utensilio_otro: paso.utensilio_otro || "",
      equipo_id: paso.equipo_id,
      equipo_otro: paso.equipo_otro || "",
      tiempo_minutos:
        paso.tiempo_minutos !== null && paso.tiempo_minutos !== undefined
          ? String(paso.tiempo_minutos)
          : "",
      responsable_id: paso.responsable_id,
      gesto_ritual: paso.gesto_ritual || "",
      evidencia_archivo: paso.evidencia_archivo || "",
      ingredientes_ids: paso.ingredientes_ids || [],
    });
  };

  const toggleIngrediente = (fiId: string) => {
    setForm((prev) => ({
      ...prev,
      ingredientes_ids: prev.ingredientes_ids.includes(fiId)
        ? prev.ingredientes_ids.filter((id) => id !== fiId)
        : [...prev.ingredientes_ids, fiId],
    }));
  };

  const moverPaso = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= ficha.pasos.length) return;
    const ids = ficha.pasos.map((p) => p.id);
    const tmp = ids[index];
    ids[index] = ids[target];
    ids[target] = tmp;
    onUpdated(await api.reordenarPasos(ficha.id, ids));
  };

  const manejarArchivoPaso = async (pasoId: string, file: File | null) => {
    if (!file) return;
    setSyncMsg("Comprimiendo evidencia para no saturar la base de datos...");
    try {
      const comprimida = await comprimirArchivoEvidencia(file);
      try {
        const updated = await api.subirEvidencia(ficha.id, pasoId, comprimida);
        onUpdated(updated);
        setSyncMsg(
          `Evidencia "${comprimida.nombre_archivo}" comprimida a ${(
            comprimida.tamano_bytes / 1024
          ).toFixed(1)} KB y guardada.`
        );
      } catch {
        await guardarEvidenciaOffline({
          ...comprimida,
          id: `${pasoId}-${Date.now()}`,
          fichaId: ficha.id,
          pasoId,
          creadoEn: new Date().toISOString(),
        });
        await recargarOffline();
        setSyncMsg(
          `Sin conexión al servidor: "${comprimida.nombre_archivo}" quedó resguardado en este dispositivo (IndexedDB).`
        );
      }
    } catch (err) {
      setSyncMsg(err instanceof Error ? err.message : "No se pudo procesar el archivo.");
    }
  };

  const reenviarOffline = async () => {
    let enviadas = 0;
    for (const item of offlineQueue) {
      try {
        const updated = await api.subirEvidencia(ficha.id, item.pasoId, {
          nombre_archivo: item.nombre_archivo,
          mime_type: item.mime_type,
          contenido_base64: item.contenido_base64,
          miniatura_data_url: item.miniatura_data_url,
        });
        await eliminarEvidenciaOffline(item.id);
        onUpdated(updated);
        enviadas++;
      } catch {
        break;
      }
    }
    await recargarOffline();
    if (enviadas > 0) {
      setSyncMsg(`Se subieron ${enviadas} evidencia(s) resguardadas en el dispositivo.`);
    }
  };

  const sincronizarConSupabase = async () => {
    if (offlineQueue.length > 0) {
      await reenviarOffline();
    }
    const res = await api.sincronizarEvidencias();
    setSyncMsg(res.mensaje);
    onUpdated(await api.getFicha(ficha.id));
  };

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const payload = {
      descripcion: form.descripcion.trim(),
      tecnica_id: form.tecnica_id,
      tecnica_otro: form.tecnica_otro.trim() || null,
      tecnica_local_id: form.tecnica_local_id,
      tecnica_local_otro: form.tecnica_local_otro.trim() || null,
      utensilio_id: form.utensilio_id,
      utensilio_otro: form.utensilio_otro.trim() || null,
      equipo_id: form.equipo_id,
      equipo_otro: form.equipo_otro.trim() || null,
      tiempo_minutos: form.tiempo_minutos.trim() ? Number(form.tiempo_minutos) : null,
      responsable_id: form.responsable_id,
      gesto_ritual: form.gesto_ritual.trim() || null,
      evidencia_archivo: form.evidencia_archivo.trim() || null,
      ingredientes_ids: form.ingredientes_ids,
    };

    setSaving(true);
    try {
      const updated = form.editId
        ? await api.editarPaso(ficha.id, form.editId, payload)
        : await api.agregarPaso(ficha.id, payload);
      onUpdated(updated);
      setForm(emptyPasoForm());
    } catch (err) {
      if (err instanceof ApiFieldError) {
        setErrors(err.fieldErrors);
      } else {
        setErrors({ general: "Error al guardar el paso." });
      }
    } finally {
      setSaving(false);
    }
  };

  const pendientesPg = ficha.pasos.reduce(
    (acc, p) => acc + (p.evidencias || []).filter((ev) => ev.estado_sync === "LOCAL_PENDIENTE").length,
    0
  );

  return (
    <>
      <div className="card">
        <h3>{form.editId ? "Editar paso de preparación" : "Agregar paso de preparación"}</h3>
        {errors.general && <div className="alert-banner alert-danger">{errors.general}</div>}

        <form onSubmit={guardar}>
          <div className="field">
            <label>
              Descripción del paso <span className="req">*</span>
            </label>
            <textarea
              className={errors.descripcion ? "input-error" : ""}
              placeholder="Describa qué se realiza en este paso..."
              value={form.descripcion}
              onChange={(e) => setForm((p) => ({ ...p, descripcion: e.target.value }))}
            />
            <FieldError error={errors.descripcion} />
          </div>

          <div className="field" style={{ marginTop: "0.9rem" }}>
            <label>Ingredientes de esta ficha que intervienen</label>
            {ficha.ingredientes.length === 0 ? (
              <small style={{ color: "var(--muted)" }}>
                Agregue ingredientes en el Paso 4 para poder asociarlos aquí.
              </small>
            ) : (
              <div className="chips-wrap">
                {ficha.ingredientes.map((ing) => {
                  const selected = form.ingredientes_ids.includes(ing.id);
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      className={`chip-toggle ${selected ? "selected" : ""}`}
                      onClick={() => toggleIngrediente(ing.id)}
                    >
                      {ing.numero}. {ing.nombre_comun}
                    </button>
                  );
                })}
              </div>
            )}
            <FieldError error={errors.ingredientes_ids} />
          </div>

          <div className="grid-3" style={{ marginTop: "1rem" }}>
            <SelectConOtro
              label="Técnica culinaria"
              searchable
              options={cats.TECNICA || []}
              value={form.tecnica_id}
              otroValue={form.tecnica_otro}
              onChangeValue={(id) => setForm((p) => ({ ...p, tecnica_id: id }))}
              onChangeOtro={(txt) => setForm((p) => ({ ...p, tecnica_otro: txt }))}
              errorId={errors.tecnica_id}
              errorOtro={errors.tecnica_otro}
            />

            <SelectConOtro
              label="Técnica culinaria local"
              searchable
              options={cats.TECNICA_LOCAL || []}
              value={form.tecnica_local_id}
              otroValue={form.tecnica_local_otro}
              onChangeValue={(id) => setForm((p) => ({ ...p, tecnica_local_id: id }))}
              onChangeOtro={(txt) => setForm((p) => ({ ...p, tecnica_local_otro: txt }))}
              errorId={errors.tecnica_local_id}
              errorOtro={errors.tecnica_local_otro}
            />

            <SelectConOtro
              label="Utensilio"
              searchable
              options={cats.UTENSILIO || []}
              value={form.utensilio_id}
              otroValue={form.utensilio_otro}
              onChangeValue={(id) => setForm((p) => ({ ...p, utensilio_id: id }))}
              onChangeOtro={(txt) => setForm((p) => ({ ...p, utensilio_otro: txt }))}
              errorId={errors.utensilio_id}
              errorOtro={errors.utensilio_otro}
            />

            <SelectConOtro
              label="Equipo"
              searchable
              options={cats.EQUIPO || []}
              value={form.equipo_id}
              otroValue={form.equipo_otro}
              onChangeValue={(id) => setForm((p) => ({ ...p, equipo_id: id }))}
              onChangeOtro={(txt) => setForm((p) => ({ ...p, equipo_otro: txt }))}
              errorId={errors.equipo_id}
              errorOtro={errors.equipo_otro}
            />

            <div className="field">
              <label>Tiempo (minutos)</label>
              <input
                type="number"
                placeholder="Ej. 25"
                className={errors.tiempo_minutos ? "input-error" : ""}
                value={form.tiempo_minutos}
                onChange={(e) => setForm((p) => ({ ...p, tiempo_minutos: e.target.value }))}
              />
              <FieldError error={errors.tiempo_minutos} />
            </div>

            <SelectConOtro
              label="¿Quién lo hace?"
              options={cats.RESPONSABLE_PASO || []}
              value={form.responsable_id}
              otroValue=""
              onChangeValue={(id) => setForm((p) => ({ ...p, responsable_id: id }))}
              onChangeOtro={() => {}}
              errorId={errors.responsable_id}
            />
          </div>

          <div className="grid-2" style={{ marginTop: "0.9rem" }}>
            <div className="field">
              <label>Gesto ritual / rezo / regla (opcional)</label>
              <input
                type="text"
                placeholder="Ej. Agradecer antes de encender el fogón"
                value={form.gesto_ritual}
                onChange={(e) => setForm((p) => ({ ...p, gesto_ritual: e.target.value }))}
              />
            </div>

            <div className="field">
              <label>Referencia de archivo de evidencia (opcional)</label>
              <input
                type="text"
                placeholder="Ej. paso03_fogon.webp"
                value={form.evidencia_archivo}
                onChange={(e) => setForm((p) => ({ ...p, evidencia_archivo: e.target.value }))}
              />
              <span className="field-hint">
                Luego de guardar el paso podrás adjuntar la foto/documento comprimido abajo.
              </span>
            </div>
          </div>

          <div className="actions-row" style={{ marginTop: "1rem" }}>
            <button type="submit" className="btn" disabled={saving}>
              {saving ? "Guardando..." : form.editId ? "Guardar cambios" : "+ Agregar paso"}
            </button>
            {form.editId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setForm(emptyPasoForm());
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
        <div className="card-header">
          <div>
            <h3 style={{ marginBottom: "0.15rem" }}>Pasos registrados ({ficha.pasos.length})</h3>
            <small style={{ color: "var(--muted)" }}>
              Las imágenes se comprimen a WebP/JPEG ligero (máx. 2 MB) y guardan solo metadata +
              miniatura en PostgreSQL; el archivo se resguarda local y sincroniza a Supabase al estar
              online.
            </small>
          </div>
          {(pendientesPg > 0 || offlineQueue.length > 0) && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={sincronizarConSupabase}>
              Sincronizar evidencias ({pendientesPg + offlineQueue.length})
            </button>
          )}
        </div>

        {syncMsg && <div className="alert-banner alert-warn">{syncMsg}</div>}

        {ficha.pasos.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Aún no hay pasos registrados en esta ficha.</p>
        ) : (
          ficha.pasos.map((paso, idx) => {
            const offlineDelPaso = offlineQueue.filter((q) => q.pasoId === paso.id);
            return (
              <div key={paso.id} className="item-card">
                <div className="item-card-head">
                  <div style={{ flex: 1 }}>
                    <strong>
                      Paso {paso.numero}: {paso.descripcion}
                    </strong>
                    <div style={{ fontSize: "0.86rem", color: "var(--muted)", marginTop: "0.2rem" }}>
                      Técnica: {paso.tecnica_valor || "—"}
                      {paso.tecnica_local_valor ? ` · Local: ${paso.tecnica_local_valor}` : ""} ·
                      Utensilio: {paso.utensilio_valor || "—"} · Equipo: {paso.equipo_valor || "—"} ·
                      Tiempo: {paso.tiempo_minutos ?? 0} min
                    </div>
                    {paso.ingredientes.length > 0 && (
                      <div style={{ fontSize: "0.82rem", color: "var(--accent)", marginTop: "0.2rem" }}>
                        Ingredientes:{" "}
                        {paso.ingredientes.map((i) => `#${i.numero} ${i.nombre_comun}`).join(", ")}
                      </div>
                    )}
                  </div>

                  <div className="actions-row">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={idx === 0}
                      onClick={() => moverPaso(idx, -1)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={idx === ficha.pasos.length - 1}
                      onClick={() => moverPaso(idx, 1)}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => cargarParaEditar(paso)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={async () => onUpdated(await api.duplicarPaso(ficha.id, paso.id))}
                    >
                      Duplicar
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={async () => onUpdated(await api.eliminarPaso(ficha.id, paso.id))}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                <div style={{ marginTop: "0.7rem" }}>
                  <label className="btn btn-secondary btn-sm" style={{ cursor: "pointer" }}>
                    + Adjuntar foto / documento ligero
                    <input
                      type="file"
                      accept="image/*,.pdf,.doc,.docx"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        const f = e.target.files?.[0] || null;
                        e.target.value = "";
                        manejarArchivoPaso(paso.id, f);
                      }}
                    />
                  </label>

                  {((paso.evidencias && paso.evidencias.length > 0) || offlineDelPaso.length > 0) && (
                    <div className="evidencia-grid">
                      {(paso.evidencias || []).map((ev) => (
                        <div key={ev.id} className="evidencia-card">
                          {ev.miniatura_data_url && (
                            <img
                              src={ev.miniatura_data_url}
                              alt={ev.nombre_archivo}
                              className="evidencia-thumb"
                            />
                          )}
                          <div>
                            <strong>{ev.nombre_archivo}</strong> ({(ev.tamano_bytes / 1024).toFixed(1)}{" "}
                            KB)
                            <div style={{ color: "var(--muted)" }}>
                              {ev.estado_sync === "SUBIDO_SUPABASE"
                                ? "Subido a Supabase"
                                : "Resguardo local (pendiente Supabase)"}
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={async () =>
                              onUpdated(await api.eliminarEvidencia(ficha.id, paso.id, ev.id))
                            }
                          >
                            ×
                          </button>
                        </div>
                      ))}

                      {offlineDelPaso.map((item) => (
                        <div key={item.id} className="evidencia-card">
                          {item.miniatura_data_url && (
                            <img
                              src={item.miniatura_data_url}
                              alt={item.nombre_archivo}
                              className="evidencia-thumb"
                            />
                          )}
                          <div>
                            <strong>{item.nombre_archivo}</strong> (IndexedDB local)
                            <div style={{ color: "var(--warn)" }}>En espera de conexión</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
