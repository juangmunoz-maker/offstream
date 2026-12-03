/**
 * RUTA /catalogo. Componente de servidor (sin "use client") que envuelve CatalogView en Suspense.
 */

import { Suspense } from "react";
import CatalogView from "@/components/catalog/CatalogView";
import Spinner from "@/components/ui/Spinner";

export default function CatalogPage() {
  // Suspense es obligatorio porque CatalogView usa useSearchParams.
  return (
    <Suspense fallback={<Spinner />}>
      <CatalogView />
    </Suspense>
  );
}
