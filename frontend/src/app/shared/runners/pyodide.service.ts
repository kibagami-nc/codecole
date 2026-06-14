import { Injectable, signal } from '@angular/core';
import { RunResult } from './runner.types';

interface WorkerReply {
  id: number;
  stdout: string;
  error: string | null;
}

/**
 * Pilote le worker Pyodide depuis le thread principal.
 * - Chargement paresseux (le worker ne télécharge Pyodide qu'à la 1re exécution).
 * - Timeout + terminate pour interrompre une boucle infinie.
 */
@Injectable({ providedIn: 'root' })
export class PyodideService {
  /** true pendant une exécution (ou le chargement initial). */
  readonly busy = signal(false);
  /** true une fois Pyodide chargé au moins une fois. */
  readonly ready = signal(false);

  private worker: Worker | null = null;
  private seq = 0;
  private pending = new Map<number, (r: RunResult) => void>();

  async run(code: string, timeoutMs = 10000): Promise<RunResult> {
    const worker = this.ensureWorker();
    const id = ++this.seq;
    this.busy.set(true);

    // Au premier lancement, Pyodide se télécharge (~plusieurs Mo) : on laisse
    // un délai généreux. Une fois chaud, on applique la limite anti-boucle.
    const limit = this.ready() ? timeoutMs : Math.max(timeoutMs, 45000);

    return new Promise<RunResult>((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          this.terminate();
          this.busy.set(false);
          reject(new Error('Temps dépassé (boucle infinie ?). Exécution interrompue.'));
        }
      }, limit);

      this.pending.set(id, (result) => {
        clearTimeout(timer);
        this.busy.set(false);
        this.ready.set(true);
        resolve(result);
      });

      worker.postMessage({ id, code });
    });
  }

  private ensureWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker(new URL('./pyodide.worker', import.meta.url));
      this.worker.onmessage = (event: MessageEvent<WorkerReply>) => {
        const { id, stdout, error } = event.data;
        const resolve = this.pending.get(id);
        if (resolve) {
          this.pending.delete(id);
          resolve({ stdout, error });
        }
      };
      this.worker.onerror = () => {
        // En cas d'erreur fatale du worker, on réinitialise les attentes.
        for (const resolve of this.pending.values()) {
          resolve({ stdout: '', error: "Erreur de l'environnement Python." });
        }
        this.pending.clear();
        this.busy.set(false);
      };
    }
    return this.worker;
  }

  private terminate(): void {
    this.worker?.terminate();
    this.worker = null;
    this.ready.set(false);
  }
}
