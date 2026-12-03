"use client";

/**
 * RUTA /admin/pedidos: todos los pedidos, solo para el administrador (solo lectura).
 * Incluye totales arriba y búsqueda por número, nombre o correo del cliente.
 */

import { useCallback, useMemo, useState, type ReactNode } from "react";
import RoleGuard from "@/components/auth/RoleGuard";
import OrdersTable from "@/components/orders/OrdersTable";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Input from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";
import { formatCOP } from "@/lib/format";
import { useAsync } from "@/lib/useAsync";
import { getAllOrders } from "@/services/orders";

// Minúsculas y sin tildes, para buscar "gomez" y encontrar "Gómez".
const normalize = (text: string) =>
  text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function AdminOrders() {
  const load = useCallback(() => getAllOrders(), []);
  const { data, loading, error, reload } = useAsync(load);
  const [search, setSearch] = useState("");

  // Búsqueda por número de pedido, nombre o correo del cliente.
  // Lista filtrada. useMemo la recalcula solo si cambian los datos o la búsqueda.
  // replace(/^#/, "") permite buscar "#1003" o "1003".
  const filtered = useMemo(() => {
    if (!data) return [];
    const query = normalize(search.trim().replace(/^#/, ""));
    if (!query) return data;
    return data.filter(
      (o) =>
        String(o.id).includes(query) ||
        normalize(o.customer_name).includes(query) ||
        normalize(o.customer_email).includes(query),
    );
  }, [data, search]);

  // Suma de los totales de todos los pedidos (monto vendido).
  const totalSales = (data ?? []).reduce((sum, o) => sum + o.total, 0);

  let content: ReactNode;
  if (error) {
    content = <ErrorState message={error} onRetry={reload} />;
  } else if (loading || !data) {
    content = <Spinner label="Cargando pedidos..." />;
  } else if (filtered.length === 0) {
    content = (
      <EmptyState
        title="Sin resultados"
        description={data.length === 0 ? "Todavía no hay pedidos." : "Ningún pedido coincide con la búsqueda."}
        action={
          search && (
            <Button variant="outline" onClick={() => setSearch("")}>
              Limpiar búsqueda
            </Button>
          )
        }
      />
    );
  } else {
    content = <OrdersTable orders={filtered} />;
  }

  return (
    <div className="container-page py-12 md:py-16">
      <p className="eyebrow">Administración</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Pedidos</h1>

      {data && !error && (
        <dl className="mt-8 flex gap-12 text-sm">
          <div>
            <dt className="eyebrow">Pedidos</dt>
            <dd className="mt-1 text-2xl font-black">{data.length}</dd>
          </div>
          <div>
            <dt className="eyebrow">Monto total</dt>
            <dd className="mt-1 text-2xl font-black">{formatCOP(totalSales)}</dd>
          </div>
        </dl>
      )}

      <div className="mt-10 max-w-md">
        <Input
          label="Buscar por cliente o número"
          hideLabel
          type="search"
          placeholder="Buscar por cliente o número (ej. 1003)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mt-8">{content}</div>
    </div>
  );
}

export default function AdminOrdersPage() {
  return (
    <RoleGuard roles={["admin"]}>
      <AdminOrders />
    </RoleGuard>
  );
}
