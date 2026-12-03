"use client";

/**
 * RUTA /mis-pedidos: historial del cliente que inició sesión. Solo clientes.
 */

import Link from "next/link";
import { useCallback, type ReactNode } from "react";
import RoleGuard from "@/components/auth/RoleGuard";
import OrderCard from "@/components/orders/OrderCard";
import { buttonStyles } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Spinner from "@/components/ui/Spinner";
import { useAuth } from "@/context/AuthContext";
import { useAsync } from "@/lib/useAsync";
import { getOrdersByUser } from "@/services/orders";

function MyOrders() {
  const { user } = useAuth();
  // user?.id = el id si hay usuario ("?." evita error si es null). RoleGuard ya asegura que existe.
  const userId = user?.id ?? 0;

  const load = useCallback(() => getOrdersByUser(userId), [userId]);
  const { data, loading, error, reload } = useAsync(load);

  // Renderizado condicional: error -> cargando -> vacío -> lista de pedidos.
  let content: ReactNode;
  if (error) {
    content = <ErrorState message={error} onRetry={reload} />;
  } else if (loading || !data) {
    content = <Spinner label="Cargando pedidos..." />;
  } else if (data.length === 0) {
    content = (
      <EmptyState
        title="Aún no tienes pedidos"
        description="Cuando confirmes una compra aparecerá aquí."
        action={
          <Link href="/catalogo" className={buttonStyles()}>
            Ver catálogo
          </Link>
        }
      />
    );
  } else {
    content = (
      <div className="space-y-4">
        {data.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    );
  }

  return (
    <div className="container-page max-w-4xl py-12 md:py-16">
      <p className="eyebrow">Tu cuenta</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Mis pedidos</h1>
      {data && !loading && !error && (
        <p className="mt-4 text-xs text-muted">
          {data.length} {data.length === 1 ? "pedido" : "pedidos"}
        </p>
      )}
      <div className="mt-10">{content}</div>
    </div>
  );
}

export default function MyOrdersPage() {
  return (
    <RoleGuard roles={["customer"]}>
      <MyOrders />
    </RoleGuard>
  );
}
