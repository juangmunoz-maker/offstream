"use client";

/**
 * CHECKOUT: formulario de entrega + resumen + "Confirmar pedido".
 * Validación en vivo: se calculan los errores en cada render, pero un error solo se MUESTRA
 * si el campo ya se tocó (al salir de él) o si se intentó enviar el formulario.
 */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Button, { buttonStyles } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { emptyDelivery, hasErrors, validateDelivery } from "@/lib/validators";
import { createOrder } from "@/services/orders";
import type { DeliveryData } from "@/types";
import DeliveryForm from "./DeliveryForm";
import OrderSummary from "./OrderSummary";

// Registro de qué campos ya visitó el usuario: { shipping_city: true, ... }
type Touched = Partial<Record<keyof DeliveryData, boolean>>;

export default function CheckoutView() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, isReady, subtotal, clearCart } = useCart();

  // Valores del formulario. El nombre empieza con el del usuario para ahorrar tiempo.
  const [values, setValues] = useState<DeliveryData>(() => ({
    ...emptyDelivery,
    shipping_name: user?.full_name ?? "",
  }));
  // Estados de la pantalla: campos tocados, intento de envío, guardando, redirigiendo y error del envío.
  const [touched, setTouched] = useState<Touched>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Todos los errores actuales (función pura de lib/validators.ts).
  const errors = validateDelivery(values);
  // Un error se muestra si el campo ya se tocó o si se intentó enviar.
  // Filtra solo los errores que se deben mostrar.
  // Object.entries convierte el objeto en lista de pares y fromEntries lo vuelve a armar.
  const visibleErrors = Object.fromEntries(
    Object.entries(errors).filter(([field]) => submitted || touched[field as keyof DeliveryData]),
  );

  // Mientras carga el carrito o mientras se redirige tras confirmar: spinner.
  if (!isReady || redirecting) return <Spinner label={redirecting ? "Confirmando pedido..." : "Cargando..."} />;

  if (items.length === 0) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="No hay nada para pagar"
          description="Tu carrito está vacío."
          action={
            <Link href="/catalogo" className={buttonStyles()}>
              Ver catálogo
            </Link>
          }
        />
      </div>
    );
  }

  // Al escribir: copia los valores y cambia solo el campo editado ([field] = nombre dinámico).
  const handleChange = (field: keyof DeliveryData, value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  // Al salir de un campo: se marca como tocado y desde ahí se ve su error.
  const handleBlur = (field: keyof DeliveryData) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  // Al enviar el formulario:
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    // 1. Evita que el navegador recargue la página (comportamiento normal de un <form>).
    e.preventDefault();
    // 2. Marcamos que se intentó enviar: ahora se ven todos los errores.
    setSubmitted(true);
    setSubmitError(null);
    // 3. Si hay errores, no seguimos.
    if (hasErrors(errors) || !user) return;

    // 4. Deshabilita el botón para evitar enviar dos veces.
    setSaving(true);
    try {
      // Solo se envían ids, tallas y cantidades: el servicio calcula precios y total.
      const order = await createOrder({
        user_id: user.id,
        delivery: {
          shipping_name: values.shipping_name.trim(),
          shipping_phone: values.shipping_phone.replace(/\s/g, ""),
          shipping_address: values.shipping_address.trim(),
          shipping_city: values.shipping_city.trim(),
          shipping_department: values.shipping_department,
          shipping_notes: values.shipping_notes.trim(),
        },
        items: items.map((i) => ({ product_id: i.product_id, size: i.size, quantity: i.quantity })),
      });
      // 5. Éxito: vaciamos el carrito y vamos a la confirmación del pedido.
      // replace (y no push) para que "atrás" no regrese a un checkout vacío.
      setRedirecting(true);
      clearCart();
      router.replace(`/pedido/${order.id}`);
    // 6. Fallo (stock insuficiente o error simulado): mostramos el mensaje y el formulario conserva lo escrito.
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "No se pudo crear el pedido.");
      setSaving(false);
    }
  };

  return (
    <div className="container-page py-12 md:py-16">
      <p className="eyebrow">Último paso</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Datos de entrega</h1>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="mt-10 grid gap-10 md:grid-cols-[1fr_380px] md:items-start md:gap-16"
      >
        <div>
          <DeliveryForm
            values={values}
            errors={visibleErrors}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {submitted && hasErrors(errors) && (
            <p role="alert" className="mt-6 text-sm text-red-800">
              Revisa los campos marcados antes de confirmar.
            </p>
          )}
        </div>

        <OrderSummary
          items={items}
          subtotal={subtotal}
          action={
            <>
              <Button type="submit" size="lg" fullWidth disabled={saving}>
                {saving ? "Confirmando..." : "Confirmar pedido"}
              </Button>
              {submitError && (
                <p role="alert" className="mt-4 text-sm text-red-800">
                  {submitError}
                </p>
              )}
              <Link
                href="/carrito"
                className="mt-4 block text-center text-xs text-muted underline underline-offset-4 hover:text-ink"
              >
                Volver al carrito
              </Link>
            </>
          }
        />
      </form>
    </div>
  );
}
