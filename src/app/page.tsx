/**
 * RUTA / (INICIO). Componente de servidor: es casi todo contenido fijo.
 * Secciones: portada con la frase de la marca, "Lo nuevo" (FeaturedProducts) y texto de marca.
 */

import Image from "next/image";
import Link from "next/link";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import { buttonStyles } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <section className="container-page grid items-center gap-12 py-12 md:grid-cols-2 md:py-24">
        <div>
          <p className="eyebrow">Streetwear oversize</p>
          <h1 className="mt-6 text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Lo que representas
          </h1>
          <p className="mt-3 font-serif text-4xl italic text-muted sm:text-5xl lg:text-6xl">
            cuando nadie te ve.
          </p>
          <p className="mt-8 max-w-md text-sm font-light leading-relaxed text-muted">
            Hoodies, joggers y camisetas de corte amplio. Prendas con presencia,
            sin ruido.
          </p>
          <div className="mt-10">
            <Link href="/catalogo" className={buttonStyles({ size: "lg" })}>
              Ver catálogo
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/5] bg-sand">
          <Image
            src="/products/hoodie-01.svg"
            alt="Hoodie Oversize Mirada"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="container-page py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow">Colección</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">Lo nuevo</h2>
          </div>
          <Link
            href="/catalogo"
            className="text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4"
          >
            Ver todo
          </Link>
        </div>
        <FeaturedProducts />
      </section>

      <section className="mt-16 bg-sand py-24">
        <div className="container-page max-w-3xl text-center">
          <p className="eyebrow">La marca</p>
          <p className="mt-6 font-serif text-2xl italic leading-relaxed md:text-3xl">
            El símbolo representa la mirada desviada. La negación a la necesidad
            de encajar.
          </p>
        </div>
      </section>
    </>
  );
}
