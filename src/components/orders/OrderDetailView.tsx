"use client";

/**
 * CONFIRMACIÓN / DETALLE DE UN PEDIDO. Se usa justo después de comprar y desde el historial.
 * Al cliente le agradece; al administrador le muestra el título "Pedido #...".
 * La página pedido/[id]/page.tsx lo envuelve en Suspense y en RoleGuard.
 */

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback } from "react";
import DeliveryDetails from "./DeliveryDetails";
import OrderItemsList from "./OrderItemsList";
import OrderStatusBadge from "./OrderStatusBadge";
import { buttonStyles } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Spinner from "@/components/ui/Spinner";
import { useAuth } from "@/context/AuthContext";
import { formatDate, formatOrderCode } from "@/lib/format";
import { useAsync } from "@/lib/useAsync";
import { getOrderById } from "@/services/orders";

export default function OrderDetailView() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const { user } = useAuth();

  const load = useCallback(() => getOrderById(id), [id]);
  const { data: order, loading, error, reload } = useAsync(load);

  if (loading) return <Spinner label="Cargando pedido..." />;

  if (error) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error} onRetry={reload} />
      </div>
    );
  }

  // Un cliente solo puede ver sus propios pedidos; el admin ve todos.
  // Segunda protección: un cliente solo puede ver SUS pedidos; el admin ve todos.
  const isOwner = order && user && (user.role === "admin" || order.user_id === user.id);

  // Si no existe -> "Pedido no encontrado"; si es de otro -> "Sin permisos".
  if (!order || !isOwner) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title={order ? "Sin permisos" : "Pedido no encontrado"}
          description={order ? "Este pedido no pertenece a tu cuenta." : "Revisa el número del pedido."}
          action={
            <Link href="/" className={buttonStyles({ variant: "outline" })}>
              Ir al inicio
            </Link>
          }
        />
      </div>
    );
  }

  // split(" ")[0] (más abajo) toma solo el primer nombre: "Camila Restrepo" -> "Camila".
  const isCustomer = user?.role === "customer";

  return (
    <div className="container-page max-w-4xl py-12 md:py-16">
      <p className="eyebrow">Pedido {formatOrderCode(order.id)}</p>
      {isCustomer ? (
        <>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Gracias, {user.full_name.split(" ")[0]}.
          </h1>
          <p className="mt-3 font-serif text-2xl italic text-muted">Tu pedido quedó registrado.</p>
        </>
      ) : (
        <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
          Pedido {formatOrderCode(order.id)}
        </h1>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted">
        <OrderStatusBadge status={order.status} />
        <span>{formatDate(order.created_at)}</span>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_280px]">
        <section>
          <p className="eyebrow mb-4">Productos</p>
          <OrderItemsList items={order.items} total={order.total} />
        </section>
        <section>
          <p className="eyebrow mb-4">Entrega</p>
          <DeliveryDetails order={order} />
          <p className="mt-4 text-xs text-muted">Pago contra entrega.</p>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        {isCustomer ? (
          <>
            <Link href="/mis-pedidos" className={buttonStyles()}>
              Ver mis pedidos
            </Link>
            <Link href="/catalogo" className={buttonStyles({ variant: "outline" })}>
              Seguir comprando
            </Link>
          </>
        ) : (
          <Link href="/admin/pedidos" className={buttonStyles({ variant: "outline" })}>
            Volver a pedidos
          </Link>
        )}
      </div>
    </div>
  );
}
