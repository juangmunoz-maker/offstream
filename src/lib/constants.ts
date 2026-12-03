/**
 * CONSTANTES: valores fijos que se usan en varios archivos.
 * Tenerlos en un solo lugar evita errores de escritura y facilita cambiarlos.
 */

import type { OrderStatus, Size } from "@/types";

// Orden en que se muestran las tallas en los botones.
export const SIZES: Size[] = ["S", "M", "L", "XL"];

// Desde cuántas unidades o menos decimos "quedan pocas".
export const LOW_STOCK_THRESHOLD = 3;

// Nombres de las "llaves" con que guardamos cosas en localStorage (memoria del navegador).
// "as const" hace que los valores no se puedan cambiar.
export const STORAGE_KEYS = {
  session: "offstream_session",
  cart: "offstream_cart",
  orders: "offstream_orders",
  force_error: "offstream_force_error",
} as const;

// Traduce el estado guardado en inglés al texto que ve el usuario.
// Record<OrderStatus, string> = un objeto con una llave por cada estado posible.
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pendiente",
  shipped: "Enviado",
  delivered: "Entregado",
};

// Opciones del select de departamento en el checkout.
export const COLOMBIA_DEPARTMENTS = [
  "Amazonas", "Antioquia", "Arauca", "Atlántico", "Bogotá D.C.", "Bolívar",
  "Boyacá", "Caldas", "Caquetá", "Casanare", "Cauca", "Cesar", "Chocó",
  "Córdoba", "Cundinamarca", "Guainía", "Guaviare", "Huila", "La Guajira",
  "Magdalena", "Meta", "Nariño", "Norte de Santander", "Putumayo", "Quindío",
  "Risaralda", "San Andrés y Providencia", "Santander", "Sucre", "Tolima",
  "Valle del Cauca", "Vaupés", "Vichada",
];