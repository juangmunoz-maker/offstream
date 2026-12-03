/**
 * PÁGINA 404: Next.js la muestra automáticamente cuando la URL no existe.
 */

import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <div className="container-page py-16">
      <EmptyState
        title="Página no encontrada"
        description="La dirección que buscas no existe."
        action={
          <Link href="/" className={buttonStyles({ variant: "outline" })}>
            Ir al inicio
          </Link>
        }
      />
    </div>
  );
}
