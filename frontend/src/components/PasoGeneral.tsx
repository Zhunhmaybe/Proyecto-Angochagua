import { useState } from "react";
import type { CatalogosData } from "../types";
import { FieldError, SelectConOtro } from "./CatalogoFields";

export interface GeneralFormState {
  fecha_registro: string;
  hora_registro: string;
  comunidad_id: number | null;
  latitud: string;
  longitud: string;
  altitud_msnm: string;

  informante_codigo: string;
  informante_nombre: string;
  rango_edad_id: number | null;
  sexo_id: number | null;
  rol_id: number | null;
  rol_otro: string;

  idioma_id: number | null;
  idioma_otro: string;
  anios_preparando: string;
  aprendio_de_id: number | null;
  relato_aprendizaje: string;

  plato_nombre: string;
  tipo_plato_id: number | null;
  tipo_plato_otro: string;
  nombre_local_plato: string;

  ocasion_id: number | null;
  ocasion_otro: string;
  frecuencia_id: number | null;
  motivo_abandono: string;
  tiempo_declarado_horas: string;
  quien_prepara_id: number | null;
  quien_prepara_otro: string;

  sig1: number | null;
  sig2: number | null;
  sig3: number | null;
  naturaleza_id: number | null;

  como_come_id: number | null;
  como_come_otro: string;
  como_sirve_id: number | null;
  como_sirve_otro: string;
  orden_servicio_id: number | null;
  orden_servicio_otro: string;
  comida_dia_id: number | null;
  comida_dia_otro: string;
}

interface Props {
  step: 1 | 2 | 3;
  form: GeneralFormState;
  catalogosData: CatalogosData;
  errors: Record<string, string>;
  onChange: (patch: Partial<GeneralFormState>) => void;
}

