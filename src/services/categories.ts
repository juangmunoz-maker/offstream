/**
 * SERVICIO DE CATEGORÍAS.
 * Hoy devuelve el JSON con latencia simulada. En la Entrega 2: GET /categories.
 */

import { categories } from "@/data";
import { simulateRequest } from "@/lib/simulation";
import type { Category } from "@/types";

export function getCategories(): Promise<Category[]> {
  return simulateRequest(() => categories);
}