/**
 * CAMPO DE TEXTO con etiqueta y mensaje de error.
 * Uso: <Input label="Ciudad" value={...} onChange={...} error="Escribe la ciudad." />
 */

import { useId, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hideLabel?: boolean;
}

export default function Input({
  label,
  error,
  hideLabel = false,
  className = "",
  id,
  ...props
}: InputProps) {
  // useId genera un id único para unir <label htmlFor> con <input id>.
  // Así, al hacer clic en la etiqueta se enfoca el campo (y ayuda a los lectores de pantalla).
  const autoId = useId();
  // Si nos pasan un id lo usamos; si no (??), usamos el generado.
  const inputId = id ?? autoId;

  return (
    <div>
      <label
        htmlFor={inputId}
        className={hideLabel ? "sr-only" : "eyebrow mb-2 block"}
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`h-11 w-full border bg-paper px-3 text-sm outline-none transition-colors placeholder:text-stone focus:border-ink ${
          error ? "border-red-800" : "border-line"
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
