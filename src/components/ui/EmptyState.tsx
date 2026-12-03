/**
 * ESTADO VACÍO: título, descripción y una acción opcional (un botón o enlace).
 * Se usa para "Sin resultados", "Tu carrito está vacío", "Sin permisos", "No encontrado".
 */

import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
      <p className="font-serif text-3xl italic">{title}</p>
      {description && (
        <p className="mt-3 text-sm font-light text-muted">{description}</p>
      )}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
