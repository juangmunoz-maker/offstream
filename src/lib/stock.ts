/**
 * CÁLCULOS DE INVENTARIO (stock).
 * Funciones pequeñas que reciben un producto y responden preguntas sobre su stock.
 * Están aquí para no repetir esta lógica en cada componente.
 */

import type { Product, Size } from "@/types";
import { LOW_STOCK_THRESHOLD } from "./constants";

// Stock de una talla concreta. find() busca la talla; "?." evita error si no existe;
// "?? 0" significa "si no hay resultado, usa 0".
export const getSizeStock = (product: Product, size: Size) =>
  product.sizes.find((s) => s.size === size)?.stock ?? 0;

// Suma el stock de todas las tallas. reduce() recorre la lista acumulando un total.
export const getTotalStock = (product: Product) =>
  product.sizes.reduce((sum, s) => sum + s.stock, 0);

// ¿Está agotado? (no queda ninguna unidad en ninguna talla)
export const isSoldOut = (product: Product) => getTotalStock(product) === 0;

// "Últimas unidades": quedan pocas en total (umbral por talla x 2 = 6).
export const isLowStock = (product: Product) => {
  const total = getTotalStock(product);
  return total > 0 && total <= LOW_STOCK_THRESHOLD * 2;
};
