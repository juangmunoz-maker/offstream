"use client";

/**
 * UNA LÍNEA DEL CARRITO: imagen, nombre, talla, precio, cantidad, total de la línea y Eliminar.
 * Cambia la cantidad y elimina usando directamente las funciones del CartContext.
 */

import Image from "next/image";
import Link from "next/link";
import QuantityInput from "@/components/product/QuantityInput";
import { useCart } from "@/context/CartContext";
import { formatCOP } from "@/lib/format";
import type { CartItem } from "@/types";

export default function CartItemRow({ item }: { item: CartItem }) {
  const { setQuantity, removeItem } = useCart();

  return (
    <li className="flex gap-4 border-b border-line py-6 sm:gap-6">
      <Link
        href={`/producto/${item.product_id}`}
        className="relative aspect-[4/5] w-24 shrink-0 bg-sand sm:w-28"
      >
        <Image src={item.image_url} alt={item.name} fill sizes="112px" className="object-cover" />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row">
        <div>
          <Link href={`/producto/${item.product_id}`} className="text-sm font-medium hover:underline">
            {item.name}
          </Link>
          <p className="mt-1 text-xs text-muted">Talla {item.size}</p>
          <p className="mt-1 text-xs text-muted">{formatCOP(item.unit_price)} c/u</p>
          {item.quantity >= item.max_stock && (
            <p className="mt-2 text-xs text-ink-soft">Máximo disponible: {item.max_stock}</p>
          )}
        </div>

        <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
          <QuantityInput
            value={item.quantity}
            max={item.max_stock}
            onChange={(quantity) => setQuantity(item.product_id, item.size, quantity)}
          />
          <p className="text-sm font-medium">{formatCOP(item.unit_price * item.quantity)}</p>
          <button
            type="button"
            onClick={() => removeItem(item.product_id, item.size)}
            className="text-xs text-muted underline underline-offset-4 hover:text-ink"
          >
            Eliminar
          </button>
        </div>
      </div>
    </li>
  );
}
