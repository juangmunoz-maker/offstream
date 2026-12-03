/**
 * ETIQUETA DE DISPONIBILIDAD de un producto: Agotado / Últimas unidades / Disponible.
 * Los "return" tempranos: el primero que se cumpla decide qué se muestra.
 */

import Badge from "@/components/ui/Badge";
import { isLowStock, isSoldOut } from "@/lib/stock";
import type { Product } from "@/types";

export default function StockBadge({ product }: { product: Product }) {
  if (isSoldOut(product)) return <Badge tone="dark">Agotado</Badge>;
  if (isLowStock(product)) return <Badge tone="light">Últimas unidades</Badge>;
  return <Badge tone="outline">Disponible</Badge>;
}
