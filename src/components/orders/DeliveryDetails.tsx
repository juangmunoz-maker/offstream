/**
 * DATOS DE ENTREGA DE UN PEDIDO (nombre, dirección, ciudad, celular y notas).
 * Las notas solo se muestran si existen: {condición && <elemento>}.
 */

import type { DeliveryData } from "@/types";

export default function DeliveryDetails({ order }: { order: DeliveryData }) {
  return (
    <div className="text-sm leading-relaxed">
      <p className="font-medium">{order.shipping_name}</p>
      <p className="text-muted">{order.shipping_address}</p>
      <p className="text-muted">
        {order.shipping_city}, {order.shipping_department}
      </p>
      <p className="text-muted">Cel. {order.shipping_phone}</p>
      {order.shipping_notes && <p className="mt-2 text-xs text-muted">Nota: {order.shipping_notes}</p>}
    </div>
  );
}
