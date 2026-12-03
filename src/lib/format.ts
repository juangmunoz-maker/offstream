/**
 * FORMATO DE NÚMEROS Y FECHAS para mostrarlos en español de Colombia.
 * Intl es una herramienta que trae JavaScript para formatear según el país.
 */

// Convierte 219900 en "$ 219.900" (pesos colombianos, sin decimales).
const copFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

// Convierte una fecha en "14 de septiembre de 2026", con la hora de Bogotá.
const dateFormatter = new Intl.DateTimeFormat("es-CO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Bogota",
});

export const formatCOP = (value: number) => copFormatter.format(value);
export const formatDate = (iso: string) => dateFormatter.format(new Date(iso));
// 1001 -> "#1001"
export const formatOrderCode = (id: number) => `#${id}`;