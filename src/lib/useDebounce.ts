/**
 * HOOK useDebounce: espera a que un valor deje de cambiar antes de usarlo.
 * En el buscador del catálogo evita "consultar" con cada letra: solo consulta
 * cuando el usuario deja de escribir durante 350 ms.
 */

import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // Programa la actualización para dentro de "delay" milisegundos...
    const timer = setTimeout(() => setDebounced(value), delay);
    // ...pero si el valor vuelve a cambiar antes, se cancela el temporizador anterior.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
