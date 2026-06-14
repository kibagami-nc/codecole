/// <reference lib="webworker" />

// Worker module dédié à l'exécution de Python via Pyodide (WASM).
// Tourner dans un worker isole la page : une boucle infinie d'un élève peut
// être interrompue (terminate) sans figer l'onglet.
//
// On charge Pyodide par import() dynamique du module ESM depuis le CDN.
// L'URL passe par une variable pour que le bundler la laisse en import runtime.

interface PyodideLike {
  setStdout(opts: { batched: (s: string) => void }): void;
  setStderr(opts: { batched: (s: string) => void }): void;
  runPythonAsync(code: string): Promise<unknown>;
}

const PYODIDE_VERSION = '0.26.4';
const BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyodidePromise: Promise<PyodideLike> | null = null;

function getPyodide(): Promise<PyodideLike> {
  if (!pyodidePromise) {
    const moduleUrl = BASE + 'pyodide.mjs';
    pyodidePromise = import(/* @vite-ignore */ moduleUrl).then((mod) =>
      (mod as { loadPyodide: (o: { indexURL: string }) => Promise<PyodideLike> })
        .loadPyodide({ indexURL: BASE }),
    );
  }
  return pyodidePromise;
}

addEventListener('message', async (event: MessageEvent<{ id: number; code: string }>) => {
  const { id, code } = event.data;
  try {
    const pyodide = await getPyodide();
    let out = '';
    pyodide.setStdout({ batched: (s: string) => { out += s + '\n'; } });
    pyodide.setStderr({ batched: (s: string) => { out += s + '\n'; } });

    let error: string | null = null;
    try {
      await pyodide.runPythonAsync(code);
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
    }
    (postMessage as (msg: unknown) => void)({ id, stdout: out, error });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    (postMessage as (msg: unknown) => void)({
      id,
      stdout: '',
      error: "Impossible de charger l'environnement Python : " + message,
    });
  }
});
