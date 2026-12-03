/**
 * TABLA DE PEDIDOS del administrador. Cada fila es un <details> desplegable con ítems y entrega.
 * En escritorio se ve como tabla de 5 columnas (md:grid-cols-[...]); en celular, como tarjetas.
 */

import { formatCOP, formatDate, formatOrderCode } from "@/lib/format";
import type { OrderWithCustomer } from "@/types";
import DeliveryDetails from "./DeliveryDetails";
import OrderItemsList from "./OrderItemsList";
import OrderStatusBadge from "./OrderStatusBadge";

// Lista administrativa: una fila por pedido, desplegable para ver ítems y entrega.
export default function OrdersTable({ orders }: { orders: OrderWithCustomer[] }) {
  return (
    <div className="border-t border-line">
      <div className="hidden grid-cols-[110px_1fr_160px_120px_130px] gap-4 border-b border-line py-3 md:grid">
        {["Pedido", "Cliente", "Fecha", "Estado", "Total"].map((h) => (
          <p key={h} className="eyebrow">{h}</p>
        ))}
      </div>
      {orders.map((order) => (
        <details key={order.id} className="group border-b border-line">
          <summary className="grid cursor-pointer list-none grid-cols-2 gap-2 py-4 text-sm hover:bg-sand md:grid-cols-[110px_1fr_160px_120px_130px] md:items-center md:gap-4">
            <p className="font-semibold">{formatOrderCode(order.id)}</p>
            <div className="text-right md:text-left">
              <p>{order.customer_name}</p>
              <p className="text-xs text-muted">{order.customer_email}</p>
            </div>
            <p className="text-xs text-muted md:text-sm md:text-ink">{formatDate(order.created_at)}</p>
            <div className="text-right md:text-left">
              <OrderStatusBadge status={order.status} />
            </div>
            <p className="col-span-2 text-right font-medium md:col-span-1 md:text-left">
              {formatCOP(order.total)}
            </p>
          </summary>
          <div className="grid gap-8 bg-sand p-6 md:grid-cols-[1fr_280px]">
            <div>
              <p className="eyebrow mb-3">Ítems</p>
              <OrderItemsList items={order.items} total={order.total} />
            </div>
            <div>
              <p className="eyebrow mb-3">Entrega</p>
              <DeliveryDetails order={order} />
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
