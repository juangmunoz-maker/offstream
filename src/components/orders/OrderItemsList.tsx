/**
 * LISTA DE ÍTEMS DE UN PEDIDO con el precio unitario guardado al comprar y el total.
 * Se reutiliza en la confirmación, en Mis pedidos y en la vista de administrador.
 */

import { formatCOP } from "@/lib/format";
import type { OrderItem } from "@/types";

// Ítems de un pedido con el precio unitario vigente al momento de comprar.
export default function OrderItemsList({ items, total }: { items: OrderItem[]; total: number }) {
  return (
    <div>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 py-3 text-sm">
            <div>
              <p className="font-medium">{item.product_name}</p>
              <p className="mt-0.5 text-xs text-muted">
                Talla {item.size} · {item.quantity} × {formatCOP(item.unit_price)}
              </p>
            </div>
            <p className="whitespace-nowrap">{formatCOP(item.unit_price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <div className="flex justify-between pt-3 text-sm font-semibold">
        <span>Total</span>
        <span>{formatCOP(total)}</span>
      </div>
    </div>
  );
}
