/**
 * CAJA DE TEXTO DE VARIAS LÍNEAS con etiqueta, error y una ayuda (hint).
 * Se usa para las notas de entrega; el hint muestra el contador 0/200.
 */

import { useId, type TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  hint?: string;
}

export default function Textarea({
  label,
  error,
  hint,
  className = "",
  id,
  ...props
}: TextareaProps) {
  const autoId = useId();
  const textareaId = id ?? autoId;

  return (
    <div>
      <label htmlFor={textareaId} className="eyebrow mb-2 block">
        {label}
      </label>
      <textarea
        id={textareaId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${textareaId}-error` : undefined}
        className={`min-h-24 w-full border bg-paper px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-stone focus:border-ink ${
          error ? "border-red-800" : "border-line"
        } ${className}`}
        {...props}
      />
      {error ? (
        <p id={`${textareaId}-error`} className="mt-1.5 text-xs text-red-800">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}
