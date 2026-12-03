/**
 * SIMULACIÓN DE UN SERVIDOR.
 * En la Entrega 1 no hay backend, pero queremos que la app se comporte como si lo hubiera:
 * que tarde un poco (estado de carga) y que a veces falle (estado de error).
 * El interruptor del footer guarda "offstream_force_error = true" para forzar errores en la demo.
 */

import { STORAGE_KEYS } from "./constants";
import { readStorage, writeStorage } from "./storage";

export const NETWORK_ERROR_MESSAGE =
  "No pudimos conectar con el servidor. Intenta de nuevo.";

// Devuelve una promesa que se cumple después de "ms" milisegundos. Sirve para esperar.
export const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

// ¿Está encendido el interruptor de error del footer?
export const isForcedErrorOn = () =>
  readStorage<boolean>(STORAGE_KEYS.force_error, false);

export const setForcedError = (on: boolean) =>
  writeStorage(STORAGE_KEYS.force_error, on);

/**
 * Simula una petición HTTP: espera, puede fallar y devuelve los datos.
 * En la Entrega 2 cada servicio reemplaza esto por fetch().
 */
// "async" permite usar "await" adentro: esperar una promesa sin bloquear la página.
export async function simulateRequest<T>(getData: () => T, ms = 500): Promise<T> {
  // 1. Espera medio segundo, como si la petición viajara por internet.
  await wait(ms);
  // 2. Si el modo error está activo, lanza un error. Quien llamó lo atrapa y muestra ErrorState.
  if (isForcedErrorOn()) throw new Error(NETWORK_ERROR_MESSAGE);
  // 3. Si todo va bien, devuelve los datos.
  return getData();
}