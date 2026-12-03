/**
 * HOOK useAsync: carga datos y maneja los estados de carga, error y reintento.
 * Un "hook" es una función que empieza por "use" y usa los hooks de React (useState, useEffect).
 * Lo usan todas las pantallas que piden datos a un servicio. Devuelve:
 *   data    -> los datos cuando llegan (null mientras tanto)
 *   loading -> true mientras se espera
 *   error   -> el mensaje si algo falló
 *   reload  -> función para volver a intentar (botón "Reintentar")
 * Ejemplo de uso:
 *   const load = useCallback(() => getProducts(), []);
 *   const { data, loading, error, reload } = useAsync(load);
 */

import { useCallback, useEffect, useState } from "react";

// La forma del estado interno. <T> = el tipo de los datos (Product[], Order, etc.).
interface AsyncState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

// `load` debe ser estable (useCallback). Cuando cambia, se vuelve a cargar.
export function useAsync<T>(load: () => Promise<T>) {
  // useState guarda un valor; cuando cambia con setState, React vuelve a dibujar el componente.
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    error: null,
    loading: true,
  });
  // Contador de intentos. Cambiarlo obliga a cargar otra vez (así funciona reload).
  const [attempt, setAttempt] = useState(0);

  // useEffect ejecuta este código DESPUÉS de dibujar, y otra vez cada vez que cambie
  // alguna de sus dependencias: [load, attempt] (ver la última línea del efecto).
  useEffect(() => {
    // Si el usuario cambia los filtros rápido, puede llegar una respuesta vieja tarde.
    // Esta bandera permite ignorarla.
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reinicia el estado de carga en cada consulta
    setState((prev) => ({ ...prev, loading: true, error: null }));

    // Llama a la función que trae los datos. .then = cuando funciona; .catch = cuando falla.
    load()
      .then((data) => {
        if (!cancelled) setState({ data, error: null, loading: false });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message =
          err instanceof Error ? err.message : "Ocurrió un error inesperado.";
        setState({ data: null, error: message, loading: false });
      });

    // Función de limpieza: React la ejecuta antes de repetir el efecto o al salir de la página.
    return () => {
      cancelled = true; // ignora respuestas viejas
    };
  }, [load, attempt]);

  // reload suma 1 al contador -> cambia una dependencia -> el useEffect vuelve a cargar.
  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  // "...state" copia data, error y loading dentro del objeto que devolvemos.
  return { ...state, reload };
}
