/**
 * HOOK useMounted: ¿ya terminó React de "hidratar" la página?
 * HIDRATAR: Next.js genera el HTML en el servidor y luego, en el navegador, React lo "conecta"
 * con el JavaScript. Para que funcione, el primer dibujo en el navegador debe ser IGUAL al del servidor.
 * El servidor no tiene localStorage (no sabe si hay sesión ni carrito). Por eso useAuth y useCart
 * usan este hook: mientras se hidrata devuelven "sin sesión / carrito vacío" como el servidor,
 * y un instante después los datos reales. Así se evita el error de hidratación.
 * useSyncExternalStore acepta un valor para el servidor (false) y otro para el navegador (true).
 */

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// false mientras React hidrata el HTML del servidor; true después.
// Evita diferencias entre servidor y cliente al leer datos de localStorage.
export function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
