/**
 * SERVICIO DE PRODUCTOS. Los componentes piden productos SOLO a través de estas funciones.
 * Hoy filtran el JSON; en la Entrega 2 harán GET /products?search=...&category_id=...
 * y los componentes no tendrán que cambiar, porque las funciones devuelven lo mismo.
 */

import { products } from "@/data";
import { simulateRequest } from "@/lib/simulation";
import type { Product, ProductFilters } from "@/types";

// Pasa a minúsculas y quita las tildes: "Desvío" -> "desvio".
// Así buscar "desvio" encuentra "Desvío".
const normalize = (text: string) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  return simulateRequest(() => {
    // Desestructuración: saca cada campo del objeto filters en su propia variable.
    const { search, category_id, min_price, max_price } = filters;
    const query = search ? normalize(search.trim()) : "";

    // filter() se queda solo con los productos para los que la función devuelve true.
    // Cada "if" descarta el producto si no cumple un filtro. "!= null" = el filtro viene definido.
    return products.filter((p) => {
      if (!p.is_active) return false;
      if (query && !normalize(p.name).includes(query)) return false;
      if (category_id != null && p.category_id !== category_id) return false;
      if (min_price != null && p.price < min_price) return false;
      if (max_price != null && p.price > max_price) return false;
      return true;
    });
  });
}

// Devuelve el producto o null si no existe (la página muestra "Producto no encontrado").
export function getProductById(id: number): Promise<Product | null> {
  return simulateRequest(
    () => products.find((p) => p.id === id && p.is_active) ?? null,
  );
}