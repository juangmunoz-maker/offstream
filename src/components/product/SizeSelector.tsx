/**
 * SELECTOR DE TALLA: un botón por talla. Las agotadas quedan tachadas y deshabilitadas.
 * aria-pressed indica cuál está seleccionada (accesibilidad).
 */

import { SIZES } from "@/lib/constants";
import { getSizeStock } from "@/lib/stock";
import type { Product, Size } from "@/types";

interface SizeSelectorProps {
  product: Product;
  selected: Size | null;
  onSelect: (size: Size) => void;
  error?: string;
}

export default function SizeSelector({ product, selected, onSelect, error }: SizeSelectorProps) {
  return (
    <div>
      <p className="eyebrow mb-3">Talla</p>
      <div className="flex gap-2" role="group" aria-label="Talla">
        {SIZES.map((size) => {
          const soldOut = getSizeStock(product, size) === 0;
          const active = selected === size;
          return (
            <button
              key={size}
              type="button"
              disabled={soldOut}
              aria-pressed={active}
              aria-label={soldOut ? `Talla ${size}, agotada` : `Talla ${size}`}
              onClick={() => onSelect(size)}
              className={`h-12 w-14 border text-sm font-medium transition-colors ${
                soldOut
                  ? "cursor-not-allowed border-line text-stone line-through"
                  : active
                    ? "border-ink bg-ink text-paper"
                    : "border-line hover:border-ink"
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
