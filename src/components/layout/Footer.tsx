/**
 * PIE DE PÁGINA: lema, enlaces y el interruptor de "error simulado" para la demo.
 * Es componente de servidor (no tiene "use client"), pero puede incluir SimulationToggle, que sí es de cliente.
 */

import Link from "next/link";
import SimulationToggle from "./SimulationToggle";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-sand">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="text-lg font-black tracking-[0.25em]">OFFSTREAM</p>
          <p className="mt-3 font-serif text-lg italic text-muted">
            Lo que representas cuando nadie te ve.
          </p>
        </div>

        <nav className="flex flex-col gap-3" aria-label="Pie de página">
          <Link href="/catalogo" className="eyebrow hover:text-ink">Catálogo</Link>
          <Link href="/carrito" className="eyebrow hover:text-ink">Carrito</Link>
          <Link href="/login" className="eyebrow hover:text-ink">Ingresar</Link>
        </nav>

        <SimulationToggle />
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © 2026 OFFSTREAM · Proyecto académico con datos simulados
      </div>
    </footer>
  );
}
