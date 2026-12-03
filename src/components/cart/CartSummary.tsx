/**
 * RESUMEN DEL CARRITO: unidades y subtotal. "action" es el botón que el padre decide
 * poner (continuar, ingresar o el aviso para el admin). Así el resumen sirve en varios casos.
 */

import type { ReactNode } from "react";
import { formatCOP } from "@/lib/format";

interface CartSummaryProps {
  itemCount: number;
  subtotal: number;
  action: ReactNode;
}

export default function CartSummary({ itemCount, subtotal, action }: CartSummaryProps) {
  return (
    <aside className="bg-sand p-8 md:sticky md:top-24">
      <p className="eyebrow">Resumen</p>
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Productos</dt>
          <dd>{itemCount}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Envío</dt>
          <dd>Por confirmar</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-4 text-base font-semibold">
          <dt>Subtotal</dt>
          <dd>{formatCOP(subtotal)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-muted">
        El total definitivo se calcula al confirmar el pedido.
      </p>
      <div className="mt-8">{action}</div>
    </aside>
  );
}
