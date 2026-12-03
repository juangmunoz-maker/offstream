/**
 * RESUMEN DEL PEDIDO en el checkout: productos del carrito, cantidades y total.
 * El total que se muestra es orientativo; el definitivo lo calcula createOrder.
 */

import Image from "next/image";
import type { ReactNode } from "react";
import { formatCOP } from "@/lib/format";
import type { CartItem } from "@/types";

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  action?: ReactNode;
}

export default function OrderSummary({ items, subtotal, action }: OrderSummaryProps) {
  return (
    <aside className="bg-sand p-8 md:sticky md:top-24">
      <p className="eyebrow">Resumen del pedido</p>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={`${item.product_id}-${item.size}`} className="flex gap-4">
            <div className="relative aspect-[4/5] w-14 shrink-0 bg-paper">
              <Image src={item.image_url} alt={item.name} fill sizes="56px" className="object-cover" />
            </div>
            <div className="flex-1 text-sm">
              <p className="font-medium leading-snug">{item.name}</p>
              <p className="mt-1 text-xs text-muted">
                Talla {item.size} · {item.quantity} × {formatCOP(item.unit_price)}
              </p>
            </div>
            <p className="text-sm">{formatCOP(item.unit_price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-between border-t border-line pt-4 text-base font-semibold">
        <span>Total</span>
        <span>{formatCOP(subtotal)}</span>
      </div>
      <p className="mt-2 text-xs text-muted">Pago contra entrega. Sin pasarela de pago.</p>
      {action && <div className="mt-8">{action}</div>}
    </aside>
  );
}
