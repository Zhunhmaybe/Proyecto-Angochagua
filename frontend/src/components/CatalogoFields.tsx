import { useEffect, useMemo, useRef, useState } from "react";
import type { CatalogoOpcion } from "../types";

export function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="field-error" role="alert">
      {error}
    </p>
  );
}

interface SearchableSelectProps {
  id?: string;
  options: Array<{ id: number; label: string }>;
  value: number | null;
  onChange: (id: number | null) => void;
  placeholder?: string;
  hasError?: boolean;
}

export function SearchableSelect({
  id,
  options,
  value,
  onChange,
  placeholder = "Buscar o seleccionar...",
  hasError = false,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => options.find((opt) => opt.id === value) ?? null,
    [options, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  const selectOption = (optId: number | null) => {
    onChange(optId);
    setQuery("");
    setOpen(false);
  };

  return (
    <div className="searchable-select" ref={containerRef}>
      <div className={`searchable-control ${hasError ? "input-error" : ""}`}>
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          placeholder={selected ? selected.label : placeholder}
          value={open ? query : selected?.label || ""}
          onFocus={() => {
            setQuery("");
            setOpen(true);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActiveIndex((prev) => Math.min(prev + 1, Math.max(0, filtered.length - 1)));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIndex((prev) => Math.max(0, prev - 1));
            } else if (e.key === "Enter" && open && filtered[activeIndex]) {
              e.preventDefault();
              selectOption(filtered[activeIndex].id);
            } else if (e.key === "Escape") {
              setOpen(false);
              setQuery("");
            }
          }}
        />
        {value !== null && (
          <button
            type="button"
            className="clear-btn"
            title="Limpiar selección"
            onClick={() => selectOption(null)}
          >
            ×
          </button>
        )}
      </div>

      {open && (
        <ul className="searchable-menu" role="listbox">
          {filtered.length === 0 ? (
            <li className="searchable-empty">Sin coincidencias</li>
          ) : (
            filtered.map((opt, idx) => (
              <li
                key={opt.id}
                role="option"
                aria-selected={opt.id === value}
                className={`searchable-option ${opt.id === value ? "is-selected" : ""} ${
                  idx === activeIndex ? "is-active" : ""
                }`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectOption(opt.id);
                }}
              >
                {opt.label}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

interface SelectConOtroProps {
  label: string;
  required?: boolean;
  options: CatalogoOpcion[];
  value: number | null;
  otroValue: string;
  onChangeValue: (id: number | null) => void;
  onChangeOtro: (text: string) => void;
  errorId?: string;
  errorOtro?: string;
  searchable?: boolean;
}

export function SelectConOtro({
  label,
  required = false,
  options,
  value,
  otroValue,
  onChangeValue,
  onChangeOtro,
  errorId,
  errorOtro,
  searchable,
}: SelectConOtroProps) {
  const selectedOpt = options.find((o) => o.id === value);
  const useSearch = searchable ?? options.length > 8;

  const handleSelect = (newId: number | null) => {
    onChangeValue(newId);
    const chosen = options.find((o) => o.id === newId);
    if (!chosen?.es_otro && otroValue) {
      onChangeOtro("");
    }
  };

  return (
    <div className="field">
      <label>
        {label}
        {required && <span className="req"> *</span>}
      </label>

      {useSearch ? (
        <SearchableSelect
          options={options.map((o) => ({ id: o.id, label: o.valor }))}
          value={value}
          onChange={handleSelect}
          hasError={Boolean(errorId)}
        />
      ) : (
        <select
          className={errorId ? "input-error" : ""}
          value={value ?? ""}
          onChange={(e) => handleSelect(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">-- Seleccionar --</option>
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.valor}
            </option>
          ))}
        </select>
      )}
      <FieldError error={errorId} />

      {selectedOpt?.es_otro && (
        <div className="otro-box">
          <label className="otro-label">
            Especifique cuál <span className="req">*</span>
          </label>
          <input
            type="text"
            className={errorOtro ? "input-error" : ""}
            placeholder="Escriba el detalle..."
            value={otroValue}
            onChange={(e) => onChangeOtro(e.target.value)}
          />
          <FieldError error={errorOtro} />
        </div>
      )}
    </div>
  );
}
