import { Component, computed, inject, signal } from '@angular/core';
import { CodeEditor } from '../../components/code-editor/code-editor';
import { ConsoleOutput } from '../../components/console-output/console-output';
import { LivePreview } from '../../components/live-preview/live-preview';
import { CodeRunnerService } from '../../shared/runners/code-runner.service';
import { PyodideService } from '../../shared/runners/pyodide.service';
import { RunResult } from '../../shared/runners/runner.types';

const PY_SAMPLE = `# Bac à sable Python — écris, exécute, recommence.
print("Bonjour depuis le bac à sable !")

for i in range(1, 4):
    print("ligne", i)
`;

const HTML_SAMPLE = `<h1>Mon bac à sable</h1>
<button id="btn">Clique-moi</button>
<p id="sortie"></p>`;

const CSS_SAMPLE = `h1 { color: #0f5150; }
button {
  padding: 8px 14px;
  border: 1px solid #0f5150;
  background: #0f5150;
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
}`;

const JS_SAMPLE = `document.getElementById('btn').addEventListener('click', () => {
  document.getElementById('sortie').textContent = 'Bravo, le JavaScript fonctionne !';
});`;

const JAVA_SAMPLE = `public class Main {
    public static void main(String[] args) {
        String prenom = "Alex";
        System.out.println("Bonjour " + prenom + " !");
        for (int i = 1; i <= 3; i++) {
            System.out.println("ligne " + i);
        }
    }
}`;

const C_SAMPLE = `#include <stdio.h>

int main() {
    printf("Bonjour depuis le C !\\n");
    for (int i = 1; i <= 3; i++) {
        printf("ligne %d\\n", i);
    }
    return 0;
}`;

const PHP_SAMPLE = `<?php
$prenom = "Alex";
echo "Bonjour $prenom !\\n";
for ($i = 1; $i <= 3; $i++) {
    echo "ligne $i\\n";
}
?>`;

const MYSQL_SAMPLE = `-- Bac à sable MySQL : deux tables de démo existent déjà
-- (eleves et produits). Écris tes requêtes, puis exécute.
SELECT prenom, age
FROM eleves
WHERE age >= 16
ORDER BY age DESC;`;

/** Base de démonstration du bac à sable : exécutée avant chaque requête. */
const MYSQL_SEED = `CREATE TABLE eleves (id INTEGER, prenom TEXT, age INTEGER, ville TEXT);
INSERT INTO eleves VALUES (1,'Lea',17,'Noumea'),(2,'Tom',16,'Dumbea'),(3,'Sara',18,'Noumea'),(4,'Hugo',15,'Dumbea');
CREATE TABLE produits (id INTEGER, nom TEXT, prix INTEGER, stock INTEGER);
INSERT INTO produits VALUES (1,'Stylo',2,50),(2,'Cahier',3,20),(3,'Gomme',1,0),(4,'Regle',4,12);`;

type Mode = 'python' | 'web' | 'java' | 'c' | 'php' | 'mysql';

/** Langages qui s'exécutent côté serveur : éditeur libre, sans exécution ici. */
interface ScratchLang {
  mode: Mode;
  tab: string;
  file: string;
  lang: string;
  sample: string;
}

const SCRATCH: ScratchLang[] = [
  { mode: 'java', tab: 'Java', file: 'Main.java', lang: 'java', sample: JAVA_SAMPLE },
  { mode: 'c', tab: 'C', file: 'main.c', lang: 'c', sample: C_SAMPLE },
  { mode: 'php', tab: 'PHP', file: 'index.php', lang: 'php', sample: PHP_SAMPLE },
  { mode: 'mysql', tab: 'MySQL', file: 'requete.sql', lang: 'mysql', sample: MYSQL_SAMPLE },
];

/** Note affichée sous l'éditeur d'un langage côté serveur. */
const SCRATCH_NOTE: Record<string, string> = {
  java:
    'Java est compilé et exécuté par le backend Spring Boot. Lance le serveur ' +
    '(mvn spring-boot:run) et clique Exécuter — pas besoin de changer le reste de l’appli.',
  c: 'C est exécuté dans le navigateur (interprète léger) : bon pour printf, variables, boucles et tableaux.',
  php: 'PHP est exécuté dans le navigateur (PHP compilé en WebAssembly).',
  mysql:
    'Tes requêtes tournent dans une vraie base SQLite (WebAssembly). Tables de démo disponibles : ' +
    'eleves(id, prenom, age, ville) et produits(id, nom, prix, stock).',
};

/** « IDE web » libre : exécuter du Python, bâtir une page HTML/CSS/JS, ou écrire
 *  librement dans les langages côté serveur (Java, C, PHP, MySQL). */
@Component({
  selector: 'app-sandbox',
  imports: [CodeEditor, ConsoleOutput, LivePreview],
  templateUrl: './sandbox.html',
  styleUrl: './sandbox.scss',
})
export class Sandbox {
  protected readonly pyodide = inject(PyodideService);
  protected readonly runner = inject(CodeRunnerService);

  protected mode = signal<Mode>('python');

  protected pythonCode = signal(PY_SAMPLE);
  protected runOutput = signal<RunResult | null>(null);

  protected html = signal(HTML_SAMPLE);
  protected css = signal(CSS_SAMPLE);
  protected js = signal(JS_SAMPLE);

  protected readonly scratchLangs = SCRATCH;
  protected readonly scratchNotes = SCRATCH_NOTE;
  protected scratch = signal<Record<string, string>>(
    Object.fromEntries(SCRATCH.map((s) => [s.mode, s.sample])),
  );
  /** Sortie d'exécution par langage côté serveur. */
  protected scratchOut = signal<Record<string, RunResult | null>>({});
  protected readonly currentScratch = computed(
    () => SCRATCH.find((s) => s.mode === this.mode()) ?? null,
  );

  protected readonly runLabel = computed(() => {
    if (!this.pyodide.busy()) {
      return 'Exécuter';
    }
    return this.pyodide.ready() ? 'Exécution…' : 'Préparation de Python…';
  });

  protected readonly scratchRunLabel = computed(() => (this.runner.busy() ? 'Exécution…' : 'Exécuter'));

  setScratch(mode: string, value: string): void {
    this.scratch.update((m) => ({ ...m, [mode]: value }));
  }

  async runPython(): Promise<void> {
    try {
      this.runOutput.set(await this.pyodide.run(this.pythonCode()));
    } catch (e) {
      this.runOutput.set({ stdout: '', error: e instanceof Error ? e.message : String(e) });
    }
  }

  async runScratch(s: ScratchLang): Promise<void> {
    const setup = s.lang === 'mysql' ? MYSQL_SEED : undefined;
    let res: RunResult;
    try {
      res = await this.runner.run(s.lang, this.scratch()[s.mode], setup);
    } catch (e) {
      res = { stdout: '', error: e instanceof Error ? e.message : String(e) };
    }
    this.scratchOut.update((m) => ({ ...m, [s.mode]: res }));
  }
}
