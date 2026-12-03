/**
 * SELECTOR DE CANTIDAD ( - número + ). No baja de 1 ni sube del máximo (stock).
 * No guarda estado propio: recibe value y avisa cambios con onChange (componente controlado).
 */

interface QuantityInputProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
}

export default function QuantityInput({ value, max, onChange }: QuantityInputProps) {
  return (
    <div className="inline-flex h-11 items-center border border-line">
      <button
        type="button"
        aria-label="Disminuir cantidad"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className="h-full w-11 text-lg transition-colors hover:bg-sand disabled:opacity-30"
      >
        −
      </button>
      <span className="w-10 text-center text-sm tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Aumentar cantidad"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="h-full w-11 text-lg transition-colors hover:bg-sand disabled:opacity-30"
      >
        +
      </button>
    </div>
  );
}
