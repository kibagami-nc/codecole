import { Component, OnInit, computed, inject, input, linkedSignal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ExerciseAttempt } from '../../../components/exercise-runner/exercise-runner';
import { LessonStepComponent } from '../../../components/lesson-step/lesson-step';
import { CurriculumService } from '../../../shared/curriculum.service';
import { ProgressService } from '../../../shared/progress.service';

@Component({
  selector: 'app-learn-lesson',
  imports: [RouterLink, LessonStepComponent],
  templateUrl: './lesson.html',
  styleUrl: './lesson.scss',
})
export class LearnLesson implements OnInit {
  readonly lang = input.required<string>();
  readonly lessonSlug = input.required<string>();

  private curriculum = inject(CurriculumService);
  private progress = inject(ProgressService);
  protected router = inject(Router);

  protected readonly meta = computed(() => this.curriculum.language(this.lang()));
  protected readonly lesson = computed(() => this.curriculum.lesson(this.lang(), this.lessonSlug()));
  protected readonly position = computed(() => this.curriculum.indexOf(this.lang(), this.lessonSlug()) + 1);
  protected readonly totalLessons = computed(() => this.curriculum.lessonsFor(this.lang()).length);
  protected readonly next = computed(() => this.curriculum.nextLesson(this.lang(), this.lessonSlug()));
  protected readonly chapter = computed(() => this.curriculum.chapterOfLesson(this.lang(), this.lessonSlug()));
  protected readonly isLastOfChapter = computed(() =>
    this.curriculum.isLastLessonOfChapter(this.lang(), this.lessonSlug()),
  );

  protected readonly steps = computed(() => this.lesson()?.steps ?? []);
  protected readonly currentStep = computed(() => this.steps()[this.stepIndex()]);

  // L'index d'étape et l'état « réussi » se réinitialisent quand on change de leçon.
  protected readonly stepIndex = linkedSignal(() => {
    this.lessonSlug();
    return 0;
  });
  protected readonly passed = linkedSignal<Set<string>>(() => {
    this.lessonSlug();
    return new Set<string>();
  });

  protected readonly exerciseSlugs = computed(
    () => this.steps().filter((s) => s.kind === 'exercise').map((s) => s.exercise!.slug),
  );
  protected readonly isComplete = computed(() => {
    const slugs = this.exerciseSlugs();
    const done = this.passed();
    return slugs.length > 0 && slugs.every((s) => done.has(s));
  });

  protected readonly isLastStep = computed(() => this.stepIndex() >= this.steps().length - 1);

  /** On ne peut avancer qu'après avoir réussi l'exercice de l'étape courante. */
  protected readonly canAdvance = computed(() => {
    const step = this.currentStep();
    if (step?.kind === 'exercise' && step.exercise) {
      return this.passed().has(step.exercise.slug);
    }
    return true;
  });

  /** Leçon verrouillée tant que son prérequis (leçon précédente OU exam du chapitre précédent) n'est pas validé. */
  protected readonly locked = computed(() => {
    const pre = this.curriculum.lessonPrerequisite(this.lang(), this.lessonSlug());
    return pre != null && this.progress.status(pre.slug) !== 'COMPLETED';
  });

  async ngOnInit(): Promise<void> {
    await this.progress.refresh();
    const lesson = this.lesson();
    if (lesson) {
      await this.progress.start({
        languageCode: this.lang(),
        languageName: this.meta()?.name,
        languageMode: this.meta()?.mode,
        lessonSlug: lesson.slug,
        lessonTitle: lesson.title,
        lessonOrder: this.position(),
      });
    }
  }

  prev(): void {
    this.stepIndex.update((i) => Math.max(0, i - 1));
    this.scrollTop();
  }

  nextStep(): void {
    // Gating lu en direct (pas via [disabled]) → pas de course après réussite.
    if (!this.canAdvance()) {
      return;
    }
    this.stepIndex.update((i) => Math.min(this.steps().length - 1, i + 1));
    this.scrollTop();
  }

  goNextLesson(): void {
    if (!this.canAdvance()) {
      return;
    }
    const n = this.next();
    if (n) {
      this.router.navigate(['/learn', this.lang(), n.slug]);
    } else {
      this.router.navigate(['/learn', this.lang()]);
    }
  }

  goExam(): void {
    if (!this.canAdvance()) {
      return;
    }
    const ch = this.chapter();
    if (ch) {
      this.router.navigate(['/learn', this.lang(), 'exam', ch.exam.slug]);
    }
  }

  protected async onAttempt(att: ExerciseAttempt): Promise<void> {
    const lesson = this.lesson();
    if (!lesson) {
      return;
    }
    if (att.passed) {
      this.passed.update((s) => {
        const next = new Set(s);
        next.add(att.exerciseSlug);
        return next;
      });
    }
    const willComplete = this.exerciseSlugs().every((s) => this.passed().has(s));
    try {
      await this.progress.submit({
        languageCode: this.lang(),
        languageName: this.meta()?.name,
        languageMode: this.meta()?.mode,
        lessonSlug: lesson.slug,
        lessonTitle: lesson.title,
        lessonOrder: this.position(),
        exerciseSlug: att.exerciseSlug,
        exerciseKind: att.mode,
        passed: att.passed,
        score: att.score,
        code: att.code,
        actualOutput: att.actualOutput,
        lessonCompleted: willComplete,
      });
    } catch {
      // L'échec de synchro ne bloque pas l'apprenant.
    }
  }

  private scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
