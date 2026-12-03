/**
 * GRILLA DE PRODUCTOS. map() convierte cada producto en una <ProductCard>.
 * "key" es obligatorio en listas: un identificador único para que React sepa qué tarjeta es cuál.
 */

import type { Product } from "@/types";
import ProductCard from "./ProductCard";

// 2 columnas en celular, 3 desde md (768 px), 4 desde xl (1280 px). Diseño adaptable.
// Se exporta para que el esqueleto de carga use exactamente la misma grilla.
export const productGridClasses =
  "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className={productGridClasses}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
