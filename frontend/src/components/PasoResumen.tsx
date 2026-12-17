import type { FichaCompleta } from "../types";

interface Props {
  ficha: FichaCompleta;
  completionErrors: Array<{ field: string; message: string; step?: number }>;
  submitting: boolean;
  onCompletar: () => void;
  onGoStep: (step: 1 | 2 | 3 | 4 | 5 | 6) => void;
}

export function PasoResumen({
  ficha,
  completionErrors,
  submitting,
  onCompletar,
  onGoStep,
}: Props) {
  const r = ficha.resumen;

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 style={{ marginBottom: "0.2rem" }}>Resumen calculado de la ficha (4_Resumen)</h3>
          <small style={{ color: "var(--muted)" }}>
            Calculado automáticamente desde PostgreSQL (vista <code>v_ficha_resumen</code>)
          </small>
        </div>
        <span className={`badge ${ficha.estado === "COMPLETA" ? "badge-complete" : "badge-draft"}`}>
          {ficha.estado}
        </span>
      </div>

      {completionErrors.length > 0 && (
        <div className="alert-banner alert-danger">
          <strong>Faltan datos obligatorios para completar la ficha:</strong>
          <ul style={{ margin: "0.45rem 0 0", paddingLeft: "1.2rem" }}>
            {completionErrors.map((err, i) => (
              <li key={i} style={{ marginBottom: "0.35rem" }}>
                {err.message}{" "}
                {err.step && err.step <= 5 && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ marginLeft: "0.4rem" }}
                    onClick={() => onGoStep(err.step as 1 | 2 | 3 | 4 | 5)}
                  >
                    Ir al Paso {err.step} →
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {r ? (
        <>
          <div className="summary-grid">
            <div className="kpi-box">
              <span>Plato</span>
              <strong style={{ fontSize: "1.05rem" }}>{r.plato || "Sin definir"}</strong>
            </div>
            <div className="kpi-box">
              <span>Comunidad</span>
              <strong style={{ fontSize: "1.05rem" }}>{r.comunidad || "Sin definir"}</strong>
            </div>
            <div className="kpi-box">
              <span>Significado principal</span>
              <strong style={{ fontSize: "1.05rem" }}>
                {r.significado_principal || "Sin definir"}
              </strong>
            </div>
            <div className="kpi-box">
              <span>Total ingredientes / Indispensables</span>
              <strong>
                {r.total_ingredientes} / {r.ingredientes_indispensables}
              </strong>
            </div>
            <div className="kpi-box">
              <span>Pasos registrados</span>
              <strong>{r.total_pasos}</strong>
            </div>
            <div className="kpi-box">
              <span>Tiempo calculado (pasos)</span>
              <strong>{Number(r.tiempo_calculado_horas).toFixed(2)} h</strong>
            </div>
            <div className="kpi-box">
              <span>Tiempo declarado (Sección C)</span>
              <strong>
                {r.tiempo_declarado_horas !== null
                  ? `${Number(r.tiempo_declarado_horas).toFixed(2)} h`
                  : "—"}
              </strong>
            </div>
          </div>

          <h4>Conteo de ingredientes por disponibilidad</h4>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Abundante</th>
                  <th>Suficiente</th>
                  <th>Escasa</th>
                  <th>Muy escasa / en riesgo</th>
                  <th>Ya no se encuentra</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{r.disp_abundante}</td>
                  <td>{r.disp_suficiente}</td>
                  <td>{r.disp_escasa}</td>
                  <td>{r.disp_muy_escasa}</td>
                  <td>{r.disp_no_se_encuentra}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p>Cargando resumen...</p>
      )}

      <div className="actions-row" style={{ marginTop: "1.25rem" }}>
        {ficha.estado !== "COMPLETA" && (
          <button
            type="button"
            className="btn btn-success"
            disabled={submitting}
            onClick={onCompletar}
          >
            {submitting ? "Validando..." : "Marcar ficha como COMPLETA"}
          </button>
        )}
        <button type="button" className="btn btn-secondary" onClick={() => onGoStep(4)}>
          Revisar ingredientes
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => onGoStep(5)}>
          Revisar pasos
        </button>
      </div>
    </div>
  );
}
