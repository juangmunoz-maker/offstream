/**
 * RUTA /pedido/[id] (ruta dinámica: [id] es variable, ej. /pedido/1006).
 * Suspense: OrderDetailView lee la URL con useParams. RoleGuard: clientes y admin.
 */

import { Suspense } from "react";
import RoleGuard from "@/components/auth/RoleGuard";
import OrderDetailView from "@/components/orders/OrderDetailView";
import Spinner from "@/components/ui/Spinner";

export default function OrderPage() {
  // Suspense es obligatorio porque la vista usa useParams (cacheComponents activo).
  return (
    <Suspense fallback={<Spinner label="Cargando pedido..." />}>
      <RoleGuard roles={["customer", "admin"]}>
        <OrderDetailView />
      </RoleGuard>
    </Suspense>
  );
}
