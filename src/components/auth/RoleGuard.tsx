"use client";

/**
 * GUARDIA DE RUTAS POR ROL. Envuelve una página privada:
 *   <RoleGuard roles={["customer"]}> <CheckoutView /> </RoleGuard>
 * Decide qué mostrar:
 *   1. Aún no se leyó la sesión (isReady false) -> spinner.
 *   2. No hay sesión -> redirige a /login?next=/la-ruta-actual (para volver después).
 *   3. Hay sesión pero el rol no está permitido -> "Sin permisos".
 *   4. Todo bien -> muestra la página (children).
 * OJO: es una protección de interfaz. La seguridad real (token y validación en servidor) es de la Entrega 2.
 */

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { buttonStyles } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import { useAuth } from "@/context/AuthContext";
import type { Role } from "@/types";

interface RoleGuardProps {
  roles: Role[]; // perfiles que pueden ver la página
  children: ReactNode;
}

// Sin sesión: manda a /login (y luego regresa aquí). Con rol incorrecto: "Sin permisos".
export default function RoleGuard({ roles, children }: RoleGuardProps) {
  const { user, isReady } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // La redirección se hace en un efecto (después de dibujar), no durante el dibujo.
  // router.replace cambia de página sin dejar esta en el historial ("atrás" no vuelve aquí).
  // encodeURIComponent convierte la ruta en texto seguro para ponerlo dentro de una URL.
  useEffect(() => {
    if (isReady && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [isReady, user, pathname, router]);

  if (!isReady || !user) return <Spinner label="Verificando sesión..." />;

  // includes() pregunta si el rol del usuario está en la lista de permitidos.
  if (!roles.includes(user.role)) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="Sin permisos"
          description="Tu perfil no tiene acceso a esta sección."
          action={
            <Link href="/" className={buttonStyles({ variant: "outline" })}>
              Ir al inicio
            </Link>
          }
        />
      </div>
    );
  }

  // <>...</> es un "fragmento": agrupa sin agregar etiquetas HTML.
  return <>{children}</>;
}
