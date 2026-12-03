/**
 * LAYOUT RAÍZ: el "marco" que envuelve TODAS las páginas.
 * Carga las fuentes, define el título de la pestaña y arma: Providers > Header > página > Footer.
 * "children" es la página de la ruta actual.
 */

import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { Montserrat, Playfair_Display } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Providers from "@/components/Providers";
import "./globals.css";

// Fuentes de Google descargadas por Next (por eso hace falta internet la primera vez).
// "variable" crea una variable CSS que globals.css usa como fuente principal.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "900"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400"],
  display: "swap",
});

// Título y descripción de la pestaña. %s se reemplaza por el título de cada página.
export const metadata: Metadata = {
  title: { default: "OFFSTREAM", template: "%s · OFFSTREAM" },
  description: "Streetwear oversize. Lo que representas cuando nadie te ve.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body
        className={`${montserrat.variable} ${playfair.variable} flex min-h-screen flex-col bg-paper font-sans text-ink antialiased`}
      >
        <Providers>
          {/* Suspense: Header usa usePathname (cacheComponents activo) */}
          <Suspense fallback={<div className="h-16 border-b border-line" />}>
            <Header />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
