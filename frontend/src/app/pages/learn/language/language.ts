import { Component, OnInit, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurriculumService } from '../../../shared/curriculum.service';
import { Chapter, Lesson } from '../../../shared/models';
import { ProgressService } from '../../../shared/progress.service';

type NodeState = 'completed' | 'available' | 'locked';

@Component({
  selector: 'app-learn-language',
  imports: [RouterLink],
  templateUrl: './language.html',
  styleUrl: './language.scss',
})
export class LearnLanguage implements OnInit {
  /** Lié au paramètre de route :lang (withComponentInputBinding). */
  readonly lang = input.required<string>();

  private curriculum = inject(CurriculumService);
  protected progress = inject(ProgressService);

  protected readonly meta = computed(() => this.curriculum.language(this.lang()));
  protected readonly chapters = computed(() => this.curriculum.chaptersFor(this.lang()));

  async ngOnInit(): Promise<void> {
    await this.progress.refresh();
  }

  lessonsOf(chapter: Chapter): Lesson[] {
    return chapter.lessonSlugs
      .map((slug) => this.curriculum.lesson(this.lang(), slug))
      .filter((l): l is Lesson => !!l);
  }

  /** Une leçon se débloque selon son prérequis (leçon précédente OU exam du chapitre précédent). */
  lessonState(slug: string): NodeState {
    if (this.progress.status(slug) === 'COMPLETED') {
      return 'completed';
    }
    const pre = this.curriculum.lessonPrerequisite(this.lang(), slug);
    if (pre == null || this.progress.status(pre.slug) === 'COMPLETED') {
      return 'available';
    }
    return 'locked';
  }

  /** L'exam se débloque quand toutes les leçons du chapitre sont terminées. */
  examState(chapter: Chapter): NodeState {
    if (this.progress.status(chapter.exam.slug) === 'COMPLETED') {
      return 'completed';
    }
    const allDone = chapter.lessonSlugs.every((s) => this.progress.status(s) === 'COMPLETED');
    return allDone ? 'available' : 'locked';
  }
}
