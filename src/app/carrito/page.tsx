"use client";

/**
 * RUTA /carrito (pública). Muestra las líneas del carrito y el resumen.
 * Estados: cargando (isReady false), vacío (EmptyState) o con productos.
 */

import Link from "next/link";
import CartItemRow from "@/components/cart/CartItemRow";
import CartSummary from "@/components/cart/CartSummary";
import Button, { buttonStyles } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, isReady, itemCount, subtotal, clearCart } = useCart();
  const { user } = useAuth();

  // Mientras se lee el carrito guardado, mostramos un spinner.
  if (!isReady) return <Spinner label="Cargando carrito..." />;

  // Carrito vacío -> estado vacío con enlace al catálogo.
  if (items.length === 0) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="Tu carrito está vacío"
          description="Explora la colección y agrega tus prendas favoritas."
          action={
            <Link href="/catalogo" className={buttonStyles()}>
              Ver catálogo
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-page py-12 md:py-16">
      <p className="eyebrow">Tu selección</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Carrito</h1>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_340px] md:items-start md:gap-16">
        <div>
          <ul className="border-t border-line">
            {items.map((item) => (
              <CartItemRow key={`${item.product_id}-${item.size}`} item={item} />
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between">
            <Link href="/catalogo" className="text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4">
              Seguir comprando
            </Link>
            <Button variant="ghost" onClick={clearCart}>
              Vaciar carrito
            </Button>
          </div>
        </div>

        <CartSummary
          itemCount={itemCount}
          subtotal={subtotal}
          action={
            user?.role === "admin" ? (
              <p className="text-xs text-ink-soft">
                El perfil administrador no puede hacer pedidos. Ingresa como cliente.
              </p>
            ) : (
              <Link href="/checkout" className={buttonStyles({ size: "lg", fullWidth: true })}>
                {user ? "Continuar con la compra" : "Ingresar para comprar"}
              </Link>
            )
          }
        />
      </div>
    </div>
  );
}
