/**
 * RUTA /producto/[id]. Solo pone Suspense alrededor de ProductDetailView,
 * que es donde está toda la lógica (porque usa useParams para leer el id de la URL).
 */

import { Suspense } from "react";
import ProductDetailView from "@/components/product/ProductDetailView";
import Spinner from "@/components/ui/Spinner";

export default function ProductDetailPage() {
  // Suspense es obligatorio porque la vista usa useParams (cacheComponents activo).
  return (
    <Suspense fallback={<Spinner label="Cargando producto..." />}>
      <ProductDetailView />
    </Suspense>
  );
}
