import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LessonStepComponent } from '../../components/lesson-step/lesson-step';
import { CurriculumService } from '../../shared/curriculum.service';
import { Lesson, LessonStep } from '../../shared/models';

/** Vue « cours » imprimable (théorie d'un chapitre), téléchargeable en PDF. */
@Component({
  selector: 'app-course',
  imports: [RouterLink, LessonStepComponent],
  templateUrl: './course.html',
  styleUrl: './course.scss',
})
export class Course {
  readonly lang = input.required<string>();
  readonly chapterSlug = input.required<string>();

  private curriculum = inject(CurriculumService);

  protected readonly meta = computed(() => this.curriculum.language(this.lang()));
  protected readonly chapter = computed(() => this.curriculum.chapter(this.chapterSlug()));
  protected readonly lessons = computed<Lesson[]>(() => {
    const ch = this.chapter();
    if (!ch) {
      return [];
    }
    return ch.lessonSlugs
      .map((slug) => this.curriculum.lesson(this.lang(), slug))
      .filter((l): l is Lesson => !!l);
  });

  /** Toutes les étapes : la théorie + les exercices (rendus en exemples corrigés). */
  steps(lesson: Lesson): LessonStep[] {
    return lesson.steps;
  }

  print(): void {
    window.print();
  }
}
