/**
 * FORMULARIO DE DATOS DE ENTREGA. Solo dibuja los campos: los valores, los errores y qué
 * hacer al escribir los recibe del padre (CheckoutView). Componente "controlado".
 */

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { COLOMBIA_DEPARTMENTS } from "@/lib/constants";
import type { DeliveryErrors } from "@/lib/validators";
import type { DeliveryData } from "@/types";

interface DeliveryFormProps {
  values: DeliveryData;
  errors: DeliveryErrors; // solo los errores que se deben mostrar
  onChange: (field: keyof DeliveryData, value: string) => void;
  onBlur: (field: keyof DeliveryData) => void;
}

export default function DeliveryForm({ values, errors, onChange, onBlur }: DeliveryFormProps) {
  // Props comunes de cada campo: valor, cambio, salida del campo y error.
  // Ayudante: arma las props comunes de cada campo para no repetirlas 6 veces.
  // Se usa con "...field("shipping_city")", que reparte esas props dentro del <Input>.
  const field = (name: keyof DeliveryData) => ({
    name,
    value: values[name],
    error: errors[name],
    onBlur: () => onBlur(name),
    onChange: (e: { target: { value: string } }) => onChange(name, e.target.value),
  });

  return (
    <fieldset className="grid gap-6 sm:grid-cols-2">
      <legend className="sr-only">Datos de entrega</legend>
      <div className="sm:col-span-2">
        <Input label="Nombre de quien recibe" autoComplete="name" {...field("shipping_name")} />
      </div>
      <Input
        label="Celular"
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="3001234567"
        maxLength={13}
        {...field("shipping_phone")}
      />
      <Input label="Ciudad" autoComplete="address-level2" {...field("shipping_city")} />
      <div className="sm:col-span-2">
        <Input
          label="Dirección"
          autoComplete="street-address"
          placeholder="Calle 5 #10-20, Apto 301"
          {...field("shipping_address")}
        />
      </div>
      <div className="sm:col-span-2">
        <Select label="Departamento" options={COLOMBIA_DEPARTMENTS} {...field("shipping_department")} />
      </div>
      <div className="sm:col-span-2">
        <Textarea
          label="Notas de entrega (opcional)"
          placeholder="Ej.: dejar con el portero"
          hint={`${values.shipping_notes.length}/200`}
          {...field("shipping_notes")}
        />
      </div>
    </fieldset>
  );
}
