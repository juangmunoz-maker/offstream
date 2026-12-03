/**
 * ETIQUETA DE ESTADO DEL PEDIDO: Pendiente / Enviado / Entregado, cada una con un tono.
 */

import Badge from "@/components/ui/Badge";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import type { OrderStatus } from "@/types";

const TONES = { pending: "outline", shipped: "light", delivered: "dark" } as const;

export default function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge tone={TONES[status]}>{ORDER_STATUS_LABELS[status]}</Badge>;
}
