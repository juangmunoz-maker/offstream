/**
 * VALIDACIONES DEL FORMULARIO DE ENTREGA (checkout).
 * validateDelivery es una "función pura": recibe los valores y devuelve un objeto de errores,
 * sin tocar la pantalla. Si el objeto está vacío, el formulario es válido.
 * Ejemplo de resultado: { shipping_phone: "Ingresa un celular de 10 dígitos que empiece por 3." }
 * Por ser pura, en la Entrega 2 la misma lógica se puede repetir en el servidor.
 */

import type { DeliveryData } from "@/types";

// Partial = todos los campos son opcionales. keyof DeliveryData = los nombres de los campos.
// Resultado: un objeto que PUEDE tener un mensaje por cada campo del formulario.
export type DeliveryErrors = Partial<Record<keyof DeliveryData, string>>;

// Valores iniciales del formulario (todo vacío).
export const emptyDelivery: DeliveryData = {
  shipping_name: "",
  shipping_phone: "",
  shipping_address: "",
  shipping_city: "",
  shipping_department: "",
  shipping_notes: "",
};

// Expresiones regulares (patrones de texto):
// NAME_REGEX: solo letras (con tildes y ñ), espacios, apóstrofo, punto y guion.
const NAME_REGEX = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'.-]+$/;
// PHONE_REGEX: ^ inicio, 3 el primer dígito, \d{9} nueve dígitos más, $ fin -> celular colombiano.
const PHONE_REGEX = /^3\d{9}$/;

export function validateDelivery(values: DeliveryData): DeliveryErrors {
  const errors: DeliveryErrors = {};

  // trim() quita los espacios al inicio y al final. Cada campo se revisa con if / else if:
  // se guarda solo el PRIMER error que encuentre en ese campo.
  const name = values.shipping_name.trim();
  if (!name) errors.shipping_name = "Escribe el nombre de quien recibe.";
  else if (name.length < 3) errors.shipping_name = "El nombre debe tener al menos 3 caracteres.";
  else if (!NAME_REGEX.test(name)) errors.shipping_name = "El nombre solo puede tener letras y espacios.";

  // replace(/\s/g, "") quita TODOS los espacios, por si escriben "300 123 4567".
  const phone = values.shipping_phone.replace(/\s/g, "");
  if (!phone) errors.shipping_phone = "Escribe un número de celular.";
  else if (!PHONE_REGEX.test(phone)) errors.shipping_phone = "Ingresa un celular de 10 dígitos que empiece por 3.";

  const address = values.shipping_address.trim();
  if (!address) errors.shipping_address = "Escribe la dirección de entrega.";
  else if (address.length < 6) errors.shipping_address = "La dirección es muy corta.";

  const city = values.shipping_city.trim();
  if (!city) errors.shipping_city = "Escribe la ciudad.";
  else if (city.length < 2) errors.shipping_city = "La ciudad es muy corta.";

  if (!values.shipping_department) errors.shipping_department = "Selecciona un departamento.";

  if (values.shipping_notes.length > 200) errors.shipping_notes = "Máximo 200 caracteres.";

  return errors;
}

// Object.keys(errors) da la lista de campos con error. Si hay al menos uno, hay errores.
export const hasErrors = (errors: DeliveryErrors) => Object.keys(errors).length > 0;