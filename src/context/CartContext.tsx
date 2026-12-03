"use client";

/**
 * CONTEXTO DEL CARRITO (con useReducer, persistido en localStorage).
 * useReducer sirve cuando el estado cambia de varias formas. En vez de muchos setState,
 * hay UNA función (cartReducer) que recibe el carrito actual + una "acción" y devuelve
 * el carrito nuevo. Para cambiar el carrito se "despacha" una acción: dispatch({ type: "add", ... }).
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { readStorage, writeStorage } from "@/lib/storage";
import { useMounted } from "@/lib/useMounted";
import type { CartItem, Size } from "@/types";

// Omit<CartItem, "quantity"> = un CartItem sin el campo quantity (la cantidad va aparte).
type NewCartItem = Omit<CartItem, "quantity">;

// Las 5 acciones posibles. Cada una lleva "type" y los datos que necesita.
type CartAction =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; item: NewCartItem; quantity: number }
  | { type: "set_quantity"; product_id: number; size: Size; quantity: number }
  | { type: "remove"; product_id: number; size: Size }
  | { type: "clear" };

// Obliga a que la cantidad quede entre 1 y el máximo (el stock). Nunca se pide más de lo que hay.
const clamp = (quantity: number, max: number) =>
  Math.max(1, Math.min(quantity, max));

// Una línea del carrito = producto + talla. El hoodie M y el hoodie L son líneas distintas.
const isSameLine = (item: CartItem, product_id: number, size: Size) =>
  item.product_id === product_id && item.size === size;

// EL REDUCER: función pura. No modifica el carrito viejo: siempre devuelve uno nuevo.
function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    // Reemplaza todo por el carrito guardado (al cargar la página).
    case "hydrate":
      return action.items;

    // Agregar: si la línea no existe, se añade; si existe, se suma la cantidad.
    case "add": {
      const { item, quantity } = action;
      if (item.max_stock < 1) return items;
      const exists = items.some((i) => isSameLine(i, item.product_id, item.size));
      if (!exists) {
        return [...items, { ...item, quantity: clamp(quantity, item.max_stock) }];
      }
      return items.map((i) =>
        isSameLine(i, item.product_id, item.size)
          ? { ...i, quantity: clamp(i.quantity + quantity, i.max_stock) }
          : i,
      );
    }

    // Cambiar la cantidad de una línea (botones - y + del carrito).
    case "set_quantity":
      return items.map((i) =>
        isSameLine(i, action.product_id, action.size)
          ? { ...i, quantity: clamp(action.quantity, i.max_stock) }
          : i,
      );

    // Eliminar una línea.
    case "remove":
      return items.filter((i) => !isSameLine(i, action.product_id, action.size));

    // Vaciar el carrito (después de confirmar el pedido).
    case "clear":
      return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  isReady: boolean; // false hasta leer el carrito guardado
  itemCount: number;
  subtotal: number;
  addItem: (item: NewCartItem, quantity?: number) => void;
  setQuantity: (product_id: number, size: Size, quantity: number) => void;
  removeItem: (product_id: number, size: Size) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

// El Provider guarda el carrito y lo comparte con toda la app.
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Al montar: leemos el carrito guardado (Array.isArray protege si el dato está dañado).
    const stored = readStorage<CartItem[]>(STORAGE_KEYS.cart, []);
    dispatch({ type: "hydrate", items: Array.isArray(stored) ? stored : [] });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage solo existe en el navegador
    setIsReady(true);
  }, []);

  useEffect(() => {
    // Cada vez que cambian los ítems, se guardan. Solo después de isReady, para no
    // sobrescribir lo guardado con el carrito vacío inicial.
    if (isReady) writeStorage(STORAGE_KEYS.cart, items);
  }, [items, isReady]);

  // Funciones que los componentes usan. Por dentro solo despachan acciones al reducer.
  const addItem = useCallback(
    (item: NewCartItem, quantity = 1) => dispatch({ type: "add", item, quantity }),
    [],
  );
  const setQuantity = useCallback(
    (product_id: number, size: Size, quantity: number) =>
      dispatch({ type: "set_quantity", product_id, size, quantity }),
    [],
  );
  const removeItem = useCallback(
    (product_id: number, size: Size) =>
      dispatch({ type: "remove", product_id, size }),
    [],
  );
  const clearCart = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isReady,
      // Valores calculados (no se guardan): unidades totales y subtotal.
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: items.reduce((sum, i) => sum + i.unit_price * i.quantity, 0),
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [items, isReady, addItem, setQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Hook para usar el carrito: const { items, addItem } = useCart();
export function useCart() {
  const ctx = useContext(CartContext);
  const mounted = useMounted();
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  // Durante la hidratación se devuelve un carrito vacío para coincidir con el HTML del servidor.
  return mounted ? ctx : { ...ctx, items: [], itemCount: 0, subtotal: 0, isReady: false };
}