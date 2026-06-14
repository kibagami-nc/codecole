import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExerciseAttempt } from '../../components/exercise-runner/exercise-runner';
import { ExerciseStage } from '../../components/exercise-stage/exercise-stage';
import { CurriculumService } from '../../shared/curriculum.service';
import { ProgressService } from '../../shared/progress.service';

interface QResult { passed: boolean; score: number; }

@Component({
  selector: 'app-exam',
  imports: [RouterLink, ExerciseStage],
  templateUrl: './exam.html',
  styleUrl: './exam.scss',
})
export class Exam {
  readonly lang = input.required<string>();
  readonly examSlug = input.required<string>();

  private curriculum = inject(CurriculumService);
  private progress = inject(ProgressService);

  protected readonly data = computed(() => this.curriculum.examBySlug(this.examSlug()));
  protected readonly meta = computed(() => this.curriculum.language(this.lang()));
  protected readonly exercises = computed(() => this.data()?.exam.exercises ?? []);
  protected readonly currentExercise = computed(() => this.exercises()[this.stepIndex()]);

  // Réinitialise quand on change d'exam.
  protected readonly stepIndex = linkedSignal(() => { this.examSlug(); return 0; });
  protected readonly results = linkedSignal<Record<string, QResult>>(() => { this.examSlug(); return {}; });
  protected readonly runId = linkedSignal(() => { this.examSlug(); return 0; });
  protected readonly finished = linkedSignal(() => { this.examSlug(); return false; });

  /** Clé de remontage : change à chaque étape ET à chaque nouvelle tentative → nouvelle variante. */
  protected readonly currentKey = computed(() => `${this.runId()}-${this.stepIndex()}`);
  protected readonly isLast = computed(() => this.stepIndex() >= this.exercises().length - 1);

  /** Question courante réussie ? (verrou pour avancer / terminer) */
  protected readonly currentPassed = computed(() => {
    const ex = this.currentExercise();
    return ex ? !!this.results()[ex.slug]?.passed : false;
  });

  protected readonly passedCount = computed(() => {
    const r = this.results();
    return this.exercises().filter((e) => r[e.slug]?.passed).length;
  });
  protected readonly score = computed(() => {
    const n = this.exercises().length;
    return n ? Math.round((this.passedCount() / n) * 100) : 0;
  });
  protected readonly success = computed(() => this.score() >= (this.data()?.exam.passScore ?? 70));

  prev(): void { this.stepIndex.update((i) => Math.max(0, i - 1)); this.scrollTop(); }
  nextStep(): void {
    if (!this.currentPassed()) { return; }
    this.stepIndex.update((i) => Math.min(this.exercises().length - 1, i + 1));
    this.scrollTop();
  }

  onAttempt(slug: string, att: ExerciseAttempt): void {
    this.results.update((r) => ({ ...r, [slug]: { passed: att.passed, score: att.score } }));
  }

  async finish(): Promise<void> {
    if (!this.currentPassed()) {
      return;
    }
    this.finished.set(true);
    this.scrollTop();
    const data = this.data();
    if (!data) {
      return;
    }
    try {
      await this.progress.submit({
        languageCode: this.lang(),
        languageName: this.meta()?.name,
        languageMode: this.meta()?.mode,
        lessonSlug: data.exam.slug,
        lessonTitle: data.exam.title,
        exerciseSlug: data.exam.slug + '-result',
        exerciseKind: 'OUTPUT_CHECK',
        passed: this.success(),
        score: this.score(),
        lessonCompleted: this.success(),
      });
    } catch {
      // synchro best-effort
    }
  }

  retry(): void {
    this.results.set({});
    this.stepIndex.set(0);
    this.finished.set(false);
    this.runId.update((n) => n + 1);
    this.scrollTop();
  }

  private scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
