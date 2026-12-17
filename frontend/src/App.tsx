import { useCallback, useEffect, useMemo, useState } from "react";
import { api, ApiFieldError } from "./api";
import type { CatalogosData, FichaCompleta, FichaListItem } from "./types";
import { PasoGeneral, type GeneralFormState } from "./components/PasoGeneral";
import { PasoIngredientes } from "./components/PasoIngredientes";
import { PasoPreparacionView } from "./components/PasoPreparacion";
import { PasoResumen } from "./components/PasoResumen";

type StepNum = 1 | 2 | 3 | 4 | 5 | 6;
type ThemeMode = "day" | "night";

const STEPS = [
  { num: 1 as const, label: "1. Registro e informante" },
  { num: 2 as const, label: "2. Plato y frecuencia" },
  { num: 3 as const, label: "3. Significado y servicio" },
  { num: 4 as const, label: "4. Ingredientes" },
  { num: 5 as const, label: "5. Preparación" },
  { num: 6 as const, label: "6. Resumen" },
];

const FIELD_TO_STEP: Record<string, StepNum> = {
  fecha_registro: 1,
  hora_registro: 1,
  comunidad_id: 1,
  latitud: 1,
  longitud: 1,
  altitud_msnm: 1,
  informante_id: 1,
  informante_codigo: 1,
  codigo: 1,
  rango_edad_id: 1,
  sexo_id: 1,
  rol_id: 1,
  rol_otro: 1,
  idioma_id: 1,
  idioma_otro: 1,
  anios_preparando: 1,
  aprendio_de_id: 1,
  plato_id: 2,
  nombre_comun: 2,
  tipo_plato_id: 2,
  tipo_plato_otro: 2,
  ocasion_id: 2,
  ocasion_otro: 2,
  frecuencia_id: 2,
  motivo_abandono: 2,
  tiempo_declarado_horas: 2,
  quien_prepara_id: 2,
  quien_prepara_otro: 2,
  significados: 3,
  naturaleza_id: 3,
  como_come_id: 3,
  como_come_otro: 3,
  como_sirve_id: 3,
  como_sirve_otro: 3,
  orden_servicio_id: 3,
  orden_servicio_otro: 3,
  comida_dia_id: 3,
  comida_dia_otro: 3,
  ingredientes: 4,
  pasos: 5,
};

function currentLocalDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function currentLocalTime(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function fichaToGeneralForm(f: FichaCompleta): GeneralFormState {
  const getSig = (orden: number) =>
    f.significados.find((s) => s.orden === orden)?.significado_id ?? null;

  return {
    fecha_registro: f.fecha_registro || currentLocalDate(),
    hora_registro: f.hora_registro || currentLocalTime(),
    comunidad_id: f.comunidad_id,
    latitud: f.latitud !== null ? String(f.latitud) : "",
    longitud: f.longitud !== null ? String(f.longitud) : "",
    altitud_msnm: f.altitud_msnm !== null ? String(f.altitud_msnm) : "",
    informante_codigo: f.informante?.codigo || "",
    informante_nombre: f.informante?.nombre || "",
    rango_edad_id: f.informante?.rango_edad_id ?? null,
    sexo_id: f.informante?.sexo_id ?? null,
    rol_id: f.informante?.rol_id ?? null,
    rol_otro: f.informante?.rol_otro || "",
    idioma_id: f.idioma_id,
    idioma_otro: f.idioma_otro || "",
    anios_preparando: f.anios_preparando !== null ? String(f.anios_preparando) : "",
    aprendio_de_id: f.aprendio_de_id,
    relato_aprendizaje: f.relato_aprendizaje || "",
    plato_nombre: f.plato?.nombre_comun || "",
    tipo_plato_id: f.plato?.tipo_plato_id ?? null,
    tipo_plato_otro: f.plato?.tipo_plato_otro || "",
    nombre_local_plato: f.nombre_local_plato || "",
    ocasion_id: f.ocasion_id,
    ocasion_otro: f.ocasion_otro || "",
    frecuencia_id: f.frecuencia_id,
    motivo_abandono: f.motivo_abandono || "",
    tiempo_declarado_horas:
      f.tiempo_declarado_horas !== null ? String(f.tiempo_declarado_horas) : "",
    quien_prepara_id: f.quien_prepara_id,
    quien_prepara_otro: f.quien_prepara_otro || "",
    sig1: getSig(1),
    sig2: getSig(2),
    sig3: getSig(3),
    naturaleza_id: f.naturaleza_id,
    como_come_id: f.como_come_id,
    como_come_otro: f.como_come_otro || "",
    como_sirve_id: f.como_sirve_id,
    como_sirve_otro: f.como_sirve_otro || "",
    orden_servicio_id: f.orden_servicio_id,
    orden_servicio_otro: f.orden_servicio_otro || "",
    comida_dia_id: f.comida_dia_id,
    comida_dia_otro: f.comida_dia_otro || "",
  };
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem("fichas_theme");
    return saved === "night" ? "night" : "day";
  });

  const [catalogosData, setCatalogosData] = useState<CatalogosData | null>(null);
  const [loadError, setLoadError] = useState<string>("");
  const [fichas, setFichas] = useState<FichaListItem[]>([]);
  const [filtroEstado, setFiltroEstado] = useState<string>("");
  const [filtroTexto, setFiltroTexto] = useState<string>("");
  const [nuevoCodigo, setNuevoCodigo] = useState<string>("");
  const [createError, setCreateError] = useState<string>("");

  const [fichaActual, setFichaActual] = useState<FichaCompleta | null>(null);
  const [generalForm, setGeneralForm] = useState<GeneralFormState | null>(null);
  const [step, setStep] = useState<StepNum>(1);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [bannerMsg, setBannerMsg] = useState<{ type: "ok" | "danger"; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [completionErrors, setCompletionErrors] = useState<
    Array<{ field: string; message: string; step?: number }>
  >([]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("fichas_theme", theme);
  }, [theme]);

  const cargarListado = useCallback(async () => {
    try {
      const lista = await api.listarFichas(filtroEstado || undefined, filtroTexto);
      setFichas(lista);
    } catch {
      // Se informa arriba si la API falla al iniciar
    }
  }, [filtroEstado, filtroTexto]);

  useEffect(() => {
    api
      .getCatalogos()
      .then(setCatalogosData)
      .catch((err) =>
        setLoadError(
          err instanceof Error
            ? `No se pudo conectar con la API (${err.message}). Verifica que uvicorn esté corriendo en el puerto 8000.`
            : "No se pudo conectar con la API."
        )
      );
  }, []);

  useEffect(() => {
    cargarListado();
  }, [cargarListado]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [dirty]);

  const stepsWithErrors = useMemo(() => {
    const set = new Set<StepNum>();
    for (const field of Object.keys(fieldErrors)) {
      const st = FIELD_TO_STEP[field];
      if (st) set.add(st);
    }
    for (const item of completionErrors) {
      if (item.step) set.add(item.step as StepNum);
    }
    return set;
  }, [fieldErrors, completionErrors]);

  const scrollToFirstError = () => {
    setTimeout(() => {
      const el = document.querySelector(".input-error, .field-error");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 80);
  };

  const abrirFicha = async (id: string) => {
    const data = await api.getFicha(id);
    setFichaActual(data);
    setGeneralForm(fichaToGeneralForm(data));
    setStep(1);
    setDirty(false);
    setFieldErrors({});
    setCompletionErrors([]);
    setBannerMsg(null);
  };

  const crearNuevaFicha = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError("");
    try {
      const creada = await api.crearFicha(nuevoCodigo);
      setNuevoCodigo("");
      await cargarListado();
      await abrirFicha(creada.id);
    } catch (err) {
      if (err instanceof ApiFieldError) {
        setCreateError(err.message);
      } else {
        setCreateError("No se pudo crear la ficha.");
      }
    }
  };

  const guardarGenerales = async (): Promise<boolean> => {
    if (!fichaActual || !generalForm) return true;
    setSaving(true);
    setFieldErrors({});
    setBannerMsg(null);

    const significados = [
      generalForm.sig1 ? { orden: 1, significado_id: generalForm.sig1 } : null,
      generalForm.sig2 ? { orden: 2, significado_id: generalForm.sig2 } : null,
      generalForm.sig3 ? { orden: 3, significado_id: generalForm.sig3 } : null,
    ].filter((x): x is { orden: number; significado_id: number } => x !== null);

    const payload = {
      fecha_registro: generalForm.fecha_registro || null,
      hora_registro: generalForm.hora_registro || null,
      comunidad_id: generalForm.comunidad_id,
      latitud: generalForm.latitud.trim() ? Number(generalForm.latitud) : null,
      longitud: generalForm.longitud.trim() ? Number(generalForm.longitud) : null,
      altitud_msnm: generalForm.altitud_msnm.trim() ? Number(generalForm.altitud_msnm) : null,
      informante: generalForm.informante_codigo.trim()
        ? {
            id: fichaActual.informante?.id ?? null,
            codigo: generalForm.informante_codigo.trim(),
            nombre: generalForm.informante_nombre.trim() || null,
            rango_edad_id: generalForm.rango_edad_id,
            sexo_id: generalForm.sexo_id,
            rol_id: generalForm.rol_id,
            rol_otro: generalForm.rol_otro.trim() || null,
          }
        : null,
      idioma_id: generalForm.idioma_id,
      idioma_otro: generalForm.idioma_otro.trim() || null,
      anios_preparando: generalForm.anios_preparando.trim()
        ? Number(generalForm.anios_preparando)
        : null,
      aprendio_de_id: generalForm.aprendio_de_id,
      relato_aprendizaje: generalForm.relato_aprendizaje.trim() || null,
      plato: generalForm.plato_nombre.trim()
        ? {
            id: fichaActual.plato?.id ?? null,
            nombre_comun: generalForm.plato_nombre.trim(),
            tipo_plato_id: generalForm.tipo_plato_id,
            tipo_plato_otro: generalForm.tipo_plato_otro.trim() || null,
          }
        : null,
      nombre_local_plato: generalForm.nombre_local_plato.trim() || null,
      ocasion_id: generalForm.ocasion_id,
      ocasion_otro: generalForm.ocasion_otro.trim() || null,
      frecuencia_id: generalForm.frecuencia_id,
      motivo_abandono: generalForm.motivo_abandono.trim() || null,
      tiempo_declarado_horas: generalForm.tiempo_declarado_horas.trim()
        ? Number(generalForm.tiempo_declarado_horas)
        : null,
      quien_prepara_id: generalForm.quien_prepara_id,
      quien_prepara_otro: generalForm.quien_prepara_otro.trim() || null,
      naturaleza_id: generalForm.naturaleza_id,
      como_come_id: generalForm.como_come_id,
      como_come_otro: generalForm.como_come_otro.trim() || null,
      como_sirve_id: generalForm.como_sirve_id,
      como_sirve_otro: generalForm.como_sirve_otro.trim() || null,
      orden_servicio_id: generalForm.orden_servicio_id,
      orden_servicio_otro: generalForm.orden_servicio_otro.trim() || null,
      comida_dia_id: generalForm.comida_dia_id,
      comida_dia_otro: generalForm.comida_dia_otro.trim() || null,
      significados,
    };

    try {
      const updated = await api.guardarDatosGenerales(fichaActual.id, payload);
      setFichaActual(updated);
      setGeneralForm(fichaToGeneralForm(updated));
      setDirty(false);
      setCompletionErrors([]);
      setBannerMsg({ type: "ok", text: "Borrador guardado correctamente en PostgreSQL." });
      return true;
    } catch (err) {
      if (err instanceof ApiFieldError) {
        setFieldErrors(err.fieldErrors);
        const firstStep = err.errorList
          .map((e) => FIELD_TO_STEP[e.field])
          .find((s): s is StepNum => s !== undefined);
        if (firstStep && firstStep !== step) {
          setStep(firstStep);
        }
        setBannerMsg({
          type: "danger",
          text: "Revisa los campos obligatorios o inválidos marcados en rojo.",
        });
        scrollToFirstError();
      } else {
        setBannerMsg({ type: "danger", text: "Error al guardar los datos generales." });
      }
      return false;
    } finally {
      setSaving(false);
    }
  };

  const cambiarPaso = async (target: StepNum) => {
    if (dirty && step <= 3) {
      const ok = await guardarGenerales();
      if (!ok) return;
    }
    setStep(target);
  };

  const completarFicha = async () => {
    if (!fichaActual) return;
    if (dirty && step <= 3) {
      const ok = await guardarGenerales();
      if (!ok) return;
    }
    setSaving(true);
    setCompletionErrors([]);
    try {
      const updated = await api.completarFicha(fichaActual.id);
      setFichaActual(updated);
      setFieldErrors({});
      setBannerMsg({ type: "ok", text: "La ficha quedó marcada como COMPLETA." });
      await cargarListado();
    } catch (err) {
      if (err instanceof ApiFieldError) {
        const enriched = err.errorList.map((item) => ({
          ...item,
          step: FIELD_TO_STEP[item.field],
        }));
        setCompletionErrors(enriched);
        setFieldErrors(err.fieldErrors);

        const targetSteps = enriched
          .map((e) => e.step)
          .filter((s): s is StepNum => s !== undefined && s <= 5);
        if (targetSteps.length > 0) {
          const firstMissing = Math.min(...targetSteps) as StepNum;
          setStep(firstMissing);
          setBannerMsg({
            type: "danger",
            text: `Faltan campos obligatorios (paso${targetSteps.length > 1 ? "s" : ""} ${[
              ...new Set(targetSteps),
            ]
              .sort()
              .join(", ")}). Te redirigimos al Paso ${firstMissing} para completarlos.`,
          });
          scrollToFirstError();
        }
      }
    } finally {
      setSaving(false);
    }
  };

  const volverAlListado = async () => {
    if (dirty && !window.confirm("Tienes cambios sin guardar. ¿Seguro que deseas salir?")) {
      return;
    }
    setFichaActual(null);
    setGeneralForm(null);
    setDirty(false);
    setFieldErrors({});
    setCompletionErrors([]);
    await cargarListado();
  };

  if (loadError) {
    return (
      <div className="container">
        <div className="alert-banner alert-danger">{loadError}</div>
      </div>
    );
  }

  if (!catalogosData) {
    return (
      <div className="container">
        <div className="card">Cargando catálogos desde PostgreSQL...</div>
      </div>
    );
  }

  return (
    <>
      <header className="topbar">
        <div>
          <h1>Plataforma de Saberes Ancestrales · Fichas de Campo</h1>
        </div>

        <div className="actions-row">
          <button
            type="button"
            className="btn-theme"
            onClick={() => setTheme((prev) => (prev === "day" ? "night" : "day"))}
            title="Cambiar entre modo día y modo noche"
          >
            {theme === "day" ? "🌙 Modo Noche" : "☀️ Modo Día"}
          </button>

          {fichaActual && (
            <>
              <span
                className={`badge ${
                  fichaActual.estado === "COMPLETA" ? "badge-complete" : "badge-draft"
                }`}
              >
                {fichaActual.codigo} · {fichaActual.estado}
              </span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={volverAlListado}>
                ← Volver al listado
              </button>
            </>
          )}
        </div>
      </header>

      <main className="container">
        {!fichaActual || !generalForm ? (
          <>
            <div className="card">
              <h2>Crear nueva ficha</h2>
              <form onSubmit={crearNuevaFicha} className="actions-row">
                <div style={{ minWidth: "240px", flex: 1 }}>
                  <input
                    type="text"
                    placeholder="Código de ficha (ej. ANG-002)"
                    value={nuevoCodigo}
                    onChange={(e) => setNuevoCodigo(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn">
                  + Crear borrador
                </button>
              </form>
              <span className="field-hint">
                La fecha y hora actuales se asignarán automáticamente al crear la ficha (editables
                en el Paso 1).
              </span>
              {createError && <p className="field-error">{createError}</p>}
            </div>

            <div className="card">
              <div className="card-header">
                <h2>Fichas registradas</h2>
                <div className="actions-row">
                  <select
                    value={filtroEstado}
                    onChange={(e) => setFiltroEstado(e.target.value)}
                    style={{ width: "auto" }}
                  >
                    <option value="">Todos los estados</option>
                    <option value="BORRADOR">Borrador</option>
                    <option value="COMPLETA">Completa</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Buscar código, plato o comunidad..."
                    value={filtroTexto}
                    onChange={(e) => setFiltroTexto(e.target.value)}
                    style={{ width: "240px" }}
                  />
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Plato</th>
                      <th>Comunidad</th>
                      <th>Fecha</th>
                      <th>Ingredientes / Pasos</th>
                      <th>Estado</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fichas.length === 0 ? (
                      <tr>
                        <td colSpan={7} style={{ color: "var(--muted)" }}>
                          No hay fichas que coincidan con el filtro.
                        </td>
                      </tr>
                    ) : (
                      fichas.map((f) => (
                        <tr key={f.id}>
                          <td>
                            <strong>{f.codigo}</strong>
                          </td>
                          <td>{f.plato || "—"}</td>
                          <td>{f.comunidad || "—"}</td>
                          <td>{f.fecha_registro || "—"}</td>
                          <td>
                            {f.total_ingredientes} ing. / {f.total_pasos} pasos
                          </td>
                          <td>
                            <span
                              className={`badge ${
                                f.estado === "COMPLETA" ? "badge-complete" : "badge-draft"
                              }`}
                            >
                              {f.estado}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => abrirFicha(f.id)}
                            >
                              {f.estado === "BORRADOR" ? "Retomar / Editar" : "Consultar / Editar"}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <>
            <nav className="stepper" aria-label="Pasos de la ficha">
              {STEPS.map((s) => {
                const hasError = stepsWithErrors.has(s.num);
                return (
                  <button
                    key={s.num}
                    type="button"
                    className={`step-btn ${step === s.num ? "active" : ""} ${
                      hasError ? "has-error" : ""
                    }`}
                    onClick={() => cambiarPaso(s.num)}
                  >
                    <strong>
                      <span>Paso {s.num}</span>
                      {hasError && <span className="badge badge-error">Falta!</span>}
                    </strong>
                    <span>{s.label.replace(/^\d+\.\s*/, "")}</span>
                  </button>
                );
              })}
            </nav>

            {bannerMsg && (
              <div
                className={`alert-banner ${
                  bannerMsg.type === "ok" ? "alert-ok" : "alert-danger"
                }`}
              >
                {bannerMsg.text}
                {completionErrors.length > 0 && step !== 6 && (
                  <div className="actions-row" style={{ marginTop: "0.5rem" }}>
                    {[...new Set(completionErrors.map((e) => e.step).filter(Boolean))]
                      .sort()
                      .map((st) => (
                        <button
                          key={st}
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => cambiarPaso(st as StepNum)}
                        >
                          Revisar Paso {st}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            )}

            {dirty && step <= 3 && (
              <div className="alert-banner alert-warn">
                Tienes cambios sin guardar en esta sección. Pulsa «Guardar borrador» o avanza de paso
                para guardarlos.
              </div>
            )}

            {step <= 3 && (
              <>
                <PasoGeneral
                  step={step as 1 | 2 | 3}
                  form={generalForm}
                  catalogosData={catalogosData}
                  errors={fieldErrors}
                  onChange={(patch) => {
                    setGeneralForm((prev) => (prev ? { ...prev, ...patch } : prev));
                    setDirty(true);
                  }}
                />
                <div className="actions-row" style={{ justifyContent: "space-between" }}>
                  <div className="actions-row">
                    {step > 1 && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => cambiarPaso((step - 1) as 1 | 2)}
                      >
                        ← Anterior
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled={saving}
                      onClick={guardarGenerales}
                    >
                      {saving ? "Guardando..." : "Guardar borrador"}
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn"
                    disabled={saving}
                    onClick={() => cambiarPaso((step + 1) as 2 | 3 | 4)}
                  >
                    Guardar y continuar →
                  </button>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <PasoIngredientes
                  ficha={fichaActual}
                  catalogosData={catalogosData}
                  onUpdated={(updated) => setFichaActual(updated)}
                />
                <div className="actions-row" style={{ justifyContent: "space-between" }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => cambiarPaso(3)}
                  >
                    ← Anterior
                  </button>
                  <button type="button" className="btn" onClick={() => cambiarPaso(5)}>
                    Continuar a Preparación →
                  </button>
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <PasoPreparacionView
                  ficha={fichaActual}
                  catalogosData={catalogosData}
                  onUpdated={(updated) => setFichaActual(updated)}
                />
                <div className="actions-row" style={{ justifyContent: "space-between" }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => cambiarPaso(4)}
                  >
                    ← Anterior
                  </button>
                  <button type="button" className="btn" onClick={() => cambiarPaso(6)}>
                    Ver Resumen →
                  </button>
                </div>
              </>
            )}

            {step === 6 && (
              <PasoResumen
                ficha={fichaActual}
                completionErrors={completionErrors}
                submitting={saving}
                onCompletar={completarFicha}
                onGoStep={(s) => cambiarPaso(s)}
              />
            )}
          </>
        )}
      </main>
    </>
  );
}

export default App;