export function PasoGeneral({ step, form, catalogosData, errors, onChange }: Props) {
  const [gpsStatus, setGpsStatus] = useState<string>("");
  const cats = catalogosData.catalogos;

  const freqSeleccionada = (cats.FRECUENCIA || []).find((f) => f.id === form.frecuencia_id);
  const mostrarMotivoAbandono = freqSeleccionada?.valor === "Ya casi no se prepara";

  const tomarGpsNavegador = () => {
    if (!window.isSecureContext) {
      setGpsStatus(
        "La geolocalización automática requiere HTTPS (o localhost). Cuando esté desplegado en HTTPS funcionará automáticamente; por ahora ingrésala a mano."
      );
      return;
    }
    if (!navigator.geolocation) {
      setGpsStatus("Este navegador no soporta geolocalización.");
      return;
    }
    setGpsStatus("Consultando ubicación...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({
          latitud: pos.coords.latitude.toFixed(6),
          longitud: pos.coords.longitude.toFixed(6),
        });
        setGpsStatus("Coordenadas obtenidas desde el navegador.");
      },
      (err) => {
        setGpsStatus(`No se pudo obtener GPS automático (${err.message}). Puede ingresarlas a mano.`);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  if (step === 1) {
    return (
      <>
        <div className="card">
          <h3>A. Datos de registro y ubicación</h3>
          <div className="grid-3">
            <div className="field">
              <label>
                Fecha de registro <span className="req">*</span>
              </label>
              <input
                type="date"
                className={errors.fecha_registro ? "input-error" : ""}
                value={form.fecha_registro}
                onChange={(e) => onChange({ fecha_registro: e.target.value })}
              />
              <span className="field-hint">Se llena automático con la fecha actual (editable).</span>
              <FieldError error={errors.fecha_registro} />
            </div>

            <div className="field">
              <label>Hora de registro</label>
              <input
                type="time"
                step="1"
                className={errors.hora_registro ? "input-error" : ""}
                value={form.hora_registro}
                onChange={(e) => onChange({ hora_registro: e.target.value })}
              />
              <span className="field-hint">Hora de inicio de la ficha (editable).</span>
              <FieldError error={errors.hora_registro} />
            </div>

            <div className="field">
              <label>
                Comunidad <span className="req">*</span>
              </label>
              <select
                className={errors.comunidad_id ? "input-error" : ""}
                value={form.comunidad_id ?? ""}
                onChange={(e) =>
                  onChange({ comunidad_id: e.target.value ? Number(e.target.value) : null })
                }
              >
                <option value="">-- Seleccionar comunidad --</option>
                {catalogosData.comunidades.map((com) => (
                  <option key={com.id} value={com.id}>
                    {com.nombre}
                  </option>
                ))}
              </select>
              <FieldError error={errors.comunidad_id} />
            </div>

            <div className="field">
              <label>Altitud (m s.n.m.)</label>
              <input
                type="number"
                step="0.1"
                placeholder="Ej. 2920"
                className={errors.altitud_msnm ? "input-error" : ""}
                value={form.altitud_msnm}
                onChange={(e) => onChange({ altitud_msnm: e.target.value })}
              />
              <FieldError error={errors.altitud_msnm} />
            </div>
          </div>

          <div className="grid-3" style={{ marginTop: "1rem", alignItems: "end" }}>
            <div className="field">
              <label>Latitud GPS (opcional)</label>
              <input
                type="number"
                step="0.000001"
                placeholder="Ej. 0.246700"
                className={errors.latitud ? "input-error" : ""}
                value={form.latitud}
                onChange={(e) => onChange({ latitud: e.target.value })}
              />
              <FieldError error={errors.latitud} />
            </div>

            <div className="field">
              <label>Longitud GPS (opcional)</label>
              <input
                type="number"
                step="0.000001"
                placeholder="Ej. -78.084700"
                className={errors.longitud ? "input-error" : ""}
                value={form.longitud}
                onChange={(e) => onChange({ longitud: e.target.value })}
              />
              <FieldError error={errors.longitud} />
            </div>

            <div className="field">
              <button type="button" className="btn btn-secondary" onClick={tomarGpsNavegador}>
                Usar mi ubicación (GPS)
              </button>
              <small className="field-hint">
                {window.isSecureContext
                  ? "Contexto seguro activo (HTTPS / localhost): GPS automático habilitado."
                  : "En HTTP de red local el navegador bloquea el GPS; funcionará al subir en HTTPS."}
              </small>
              {gpsStatus && <small style={{ color: "var(--primary)", fontWeight: 600 }}>{gpsStatus}</small>}
            </div>
          </div>
        </div>

        <div className="card">
          <h3>B. Datos del informante (solo datos ficticios)</h3>
          <div className="grid-2">
            <div className="field">
              <label>
                Código del informante <span className="req">*</span>
              </label>
              <input
                type="text"
                placeholder="Ej. INF-01"
                className={errors.informante_id || errors.codigo ? "input-error" : ""}
                value={form.informante_codigo}
                onChange={(e) => onChange({ informante_codigo: e.target.value })}
              />
              <FieldError error={errors.informante_id || errors.codigo} />
            </div>

            <div className="field">
              <label>Nombre ficticio del informante</label>
              <input
                type="text"
                placeholder="Ej. Rosa Pillajo (Ficticio)"
                value={form.informante_nombre}
                onChange={(e) => onChange({ informante_nombre: e.target.value })}
              />
            </div>

            <SelectConOtro
              label="Rango de edad"
              options={cats.RANGO_EDAD || []}
              value={form.rango_edad_id}
              otroValue=""
              onChangeValue={(id) => onChange({ rango_edad_id: id })}
              onChangeOtro={() => {}}
              errorId={errors.rango_edad_id}
            />

            <SelectConOtro
              label="Sexo"
              options={cats.SEXO || []}
              value={form.sexo_id}
              otroValue=""
              onChangeValue={(id) => onChange({ sexo_id: id })}
              onChangeOtro={() => {}}
              errorId={errors.sexo_id}
            />

            <SelectConOtro
              label="Rol en la comunidad"
              options={cats.ROL || []}
              value={form.rol_id}
              otroValue={form.rol_otro}
              onChangeValue={(id) => onChange({ rol_id: id })}
              onChangeOtro={(txt) => onChange({ rol_otro: txt })}
              errorId={errors.rol_id}
              errorOtro={errors.rol_otro}
            />

            <SelectConOtro
              label="Idioma de la entrevista"
              options={cats.IDIOMA || []}
              value={form.idioma_id}
              otroValue={form.idioma_otro}
              onChangeValue={(id) => onChange({ idioma_id: id })}
              onChangeOtro={(txt) => onChange({ idioma_otro: txt })}
              errorId={errors.idioma_id}
              errorOtro={errors.idioma_otro}
            />

            <div className="field">
              <label>Años preparando este plato</label>
              <input
                type="number"
                min={0}
                max={100}
                className={errors.anios_preparando ? "input-error" : ""}
                value={form.anios_preparando}
                onChange={(e) => onChange({ anios_preparando: e.target.value })}
              />
              <FieldError error={errors.anios_preparando} />
            </div>

            <SelectConOtro
              label="¿De quién aprendió a prepararlo?"
              options={cats.APRENDIO_DE || []}
              value={form.aprendio_de_id}
              otroValue=""
              onChangeValue={(id) => onChange({ aprendio_de_id: id })}
              onChangeOtro={() => {}}
              errorId={errors.aprendio_de_id}
            />
          </div>

          <div className="field" style={{ marginTop: "1rem" }}>
            <label>Relato o detalle de cómo aprendió (opcional)</label>
            <textarea
              placeholder="Describa brevemente el contexto de aprendizaje..."
              value={form.relato_aprendizaje}
              onChange={(e) => onChange({ relato_aprendizaje: e.target.value })}
            />
          </div>
        </div>
      </>
    );
  }

  if (step === 2) {
    return (
      <div className="card">
        <h3>C. Identificación y contexto del plato</h3>
        <div className="grid-2">
          <div className="field">
            <label>
              Nombre común del plato <span className="req">*</span>
            </label>
            <input
              type="text"
              placeholder="Ej. Caldo de gallina tradicional"
              className={errors.plato_id || errors.nombre_comun ? "input-error" : ""}
              value={form.plato_nombre}
              onChange={(e) => onChange({ plato_nombre: e.target.value })}
            />
            <FieldError error={errors.plato_id || errors.nombre_comun} />
          </div>

          <div className="field">
            <label>Nombre en kichwa / lengua local</label>
            <input
              type="text"
              placeholder="Ej. Atallpa hilli"
              value={form.nombre_local_plato}
              onChange={(e) => onChange({ nombre_local_plato: e.target.value })}
            />
          </div>

          <SelectConOtro
            label="Tipo de plato"
            options={cats.TIPO_PLATO || []}
            value={form.tipo_plato_id}
            otroValue={form.tipo_plato_otro}
            onChangeValue={(id) => onChange({ tipo_plato_id: id })}
            onChangeOtro={(txt) => onChange({ tipo_plato_otro: txt })}
            errorId={errors.tipo_plato_id}
            errorOtro={errors.tipo_plato_otro}
          />

          <SelectConOtro
            label="Ocasión principal en que se prepara"
            required
            searchable
            options={cats.OCASION || []}
            value={form.ocasion_id}
            otroValue={form.ocasion_otro}
            onChangeValue={(id) => onChange({ ocasion_id: id })}
            onChangeOtro={(txt) => onChange({ ocasion_otro: txt })}
            errorId={errors.ocasion_id}
            errorOtro={errors.ocasion_otro}
          />

          <SelectConOtro
            label="Frecuencia de preparación"
            required
            options={cats.FRECUENCIA || []}
            value={form.frecuencia_id}
            otroValue=""
            onChangeValue={(id) => {
              const elegido = (cats.FRECUENCIA || []).find((f) => f.id === id);
              onChange({
                frecuencia_id: id,
                motivo_abandono:
                  elegido?.valor === "Ya casi no se prepara" ? form.motivo_abandono : "",
              });
            }}
            onChangeOtro={() => {}}
            errorId={errors.frecuencia_id}
          />

          <div className="field">
            <label>Tiempo total declarado (horas)</label>
            <input
              type="number"
              step="0.25"
              min="0.1"
              placeholder="Ej. 2.5"
              className={errors.tiempo_declarado_horas ? "input-error" : ""}
              value={form.tiempo_declarado_horas}
              onChange={(e) => onChange({ tiempo_declarado_horas: e.target.value })}
            />
            <FieldError error={errors.tiempo_declarado_horas} />
          </div>

          <SelectConOtro
            label="¿Quién lo prepara actualmente?"
            searchable
            options={cats.QUIEN_PREPARA || []}
            value={form.quien_prepara_id}
            otroValue={form.quien_prepara_otro}
            onChangeValue={(id) => onChange({ quien_prepara_id: id })}
            onChangeOtro={(txt) => onChange({ quien_prepara_otro: txt })}
            errorId={errors.quien_prepara_id}
            errorOtro={errors.quien_prepara_otro}
          />
        </div>

        {mostrarMotivoAbandono && (
          <div className="otro-box" style={{ marginTop: "1rem" }}>
            <div className="field">
              <label>
                Explique por qué «Ya casi no se prepara» <span className="req">*</span>
              </label>
              <textarea
                className={errors.motivo_abandono ? "input-error" : ""}
                placeholder="Motivo de pérdida o disminución de la preparación..."
                value={form.motivo_abandono}
                onChange={(e) => onChange({ motivo_abandono: e.target.value })}
              />
              <FieldError error={errors.motivo_abandono} />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="card">
        <h3>D. Significado cultural y naturaleza del plato</h3>
        <FieldError error={errors.significados} />
        <div className="grid-2" style={{ marginTop: "0.5rem" }}>
          <SelectConOtro
            label="Significado principal (1)"
            required
            options={cats.SIGNIFICADO || []}
            value={form.sig1}
            otroValue=""
            onChangeValue={(id) => onChange({ sig1: id })}
            onChangeOtro={() => {}}
            errorId={errors.significados}
          />

          <SelectConOtro
            label="Segundo significado (opcional)"
            options={(cats.SIGNIFICADO || []).filter((s) => s.id !== form.sig1)}
            value={form.sig2}
            otroValue=""
            onChangeValue={(id) => onChange({ sig2: id })}
            onChangeOtro={() => {}}
          />

          <SelectConOtro
            label="Tercer significado (opcional)"
            options={(cats.SIGNIFICADO || []).filter(
              (s) => s.id !== form.sig1 && s.id !== form.sig2
            )}
            value={form.sig3}
            otroValue=""
            onChangeValue={(id) => onChange({ sig3: id })}
            onChangeOtro={() => {}}
          />

          <SelectConOtro
            label="Naturaleza térmica (Caliente / Fresco)"
            options={cats.VALOR_TERMICO || []}
            value={form.naturaleza_id}
            otroValue=""
            onChangeValue={(id) => onChange({ naturaleza_id: id })}
            onChangeOtro={() => {}}
            errorId={errors.naturaleza_id}
          />
        </div>
      </div>

      <div className="card">
        <h3>E. Servicio y hospitalidad</h3>
        <div className="grid-2">
          <SelectConOtro
            label="¿Cómo se come?"
            searchable
            options={cats.COMO_COME || []}
            value={form.como_come_id}
            otroValue={form.como_come_otro}
            onChangeValue={(id) => onChange({ como_come_id: id })}
            onChangeOtro={(txt) => onChange({ como_come_otro: txt })}
            errorId={errors.como_come_id}
            errorOtro={errors.como_come_otro}
          />

          <SelectConOtro
            label="¿Cómo se sirve?"
            options={cats.COMO_SIRVE || []}
            value={form.como_sirve_id}
            otroValue={form.como_sirve_otro}
            onChangeValue={(id) => onChange({ como_sirve_id: id })}
            onChangeOtro={(txt) => onChange({ como_sirve_otro: txt })}
            errorId={errors.como_sirve_id}
            errorOtro={errors.como_sirve_otro}
          />

          <SelectConOtro
            label="¿A quién se sirve primero?"
            options={cats.ORDEN_SERVICIO || []}
            value={form.orden_servicio_id}
            otroValue={form.orden_servicio_otro}
            onChangeValue={(id) => onChange({ orden_servicio_id: id })}
            onChangeOtro={(txt) => onChange({ orden_servicio_otro: txt })}
            errorId={errors.orden_servicio_id}
            errorOtro={errors.orden_servicio_otro}
          />

          <SelectConOtro
            label="¿En qué comida del día?"
            searchable
            options={cats.COMIDA_DIA || []}
            value={form.comida_dia_id}
            otroValue={form.comida_dia_otro}
            onChangeValue={(id) => onChange({ comida_dia_id: id })}
            onChangeOtro={(txt) => onChange({ comida_dia_otro: txt })}
            errorId={errors.comida_dia_id}
            errorOtro={errors.comida_dia_otro}
          />
        </div>
      </div>
    </>
  );
}
