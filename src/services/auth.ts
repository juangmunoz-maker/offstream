/**
 * SERVICIO DE AUTENTICACIÓN (simulado).
 * No hay contraseñas: se elige un perfil y se devuelve el primer usuario de prueba con ese rol.
 * En la Entrega 2 esta función hará POST /auth/login al backend.
 */

import { users } from "@/data";
import { wait } from "@/lib/simulation";
import type { Role, User } from "@/types";

// Login falso: devuelve el usuario de prueba del perfil elegido.
// En la Entrega 2 será POST /auth/login.
export async function loginAsRole(role: Role): Promise<User> {
  // Pequeña espera para que se vea el estado "Ingresando...".
  await wait(300);
  // find() recorre la lista y devuelve el primer elemento que cumpla la condición.
  const user = users.find((u) => u.role === role);
  if (!user) throw new Error("No hay usuarios de prueba para este perfil.");
  return user;
}