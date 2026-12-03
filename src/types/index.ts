/**
 * TIPOS DEL PROYECTO (el "contrato" de los datos).
 * Un tipo describe la FORMA que tiene un dato: qué campos lleva y de qué clase es cada uno.
 * TypeScript usa estos tipos para avisarte en el editor si escribes un campo que no existe
 * o si pasas un texto donde va un número, antes de ejecutar la app.
 * Los nombres van en inglés y snake_case, igual que las tablas del PDF del curso,
 * para que en la Entrega 2 la base de datos PostgreSQL use exactamente los mismos nombres.
 */

// Un "type" con valores entre comillas y | significa "solo puede ser uno de estos".
export type Role = "customer" | "admin";
export type Size = "S" | "M" | "L" | "XL";
export type OrderStatus = "pending" | "shipped" | "delivered";

// Un usuario (tabla users). Una "interface" describe un objeto: campo: tipo.
export interface User {
  id: number;
  full_name: string;
  email: string;
  role: Role;
  created_at: string;
}

// Una categoría de productos (tabla categories). slug = nombre para URLs, sin espacios.
export interface Category {
  id: number;
  name: string;
  slug: string;
}

// Cuántas unidades hay de UNA talla. En la base de datos será la tabla product_sizes.
export interface ProductSize {
  size: Size;
  stock: number;
}

// Un producto (tabla products). category_id apunta a Category.id (clave foránea).
export interface Product {
  id: number;
  category_id: number;
  name: string;
  description: string;
  price: number; // COP
  image_url: string;
  sizes: ProductSize[]; // en el backend: tabla product_sizes
  is_active: boolean;
  created_at: string;
}

// Los datos que el cliente llena en el formulario de entrega (checkout).
export interface DeliveryData {
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_department: string;
  shipping_notes: string;
}

// Una línea de un pedido (tabla order_items): qué producto, qué talla, cuántos y a qué precio.
export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  size: Size;
  quantity: number;
  unit_price: number; // precio vigente al momento del pedido
}

// "extends DeliveryData" = un pedido tiene TODOS los campos de entrega, más los suyos.
// Así no repetimos los seis campos shipping_*.
export interface Order extends DeliveryData {
  id: number;
  user_id: number;
  status: OrderStatus;
  total: number;
  created_at: string;
  items: OrderItem[];
}

// Un pedido con el nombre y correo del cliente pegados (para la vista de administrador).
export interface OrderWithCustomer extends Order {
  customer_name: string;
  customer_email: string;
}

// Los filtros del catálogo. El "?" significa que el campo es opcional.
export interface ProductFilters {
  search?: string;
  category_id?: number | null;
  min_price?: number | null;
  max_price?: number | null;
}

// Una línea del carrito. Vive solo en el navegador (localStorage), no en la base de datos.
export interface CartItem {
  product_id: number;
  name: string;
  image_url: string;
  size: Size;
  unit_price: number; // solo para mostrar; el total real lo calcula createOrder
  max_stock: number;
  quantity: number;
}

// Lo que el navegador envía para crear un pedido.
// OJO: no lleva precios ni total. El precio lo decide createOrder (regla de negocio del PDF).
export interface CreateOrderPayload {
  user_id: number;
  delivery: DeliveryData;
  items: { product_id: number; size: Size; quantity: number }[];
}