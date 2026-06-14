import { Component, computed, effect, inject, input, output, signal, untracked } from '@angular/core';
import { Exercise, RunnerMode } from '../../shared/models';
import { checkContains, checkOutput } from '../../shared/runners/checker';
import { CodeRunnerService } from '../../shared/runners/code-runner.service';
import { seedFromHtmlTables } from '../../shared/runners/sql-seed';
import { PyodideService } from '../../shared/runners/pyodide.service';
import { CheckResult, RunResult } from '../../shared/runners/runner.types';
import { CodeEditor } from '../code-editor/code-editor';
import { ConsoleOutput } from '../console-output/console-output';
import { LivePreview } from '../live-preview/live-preview';

/** Tentative remontée au parent (la page leçon) pour le suivi de progression. */
export interface ExerciseAttempt {
  exerciseSlug: string;
  mode: RunnerMode;
  passed: boolean;
  score: number;
  code: string;
  actualOutput: string;
}

@Component({
  selector: 'app-exercise-runner',
  imports: [CodeEditor, ConsoleOutput, LivePreview],
  templateUrl: './exercise-runner.html',
  styleUrl: './exercise-runner.scss',
})
export class ExerciseRunner {
  readonly exercise = input.required<Exercise>();
  /** Étiquette de l'éditeur en mode OUTPUT_CHECK (ex. "Java"). */
  readonly codeLabel = input<string>('Programme');
  /** Langage CodeMirror de l'éditeur en mode OUTPUT_CHECK (ex. "java"). */
  readonly codeLang = input<string>('text');
  /** Autorise le bouton « Voir la solution » (désactivé pendant un examen). */
  readonly allowSolution = input<boolean>(true);
  readonly attempt = output<ExerciseAttempt>();

  protected readonly pyodide = inject(PyodideService);
  protected readonly codeRunner = inject(CodeRunnerService);

  protected readonly code = signal<string>('');
  protected readonly html = signal<string>('');
  protected readonly css = signal<string>('');

  protected readonly runOutput = signal<RunResult | null>(null);
  protected readonly result = signal<CheckResult | null>(null);
  protected readonly runError = signal<string | null>(null);

  protected readonly hasHtml = computed(() => this.exercise().starterHtml != null);
  protected readonly hasCss = computed(() => this.exercise().starterCss != null);

  /** Exemple résolu (valeurs différentes) affiché au-dessus de l'éditeur. */
  protected readonly example = computed(() => this.exercise().example ?? null);
  /** Langage CodeMirror de l'exemple : Python pour PYODIDE, sinon codeLang. */
  protected readonly exampleLang = computed(() =>
    this.exercise().mode === 'PYODIDE' ? 'python' : this.codeLang(),
  );
  /** Solution révélable (hors examen). */
  protected readonly solution = computed(() =>
    this.allowSolution() ? (this.exercise().solution ?? null) : null,
  );

  /** Sortie attendue mise en évidence — l'objectif à reproduire (code exécuté). */
  protected readonly targetOutput = computed(() => {
    const ex = this.exercise();
    return (ex.mode === 'PYODIDE' || ex.mode === 'OUTPUT_CHECK') && ex.expectedOutput != null
      ? ex.expectedOutput
      : null;
  });
  /** Éléments requis (LIVE_PREVIEW). */
  protected readonly targetContains = computed(() => {
    const ex = this.exercise();
    return ex.mode === 'LIVE_PREVIEW' && ex.expectedContains?.length ? ex.expectedContains : null;
  });

  /** Une exécution est en cours (Python ou autre moteur). */
  protected readonly busy = computed(() => this.pyodide.busy() || this.codeRunner.busy());

  protected readonly runLabel = computed(() => {
    if (this.pyodide.busy()) {
      return this.pyodide.ready() ? 'Exécution…' : 'Préparation de Python…';
    }
    if (this.codeRunner.busy()) {
      return 'Exécution…';
    }
    return 'Exécuter';
  });

  constructor() {
    // Réinitialise l'éditeur dès que l'exercice change (variante OU exercice
    // suivant). Sans ça, l'IDE garderait le code de l'exercice précédent.
    effect(() => {
      this.exercise();
      untracked(() => this.reset());
    });
  }

  reset(): void {
    const ex = this.exercise();
    this.code.set(ex.starterCode ?? '');
    this.html.set(ex.starterHtml ?? '');
    this.css.set(ex.starterCss ?? '');
    this.runOutput.set(null);
    this.result.set(null);
    this.runError.set(null);
  }

  async run(): Promise<void> {
    const ex = this.exercise();
    this.runError.set(null);
    switch (ex.mode) {
      case 'PYODIDE':
        await this.runPython(ex);
        break;
      case 'LIVE_PREVIEW':
        this.runLivePreview(ex);
        break;
      case 'OUTPUT_CHECK':
        await this.runExecutable(ex);
        break;
    }
  }

  private async runPython(ex: Exercise): Promise<void> {
    let res: RunResult;
    try {
      res = await this.pyodide.run(this.code());
    } catch (e) {
      this.runError.set(e instanceof Error ? e.message : String(e));
      this.runOutput.set({ stdout: '', error: this.runError() });
      this.emitResult({ passed: false, score: 0, actualOutput: '', detail: 'Exécution interrompue.' }, this.code(), '');
      return;
    }
    this.runOutput.set(res);
    const check: CheckResult = res.error
      ? { passed: false, score: 0, actualOutput: res.stdout, detail: 'Le programme a produit une erreur.' }
      : checkOutput(ex, res.stdout);
    this.result.set(check);
    this.emitResult(check, this.code(), res.stdout);
  }

  /** Exécute réellement le code (MySQL, C, PHP — ou Java côté serveur). */
  private async runExecutable(ex: Exercise): Promise<void> {
    // MySQL : la base est reconstituée à partir des tables montrées dans l'énoncé
    // (sauf si un setupSql explicite est fourni).
    const setup =
      this.codeLang() === 'mysql' ? (ex.setupSql ?? seedFromHtmlTables(ex.prompt)) : ex.setupSql;
    let res: RunResult;
    try {
      res = await this.codeRunner.run(this.codeLang(), this.code(), setup);
    } catch (e) {
      res = { stdout: '', error: e instanceof Error ? e.message : String(e) };
    }
    this.runOutput.set(res);
    const check: CheckResult = res.error
      ? { passed: false, score: 0, actualOutput: res.stdout, detail: 'Le programme a produit une erreur (voir la sortie).' }
      : checkOutput(ex, res.stdout);
    this.result.set(check);
    this.emitResult(check, this.code(), res.stdout);
  }

  private runLivePreview(ex: Exercise): void {
    const source = `${this.html()}\n${this.css()}`;
    const check = checkContains(ex, source);
    this.result.set(check);
    this.emitResult(check, source, '(aperçu)');
  }

  private emitResult(check: CheckResult, code: string, actualOutput: string): void {
    this.attempt.emit({
      exerciseSlug: this.exercise().slug,
      mode: this.exercise().mode,
      passed: check.passed,
      score: check.score,
      code,
      actualOutput,
    });
  }
}
