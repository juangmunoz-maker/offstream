"use client";

/**
 * ENCABEZADO de todas las páginas: logo, navegación según el rol, carrito y sesión.
 * En celular muestra un botón de menú (hamburguesa) que abre la navegación.
 */

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

// Ícono del carrito dibujado con SVG.
function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

// Clases comunes de los enlaces del menú.
const linkClass =
  "text-xs font-medium uppercase tracking-[0.18em] transition-colors hover:text-ink";

export default function Header() {
  // usePathname = la ruta actual ("/catalogo"), para resaltar el enlace activo.
  const pathname = usePathname();
  const router = useRouter();
  const { user, isReady, logout } = useAuth();
  const { itemCount } = useCart();
  // ¿Está abierto el menú en celular?
  const [menuOpen, setMenuOpen] = useState(false);

  // Enlaces según el rol. "...(condición ? [enlace] : [])" agrega el enlace solo si se cumple.
  const links = [
    { href: "/catalogo", label: "Catálogo" },
    ...(user?.role === "customer" ? [{ href: "/mis-pedidos", label: "Mis pedidos" }] : []),
    ...(user?.role === "admin" ? [{ href: "/admin/pedidos", label: "Pedidos" }] : []),
  ];

  // Un enlace está activo si la ruta es igual o empieza por él (/admin/pedidos/...).
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  // Nota de estilos para el JSX de abajo: "hidden md:flex" = oculto en celular y visible
  // desde 768 px. Así el mismo Header sirve para escritorio y celular.
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    router.push("/");
  };

  // Zona de sesión: nada mientras se lee la sesión; nombre + Salir si hay usuario;
  // "Ingresar" si no hay. Es un ternario encadenado: a ? b : c ? d : e.
  const authArea = !isReady ? null : user ? (
    <>
      <span className="text-xs text-muted">{user.full_name}</span>
      <button type="button" onClick={handleLogout} className={`${linkClass} text-ink`}>
        Salir
      </button>
    </>
  ) : (
    <Link href="/login" onClick={closeMenu} className={`${linkClass} text-ink`}>
      Ingresar
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" onClick={closeMenu} className="text-lg font-black tracking-[0.25em]">
          OFFSTREAM
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${linkClass} ${isActive(link.href) ? "text-ink" : "text-muted"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {user?.role !== "admin" && (
            <Link
              href="/carrito"
              aria-label={`Carrito, ${itemCount} productos`}
              className="relative p-1"
            >
              <CartIcon />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center bg-ink px-1 text-[10px] font-semibold text-paper">
                  {itemCount}
                </span>
              )}
            </Link>
          )}

          <div className="hidden items-center gap-4 md:flex">{authArea}</div>

          <button
            type="button"
            className="p-1 md:hidden"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-line bg-paper md:hidden" aria-label="Menú móvil">
          <div className="container-page flex flex-col gap-5 py-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`${linkClass} ${isActive(link.href) ? "text-ink" : "text-muted"}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 border-t border-line pt-5">{authArea}</div>
          </div>
        </nav>
      )}
    </header>
  );
}
