/**
 * ESTADO DE CARGA: círculo que gira + texto. role="status" avisa a lectores de pantalla.
 */

export default function Spinner({ label = "Cargando..." }: { label?: string }) {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-3 py-24 text-sm text-muted"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-ink" />
      {label}
    </div>
  );
}
