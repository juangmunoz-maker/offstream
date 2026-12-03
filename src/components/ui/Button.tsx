/**
 * BOTÓN REUTILIZABLE. Un solo estilo de botón para toda la app.
 * Uso: <Button variant="outline" onClick={...}>Texto</Button>
 * variant: primary (negro), outline (borde), ghost (sin borde). size: md o lg.
 */

import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "md" | "lg";

interface StyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

// También sirve para dar estilo de botón a un <Link>.
// Devuelve las clases de Tailwind del botón. Se exporta aparte para dar el mismo
// aspecto a un <Link> (un enlace que parece botón): className={buttonStyles()}
export function buttonStyles({
  variant = "primary",
  size = "md",
  fullWidth = false,
}: StyleOptions = {}) {
  // Clases comunes. "disabled:" aplica el estilo solo cuando el botón está deshabilitado.
  const base =
    "inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors disabled:cursor-not-allowed disabled:opacity-40";
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-ink text-paper hover:bg-ink-soft",
    outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
    ghost: "text-ink hover:bg-sand",
  };
  const sizes: Record<ButtonSize, string> = {
    md: "h-11 px-6",
    lg: "h-14 px-8",
  };
  // Une las clases en un solo texto separado por espacios.
  return [base, variants[variant], sizes[size], fullWidth ? "w-full" : ""].join(" ");
}

// Las props del botón = todas las de un <button> normal (onClick, disabled...) + las nuestras.
interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    StyleOptions {}

// "...props" recoge el resto de props y las pasa al <button> real.
// type="button" por defecto evita que un botón dentro de un <form> lo envíe sin querer.
export default function Button({
  variant,
  size,
  fullWidth,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${buttonStyles({ variant, size, fullWidth })} ${className}`}
      {...props}
    />
  );
}
