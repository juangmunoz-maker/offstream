/**
 * AYUDANTES PARA localStorage (la memoria del navegador que sobrevive al recargar).
 * ¿Por qué no usar localStorage directamente?
 * 1. Next.js también ejecuta código en el SERVIDOR, donde no existe "window" ni localStorage.
 *    Por eso preguntamos typeof window === "undefined" antes de usarlo.
 * 2. localStorage solo guarda TEXTO. Con JSON.stringify convertimos objetos a texto
 *    y con JSON.parse los convertimos de vuelta.
 * 3. Puede fallar (modo incógnito, memoria llena). El try/catch evita que la app se rompa.
 * <T> es un "genérico": la función sirve para cualquier tipo de dato y lo conserva.
 */

// Lee una llave. Si no existe o falla, devuelve el valor por defecto (fallback).
export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

// Guarda un valor convirtiéndolo a texto JSON.
export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // almacenamiento lleno o bloqueado: se ignora
  }
}

// Borra una llave (se usa al cerrar sesión).
export function removeStorage(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // se ignora
  }
}