"use client";

/**
 * "LO NUEVO" en el inicio: los 4 productos más recientes.
 * Ordena por fecha (más nueva primero) y slice(0, 4) toma los cuatro primeros.
 */

import { useCallback } from "react";
import ProductGrid from "@/components/catalog/ProductGrid";
import ProductGridSkeleton from "@/components/catalog/ProductGridSkeleton";
import ErrorState from "@/components/ui/ErrorState";
import { useAsync } from "@/lib/useAsync";
import { getProducts } from "@/services/products";

export default function FeaturedProducts() {
  const load = useCallback(async () => {
    const all = await getProducts();
    return [...all]
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .slice(0, 4);
  }, []);

  const { data, loading, error, reload } = useAsync(load);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (loading || !data) return <ProductGridSkeleton count={4} />;
  return <ProductGrid products={data} />;
}
