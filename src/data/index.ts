/**
 * PUNTO DE ENTRADA DE LOS DATOS SIMULADOS.
 * Importa los archivos JSON y les pone su tipo de TypeScript.
 * "usersJson as User[]" le dice a TypeScript: "confía, esto es una lista de User".
 * Los archivos .json no admiten comentarios, por eso la explicación va aquí:
 * - users.json: 3 usuarios (admin id 1, Camila id 2, Santiago id 3).
 * - categories.json: Hoodies, Joggers, Camisetas.
 * - products.json: 10 productos con stock por talla. El id 4 está agotado a propósito.
 * - orders.json: 5 pedidos de ejemplo (#1001 a #1005) con sus ítems.
 * IMPORTANTE: solo los servicios (src/services) importan este archivo. Los componentes nunca.
 */

import type { Category, Order, Product, User } from "@/types";
import usersJson from "./users.json";
import categoriesJson from "./categories.json";
import productsJson from "./products.json";
import ordersJson from "./orders.json";

export const users = usersJson as User[];
export const categories = categoriesJson as Category[];
export const products = productsJson as Product[];
export const seedOrders = ordersJson as Order[];