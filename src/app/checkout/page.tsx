/**
 * RUTA /checkout: solo para clientes. RoleGuard se encarga de la protección.
 */

import RoleGuard from "@/components/auth/RoleGuard";
import CheckoutView from "@/components/checkout/CheckoutView";

export default function CheckoutPage() {
  return (
    <RoleGuard roles={["customer"]}>
      <CheckoutView />
    </RoleGuard>
  );
}
