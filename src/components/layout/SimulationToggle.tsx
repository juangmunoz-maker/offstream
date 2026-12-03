"use client";

/**
 * INTERRUPTOR DE LA DEMO: al marcarlo, guarda offstream_force_error = true y
 * todas las cargas siguientes fallan (para mostrar el estado de error y el botón Reintentar).
 */

import { useEffect, useState } from "react";
import { isForcedErrorOn, setForcedError } from "@/lib/simulation";

export default function SimulationToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    // Al montar, leemos si el interruptor quedó encendido antes.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage solo existe en el navegador
    setOn(isForcedErrorOn());
  }, []);

  // Al hacer clic: se guarda en localStorage y se actualiza la casilla.
  const toggle = (checked: boolean) => {
    setForcedError(checked);
    setOn(checked);
  };

  return (
    <label className="flex cursor-pointer items-start gap-3 text-xs text-muted">
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => toggle(e.target.checked)}
        className="mt-0.5 h-4 w-4 accent-ink"
      />
      <span>
        <span className="block font-medium text-ink">
          Modo demo: simular error del servidor
        </span>
        Las próximas cargas fallarán hasta que lo desactives.
      </span>
    </label>
  );
}
