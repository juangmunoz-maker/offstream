"use client";

/**
 * DETALLE DE PRODUCTO: imagen, precio, disponibilidad, talla, cantidad y "Agregar al carrito".
 * La página producto/[id]/page.tsx solo envuelve este componente en Suspense.
 */

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useState } from "react";
import StockBadge from "@/components/catalog/StockBadge";
import QuantityInput from "@/components/product/QuantityInput";
import SizeSelector from "@/components/product/SizeSelector";
import Button, { buttonStyles } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Spinner from "@/components/ui/Spinner";
import Toast from "@/components/ui/Toast";
import { useCart } from "@/context/CartContext";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";
import { formatCOP } from "@/lib/format";
import { getSizeStock, isSoldOut } from "@/lib/stock";
import { useAsync } from "@/lib/useAsync";
import { getCategories } from "@/services/categories";
import { getProductById } from "@/services/products";
import type { Size } from "@/types";

export default function ProductDetailView() {
  // useParams lee la parte variable de la URL: /producto/7 -> params.id = "7".
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  // Estado de la pantalla: talla elegida, error de talla, cantidad y mensaje del toast.
  const { items, addItem } = useCart();
  const [size, setSize] = useState<Size | null>(null);
  const [sizeError, setSizeError] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  // Carga producto y categorías al mismo tiempo (Promise.all espera a ambos).
  const load = useCallback(async () => {
    const [product, categories] = await Promise.all([
      getProductById(id),
      getCategories(),
    ]);
    const category = categories.find((c) => c.id === product?.category_id) ?? null;
    return { product, category };
  }, [id]);

  const { data, loading, error, reload } = useAsync(load);

  // Retornos tempranos: mientras carga, si hay error o si no existe el producto.
  if (loading) return <Spinner label="Cargando producto..." />;

  if (error) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error} onRetry={reload} />
      </div>
    );
  }

  if (!data?.product) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="Producto no encontrado"
          description="Puede que ya no esté disponible."
          action={
            <Link href="/catalogo" className={buttonStyles({ variant: "outline" })}>
              Volver al catálogo
            </Link>
          }
        />
      </div>
    );
  }

  const { product, category } = data;
  const soldOut = isSoldOut(product);
  const sizeStock = size ? getSizeStock(product, size) : 0;

  // Al elegir talla: se guarda, se borra el error y la cantidad vuelve a 1.
  const handleSelectSize = (selected: Size) => {
    setSize(selected);
    setSizeError(undefined);
    setQuantity(1);
  };

  // Al pulsar "Agregar al carrito":
  const handleAdd = () => {
    // 1. Validación: hay que elegir talla.
    if (!size) {
      setSizeError("Selecciona una talla para continuar.");
      return;
    }
    // 2. ¿Cuántas de esta talla ya hay en el carrito? room = lo que todavía se puede agregar.
    const inCart =
      items.find((i) => i.product_id === product.id && i.size === size)?.quantity ?? 0;
    const room = sizeStock - inCart;
    if (room <= 0) {
      setToast("Ya tienes todas las unidades disponibles de esta talla en tu carrito.");
      return;
    }
    // 3. Agregar (nunca más de lo que cabe) y mostrar la confirmación.
    addItem(
      {
        product_id: product.id,
        name: product.name,
        image_url: product.image_url,
        size,
        unit_price: product.price,
        max_stock: sizeStock,
      },
      Math.min(quantity, room),
    );
    setToast(`${product.name} (${size}) agregado al carrito.`);
  };

  return (
    <div className="container-page py-8 md:py-12">
      <nav className="mb-8 text-xs text-muted" aria-label="Ruta">
        <Link href="/catalogo" className="hover:text-ink">Catálogo</Link>
        {category && (
          <>
            {" / "}
            <Link href={`/catalogo?categoria=${category.id}`} className="hover:text-ink">
              {category.name}
            </Link>
          </>
        )}
      </nav>

      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[4/5] bg-sand md:sticky md:top-24 md:self-start">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="md:py-6">
          {category && <p className="eyebrow">{category.name}</p>}
          <h1 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl">{formatCOP(product.price)}</p>
          <div className="mt-4">
            <StockBadge product={product} />
          </div>

          <p className="mt-8 max-w-md text-sm font-light leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-10 space-y-8">
            <div>
              <SizeSelector
                product={product}
                selected={size}
                onSelect={handleSelectSize}
                error={sizeError}
              />
              {size && (
                <p className="mt-3 text-xs text-muted">
                  {sizeStock <= LOW_STOCK_THRESHOLD
                    ? `Quedan solo ${sizeStock} ${sizeStock === 1 ? "unidad" : "unidades"} en talla ${size}.`
                    : `${sizeStock} unidades disponibles en talla ${size}.`}
                </p>
              )}
            </div>

            <div>
              <p className="eyebrow mb-3">Cantidad</p>
              <QuantityInput
                value={quantity}
                max={size ? sizeStock : 1}
                onChange={setQuantity}
              />
            </div>

            <Button size="lg" fullWidth disabled={soldOut} onClick={handleAdd}>
              {soldOut ? "Agotado" : "Agregar al carrito"}
            </Button>
          </div>
        </div>
      </div>

      <Toast
        message={toast}
        onClose={closeToast}
        actionHref="/carrito"
        actionLabel="Ver carrito"
      />
    </div>
  );
}
