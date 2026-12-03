/**
 * ESTADO DE ERROR con botón "Reintentar". onRetry suele ser la función reload de useAsync.
 * role="alert" hace que los lectores de pantalla anuncien el error.
 */

import Button from "./Button";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center py-20 text-center"
    >
      <p className="eyebrow">Algo salió mal</p>
      <p className="mt-4 text-sm text-ink-soft">{message}</p>
      {onRetry && (
        <div className="mt-8">
          <Button variant="outline" onClick={onRetry}>
            Reintentar
          </Button>
        </div>
      )}
    </div>
  );
}
