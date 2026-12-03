/**
 * TARJETA DE PEDIDO en "Mis pedidos". Usa <details> y <summary> de HTML:
 * al hacer clic en el resumen se despliega el detalle, sin necesidad de useState.
 */

import Link from "next/link";
import { formatCOP, formatDate, formatOrderCode } from "@/lib/format";
import type { Order } from "@/types";
import OrderItemsList from "./OrderItemsList";
import OrderStatusBadge from "./OrderStatusBadge";

// Tarjeta del historial del cliente. <details> permite desplegar los ítems sin estado extra.
export default function OrderCard({ order }: { order: Order }) {
  // Total de prendas del pedido (suma de cantidades).
  const units = order.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <details className="group border border-line">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <p className="text-sm font-semibold">Pedido {formatOrderCode(order.id)}</p>
          <p className="mt-1 text-xs text-muted">
            {formatDate(order.created_at)} · {units} {units === 1 ? "prenda" : "prendas"}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <OrderStatusBadge status={order.status} />
          <p className="text-sm font-medium">{formatCOP(order.total)}</p>
          <span className="text-muted transition-transform group-open:rotate-180" aria-hidden="true">
            ▾
          </span>
        </div>
      </summary>
      <div className="border-t border-line p-6">
        <OrderItemsList items={order.items} total={order.total} />
        <Link
          href={`/pedido/${order.id}`}
          className="mt-4 inline-block text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4"
        >
          Ver detalle
        </Link>
      </div>
    </details>
  );
}
