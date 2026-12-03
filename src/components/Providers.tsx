"use client";

/**
 * PROVIDERS: envuelve toda la app con los dos contextos (sesión y carrito).
 * Lo usa layout.tsx. Es "use client" porque los contextos usan estado de React.
 */

import type { ReactNode } from "react";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>{children}</CartProvider>
    </AuthProvider>
  );
}