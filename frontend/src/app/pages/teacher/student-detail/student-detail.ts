import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BackendPort } from '../../../shared/backend/backend.port';
import { CurriculumService } from '../../../shared/curriculum.service';
import { Chapter, Lesson, MyProgressItem, StudentDetail } from '../../../shared/models';
import { humanError } from '../../../shared/util';

@Component({
  selector: 'app-teacher-student-detail',
  imports: [RouterLink],
  templateUrl: './student-detail.html',
  styleUrl: './student-detail.scss',
})
export class TeacherStudentDetail {
  /** Lié au paramètre de route :id. */
  readonly id = input.required<string>();

  private backend = inject(BackendPort);
  private curriculum = inject(CurriculumService);

  protected detail = signal<StudentDetail | null>(null);
  protected loading = signal(true);
  protected error = signal('');

  protected readonly languages = this.curriculum.languages;

  private readonly itemMap = computed(() => {
    const map: Record<string, MyProgressItem> = {};
    for (const it of this.detail()?.items ?? []) {
      map[it.lessonSlug] = it;
    }
    return map;
  });

  private readonly examSlugs = computed(
    () => new Set(this.languages.flatMap((l) => this.curriculum.chaptersFor(l.code).map((c) => c.exam.slug))),
  );

  protected readonly fullName = computed(() => {
    const d = this.detail();
    return d ? `${d.prenom ?? ''} ${d.nom ?? ''}`.trim() : '';
  });

  protected readonly completedLessons = computed(() =>
    (this.detail()?.items ?? []).filter((i) => !this.examSlugs().has(i.lessonSlug) && i.status === 'COMPLETED').length,
  );
  protected readonly totalLessons = computed(() =>
    this.languages.reduce((sum, l) => sum + this.curriculum.lessonOrder(l.code).length, 0),
  );
  protected readonly examsPassed = computed(() =>
    (this.detail()?.items ?? []).filter((i) => this.examSlugs().has(i.lessonSlug) && i.status === 'COMPLETED').length,
  );
  protected readonly scoreTotal = computed(() =>
    (this.detail()?.items ?? []).reduce((s, i) => s + i.score, 0),
  );

  constructor() {
    effect(() => {
      const sid = Number(this.id());
      this.load(sid);
    });
  }

  private async load(studentId: number): Promise<void> {
    this.loading.set(true);
    this.error.set('');
    try {
      this.detail.set(await this.backend.teacherStudentDetail(studentId));
    } catch (e) {
      this.error.set(humanError(e));
      this.detail.set(null);
    } finally {
      this.loading.set(false);
    }
  }

  chaptersOf(code: string): Chapter[] {
    return this.curriculum.chaptersFor(code);
  }

  lessonsOf(chapter: Chapter): Lesson[] {
    return chapter.lessonSlugs
      .map((slug) => this.curriculum.lesson(chapter.languageCode, slug))
      .filter((l): l is Lesson => !!l);
  }

  statusOf(slug: string): 'STARTED' | 'COMPLETED' | null {
    return this.itemMap()[slug]?.status ?? null;
  }

  scoreOf(slug: string): number {
    return this.itemMap()[slug]?.score ?? 0;
  }

  langDone(code: string): number {
    const order = this.curriculum.lessonOrder(code);
    const map = this.itemMap();
    return order.filter((s) => map[s]?.status === 'COMPLETED').length;
  }

  langTotal(code: string): number {
    return this.curriculum.lessonOrder(code).length;
  }
}
