"use client";

/**
 * PANTALLA DE INGRESO (simulada): dos tarjetas, Cliente y Administrador.
 * Después de ingresar vuelve a la página que se quería abrir (?next=...) o va a la de su rol.
 */

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import type { Role } from "@/types";

// Datos de las tarjetas. Se dibujan con map() para no repetir el mismo JSX dos veces.
const PROFILES: { role: Role; title: string; description: string }[] = [
  {
    role: "customer",
    title: "Cliente",
    description: "Explora el catálogo, compra y consulta tu historial de pedidos.",
  },
  {
    role: "admin",
    title: "Administrador",
    description: "Consulta todos los pedidos de la tienda y su detalle.",
  },
];

// A dónde ir después de ingresar si no hay ?next.
const HOME_BY_ROLE: Record<Role, string> = {
  customer: "/catalogo",
  admin: "/admin/pedidos",
};

export default function LoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, login } = useAuth();
  // Qué botón está cargando (para mostrar "Ingresando..." y deshabilitar ambos).
  const [loadingRole, setLoadingRole] = useState<Role | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Solo se aceptan rutas internas para evitar redirecciones a otros sitios.
  // Seguridad: solo aceptamos rutas internas (empiezan por "/" pero no por "//"),
  // para que nadie pueda redirigir a otro sitio web con un enlace trampa.
  const nextParam = searchParams.get("next");
  const next = nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : null;

  // try/catch: "intenta" ingresar; si algo falla, el catch muestra el error.
  const handleLogin = async (role: Role) => {
    setLoadingRole(role);
    setError(null);
    try {
      const logged = await login(role);
      router.replace(next ?? HOME_BY_ROLE[logged.role]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo iniciar sesión.");
      setLoadingRole(null);
    }
  };

  return (
    <div className="container-page max-w-3xl py-16 md:py-24">
      <p className="eyebrow">Acceso de demostración</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Ingresar</h1>
      <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-muted">
        Esta entrega usa un inicio de sesión simulado. Elige un perfil para continuar.
      </p>

      {user && (
        <p className="mt-6 text-xs text-muted">
          Sesión actual: <span className="font-medium text-ink">{user.full_name}</span>. Elegir otro perfil la reemplaza.
        </p>
      )}

      {next && (
        <p className="mt-6 border-l-2 border-ink pl-3 text-xs text-ink-soft">
          Inicia sesión para continuar.
        </p>
      )}

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {PROFILES.map((profile) => (
          <div key={profile.role} className="flex flex-col border border-line p-8">
            <p className="text-xl font-black tracking-tight">{profile.title}</p>
            <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-muted">
              {profile.description}
            </p>
            <Button
              className="mt-8"
              fullWidth
              disabled={loadingRole !== null}
              onClick={() => handleLogin(profile.role)}
            >
              {loadingRole === profile.role ? "Ingresando..." : `Entrar como ${profile.title.toLowerCase()}`}
            </Button>
          </div>
        ))}
      </div>

      {error && (
        <p role="alert" className="mt-6 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
