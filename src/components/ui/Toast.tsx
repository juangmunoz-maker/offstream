"use client";

/**
 * AVISO FLOTANTE DE CONFIRMACIÓN (abajo, centrado). Se cierra solo a los 4 segundos.
 * Si message es null no se muestra nada.
 */

import Link from "next/link";
import { useEffect } from "react";

interface ToastProps {
  message: string | null;
  onClose: () => void; // debe ser estable (useCallback)
  actionHref?: string;
  actionLabel?: string;
}

export default function Toast({ message, onClose, actionHref, actionLabel }: ToastProps) {
  // Cuando aparece un mensaje, programa su cierre. La limpieza cancela el temporizador
  // si el mensaje cambia antes de tiempo.
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  // Devolver null = no dibujar nada.
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 bg-ink px-5 py-3.5 text-sm text-paper shadow-lg"
    >
      <span>{message}</span>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] underline underline-offset-4"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
