/**
 * ETIQUETA PEQUEÑA ("Agotado", "Pendiente"...). tone cambia los colores.
 */

import type { ReactNode } from "react";

type BadgeTone = "dark" | "light" | "outline";

const tones: Record<BadgeTone, string> = {
  dark: "bg-ink text-paper",
  light: "bg-paper text-ink",
  outline: "border border-line bg-paper text-muted",
};

export default function Badge({
  tone = "outline",
  children,
}: {
  tone?: BadgeTone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-block px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.15em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
