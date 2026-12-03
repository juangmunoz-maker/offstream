"use client";

/**
 * LÓGICA DEL CATÁLOGO: une los filtros, la carga de productos y los estados de la pantalla.
 * Flujo: el usuario escribe -> se guarda en "filters" -> useDebounce espera 350 ms ->
 * se arma la consulta -> useAsync llama a getProducts -> se muestra grilla, vacío o error.
 */

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import { useAsync } from "@/lib/useAsync";
import { useDebounce } from "@/lib/useDebounce";
import { getCategories } from "@/services/categories";
import { getProducts } from "@/services/products";
import type { ProductFilters } from "@/types";
import Filters, { emptyFilters, type CatalogFilterState } from "./Filters";
import ProductGrid from "./ProductGrid";
import ProductGridSkeleton from "./ProductGridSkeleton";

export default function CatalogView() {
  // useSearchParams lee la URL: /catalogo?categoria=2 preselecciona Joggers.
  const searchParams = useSearchParams();

  // Estado de los filtros. La función dentro de useState se ejecuta solo la primera vez.
  const [filters, setFilters] = useState<CatalogFilterState>(() => ({
    ...emptyFilters,
    category_id: Number(searchParams.get("categoria")) || null,
  }));

  // Espera a que el usuario deje de escribir antes de "consultar".
  const debounced = useDebounce(filters, 350);

  // Convierte los filtros del formulario (texto) en ProductFilters (números o null).
  const query = useMemo<ProductFilters>(
    () => ({
      search: debounced.search,
      category_id: debounced.category_id,
      min_price: debounced.min_price ? Number(debounced.min_price) : null,
      max_price: debounced.max_price ? Number(debounced.max_price) : null,
    }),
    [debounced],
  );

  // Funciones de carga "estables": solo cambian cuando cambia la consulta.
  // useAsync vuelve a cargar cada vez que cambian.
  const loadProducts = useCallback(() => getProducts(query), [query]);
  const loadCategories = useCallback(() => getCategories(), []);

  const productsState = useAsync(loadProducts);
  const categoriesState = useAsync(loadCategories);

  const clearFilters = () => setFilters(emptyFilters);

  // Renderizado condicional: según el estado decidimos qué mostrar.
  // Orden: error -> cargando -> sin resultados -> grilla.
  let content: ReactNode;
  if (productsState.error) {
    content = <ErrorState message={productsState.error} onRetry={productsState.reload} />;
  } else if (productsState.loading || !productsState.data) {
    content = <ProductGridSkeleton />;
  } else if (productsState.data.length === 0) {
    content = (
      <EmptyState
        title="Sin resultados"
        description="No encontramos productos con esos filtros."
        action={
          <Button variant="outline" onClick={clearFilters}>
            Limpiar filtros
          </Button>
        }
      />
    );
  } else {
    content = <ProductGrid products={productsState.data} />;
  }

  // Cantidad de productos, solo cuando ya cargaron sin error.
  const count =
    !productsState.loading && !productsState.error ? productsState.data?.length : undefined;

  return (
    <div className="container-page py-12 md:py-16">
      <p className="eyebrow">Colección</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Catálogo</h1>

      <div className="mt-10">
        <Filters
          categories={categoriesState.data ?? []}
          values={filters}
          onChange={setFilters}
          onClear={clearFilters}
        />
      </div>

      {count !== undefined && (
        <p className="mt-6 text-xs text-muted">
          {count} {count === 1 ? "producto" : "productos"}
        </p>
      )}

      <div className="mt-8">{content}</div>
    </div>
  );
}
