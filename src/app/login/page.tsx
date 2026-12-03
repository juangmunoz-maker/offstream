/**
 * RUTA /login. Envuelve LoginView en Suspense porque LoginView lee la URL (useSearchParams).
 * Con cacheComponents activo, Next exige Suspense alrededor de lo que depende de la URL;
 * mientras tanto muestra el fallback (el spinner).
 */

import { Suspense } from "react";
import LoginView from "@/components/auth/LoginView";
import Spinner from "@/components/ui/Spinner";

export default function LoginPage() {
  // Suspense es obligatorio porque LoginView usa useSearchParams.
  return (
    <Suspense fallback={<Spinner />}>
      <LoginView />
    </Suspense>
  );
}
