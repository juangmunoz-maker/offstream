"use client";

/**
 * FILTROS DEL CATÁLOGO: buscador, categorías y rango de precio.
 * Es un componente "controlado": no guarda los filtros él mismo; los recibe en "values"
 * y avisa cada cambio con onChange. El que guarda el estado es CatalogView (el padre).
 */

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { Category } from "@/types";

// Estado de los filtros tal como está en el formulario (los precios son texto).
export interface CatalogFilterState {
  search: string;
  category_id: number | null;
  min_price: string; // se guarda como texto porque viene de un <input>
  max_price: string;
}

export const emptyFilters: CatalogFilterState = {
  search: "",
  category_id: null,
  min_price: "",
  max_price: "",
};

interface FiltersProps {
  categories: Category[];
  values: CatalogFilterState;
  onChange: (values: CatalogFilterState) => void;
  onClear: () => void;
}

const chipClass = (active: boolean) =>
  `h-10 border px-5 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
    active ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"
  }`;

export default function Filters({ categories, values, onChange, onClear }: FiltersProps) {
  // En celular los filtros se pliegan detrás del botón "Filtros".
  const [open, setOpen] = useState(false); // solo afecta a móvil

  // Cambia solo los campos indicados y conserva los demás ({...values, ...changes}).
  const update = (changes: Partial<CatalogFilterState>) =>
    onChange({ ...values, ...changes });

  // ¿Hay algún filtro activo? (para mostrar el botón Limpiar)
  const hasFilters =
    values.search !== "" ||
    values.category_id !== null ||
    values.min_price !== "" ||
    values.max_price !== "";

  // Validación: el precio mínimo no puede ser mayor que el máximo.
  const invalidRange =
    values.min_price !== "" &&
    values.max_price !== "" &&
    Number(values.min_price) > Number(values.max_price);

  return (
    <div className="space-y-6 border-y border-line py-6">
      <div className="flex items-end gap-3">
        <div className="flex-1 md:max-w-md">
          <Input
            label="Buscar por nombre"
            hideLabel
            type="search"
            placeholder="Buscar por nombre"
            value={values.search}
            onChange={(e) => update({ search: e.target.value })}
          />
        </div>
        <Button
          variant="outline"
          className="md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          Filtros
        </Button>
      </div>

      <div
        className={`${open ? "flex" : "hidden"} flex-col gap-6 md:flex md:flex-row md:flex-wrap md:items-end md:justify-between`}
      >
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categorías">
          <button
            type="button"
            aria-pressed={values.category_id === null}
            className={chipClass(values.category_id === null)}
            onClick={() => update({ category_id: null })}
          >
            Todos
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={values.category_id === category.id}
              className={chipClass(values.category_id === category.id)}
              onClick={() => update({ category_id: category.id })}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="w-36">
            <Input
              label="Precio mín. (COP)"
              type="number"
              inputMode="numeric"
              min={0}
              step={1000}
              placeholder="0"
              value={values.min_price}
              onChange={(e) => update({ min_price: e.target.value })}
            />
          </div>
          <div className="w-36">
            <Input
              label="Precio máx. (COP)"
              type="number"
              inputMode="numeric"
              min={0}
              step={1000}
              placeholder="300000"
              value={values.max_price}
              onChange={(e) => update({ max_price: e.target.value })}
            />
          </div>
          {hasFilters && (
            <Button variant="ghost" onClick={onClear}>
              Limpiar
            </Button>
          )}
        </div>
      </div>

      {invalidRange && (
        <p role="alert" className="text-xs text-red-800">
          El precio mínimo no puede ser mayor que el máximo.
        </p>
      )}
    </div>
  );
}
