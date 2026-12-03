/**
 * LISTA DESPLEGABLE con etiqueta y error (igual que Input). Se usa para el departamento.
 * options = lista de textos. La primera opción vacía obliga a elegir una.
 */

import { useId, type SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
  placeholder?: string;
  error?: string;
}

export default function Select({
  label,
  options,
  placeholder = "Selecciona una opción",
  error,
  className = "",
  id,
  ...props
}: SelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div>
      <label htmlFor={selectId} className="eyebrow mb-2 block">
        {label}
      </label>
      <select
        id={selectId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${selectId}-error` : undefined}
        className={`h-11 w-full border bg-paper px-3 text-sm outline-none transition-colors focus:border-ink ${
          error ? "border-red-800" : "border-line"
        } ${className}`}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${selectId}-error`} className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
