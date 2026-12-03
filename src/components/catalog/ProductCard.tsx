/**
 * TARJETA DE PRODUCTO del catálogo y del inicio. Toda la tarjeta es un enlace al detalle.
 * <Image> de Next optimiza la imagen: "fill" la estira al contenedor; "sizes" indica qué
 * ancho ocupará según la pantalla, para descargar el tamaño justo.
 */

import Image from "next/image";
import Link from "next/link";
import { formatCOP } from "@/lib/format";
import { isSoldOut } from "@/lib/stock";
import type { Product } from "@/types";
import StockBadge from "./StockBadge";

export default function ProductCard({ product }: { product: Product }) {
  const soldOut = isSoldOut(product);

  return (
    <Link href={`/producto/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
            soldOut ? "opacity-50" : ""
          }`}
        />
        <div className="absolute left-3 top-3">
          <StockBadge product={product} />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="text-sm font-medium leading-snug">{product.name}</h3>
        <p className="whitespace-nowrap text-sm text-muted">{formatCOP(product.price)}</p>
      </div>
    </Link>
  );
}
