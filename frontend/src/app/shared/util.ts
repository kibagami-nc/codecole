import { HttpErrorResponse } from '@angular/common/http';

/** Extrait un message lisible d'une erreur (HttpErrorResponse ou Error). */
export function humanError(e: unknown): string {
  if (e instanceof HttpErrorResponse) {
    if (e.error && typeof e.error === 'object' && 'message' in e.error) {
      return String((e.error as { message: unknown }).message);
    }
    if (e.status === 0) {
      return 'Serveur injoignable. Vérifiez que le backend est démarré (ou passez en mode démo).';
    }
    return e.message;
  }
  if (e instanceof Error) {
    return e.message;
  }
  return 'Une erreur est survenue.';
}
