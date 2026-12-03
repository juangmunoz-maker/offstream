/**
 * ESQUELETO DE CARGA: rectángulos grises que parpadean (animate-pulse) con la forma
 * de las tarjetas mientras llegan los productos. Array.from({ length: 8 }) crea 8 elementos.
 */

import { productGridClasses } from "./ProductGrid";

export default function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className={productGridClasses} role="status" aria-label="Cargando productos">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[4/5] bg-sand" />
          <div className="mt-4 h-3 w-2/3 bg-sand" />
          <div className="mt-2 h-3 w-1/3 bg-sand" />
        </div>
      ))}
    </div>
  );
}
