/**
 * SERVICIO DE PEDIDOS: consultar y crear pedidos.
 * Los pedidos de ejemplo vienen de orders.json; los que se crean en la demo se guardan
 * en localStorage (llave offstream_orders) y se suman a los del JSON.
 */

import { products, seedOrders, users } from "@/data";
import { STORAGE_KEYS } from "@/lib/constants";
import { simulateRequest } from "@/lib/simulation";
import { readStorage, writeStorage } from "@/lib/storage";
import type {
  CreateOrderPayload,
  Order,
  OrderItem,
  OrderWithCustomer,
} from "@/types";

// Pedidos del JSON + pedidos creados en esta demo (localStorage), del más reciente al más antiguo.
// Junta los del JSON con los creados. [...a, ...b] une dos listas.
// sort() ordena por fecha: localeCompare compara textos (las fechas ISO se ordenan bien como texto).
function readAllOrders(): Order[] {
  const created = readStorage<Order[]>(STORAGE_KEYS.orders, []);
  return [...seedOrders, ...created].sort((a, b) =>
    b.created_at.localeCompare(a.created_at),
  );
}

// Agrega al pedido el nombre y correo del cliente (lo necesita la vista de administrador).
// En la base de datos esto será un JOIN entre orders y users.
function withCustomer(order: Order): OrderWithCustomer {
  const customer = users.find((u) => u.id === order.user_id);
  return {
    ...order,
    customer_name: customer?.full_name ?? "Cliente",
    customer_email: customer?.email ?? "",
  };
}

// Pedidos de un cliente (página Mis pedidos).
export function getOrdersByUser(user_id: number): Promise<Order[]> {
  return simulateRequest(() =>
    readAllOrders().filter((o) => o.user_id === user_id),
  );
}

// Todos los pedidos con datos del cliente (página de administrador).
export function getAllOrders(): Promise<OrderWithCustomer[]> {
  return simulateRequest(() => readAllOrders().map(withCustomer));
}

// Un pedido por número, o null si no existe.
export function getOrderById(id: number): Promise<Order | null> {
  return simulateRequest(() => readAllOrders().find((o) => o.id === id) ?? null);
}

// Imita la regla del servidor: el cliente solo envía product_id, size y quantity.
// El precio y el total se calculan aquí, y el stock se valida antes de confirmar.
export function createOrder(payload: CreateOrderPayload): Promise<Order> {
  return simulateRequest(() => {
    // "throw" lanza un error: la función se detiene y el checkout muestra el mensaje.
    if (payload.items.length === 0) throw new Error("El carrito está vacío.");

    const all = readAllOrders();
    // Número del pedido nuevo: el mayor que exista + 1 (el primero nuevo será el #1006).
    // flatMap junta los ítems de todos los pedidos en una sola lista para sacar el siguiente id de ítem.
    const order_id = Math.max(1000, ...all.map((o) => o.id)) + 1;
    let next_item_id = Math.max(0, ...all.flatMap((o) => o.items.map((i) => i.id))) + 1;

    // map() transforma cada línea enviada (id, talla, cantidad) en un OrderItem completo.
    const items: OrderItem[] = payload.items.map((line) => {
      // Buscamos el producto en NUESTROS datos, no confiamos en lo que mande el navegador.
      const product = products.find((p) => p.id === line.product_id);
      if (!product) throw new Error("Uno de los productos ya no está disponible.");

      // Validación de stock: la cantidad debe ser entera, al menos 1 y no más de lo disponible.
      const available = product.sizes.find((s) => s.size === line.size)?.stock ?? 0;
      if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > available) {
        throw new Error(
          `Stock insuficiente para ${product.name} (talla ${line.size}). Disponibles: ${available}.`,
        );
      }

      return {
        id: next_item_id++,
        order_id,
        product_id: product.id,
        product_name: product.name,
        size: line.size,
        quantity: line.quantity,
        // El precio sale del producto (precio vigente), NO del carrito.
        unit_price: product.price,
      };
    });

    // El total se calcula aquí sumando precio x cantidad de cada línea.
    const total = items.reduce((sum, i) => sum + i.unit_price * i.quantity, 0);

    const order: Order = {
      id: order_id,
      user_id: payload.user_id,
      status: "pending",
      total,
      ...payload.delivery,
      created_at: new Date().toISOString(),
      items,
    };

    const created = readStorage<Order[]>(STORAGE_KEYS.orders, []);
    // Guardamos el pedido nuevo junto a los otros creados en esta demo.
    // Nota: el stock NO se descuenta (supuesto de la Entrega 1; lo hará el backend).
    writeStorage(STORAGE_KEYS.orders, [...created, order]);
    return order;
  });
}