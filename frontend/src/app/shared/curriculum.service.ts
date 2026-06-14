import { Injectable } from '@angular/core';
import { CHAPTERS } from '../data/chapters';
import { LANGUAGES, LESSONS } from '../data/curriculum';
import { Chapter, ExamSpec, LanguageMeta, Lesson } from './models';

/** Accès au catalogue (langages + chapitres + leçons), servi depuis data/. */
@Injectable({ providedIn: 'root' })
export class CurriculumService {
  readonly languages: LanguageMeta[] = LANGUAGES;

  language(code: string): LanguageMeta | undefined {
    return LANGUAGES.find((l) => l.code === code);
  }

  lessonsFor(code: string): Lesson[] {
    return LESSONS.filter((l) => l.languageCode === code);
  }

  lesson(code: string, slug: string): Lesson | undefined {
    return LESSONS.find((l) => l.languageCode === code && l.slug === slug);
  }

  indexOf(code: string, slug: string): number {
    return this.lessonsFor(code).findIndex((l) => l.slug === slug);
  }

  nextLesson(code: string, slug: string): Lesson | undefined {
    const list = this.lessonsFor(code);
    const i = list.findIndex((l) => l.slug === slug);
    return i >= 0 && i < list.length - 1 ? list[i + 1] : undefined;
  }

  /* --- Chapitres + examens --------------------------------------------- */

  chaptersFor(code: string): Chapter[] {
    return CHAPTERS.filter((c) => c.languageCode === code);
  }

  /** Ordre « plat » des leçons d'un langage, chapitres enchaînés. */
  lessonOrder(code: string): string[] {
    return this.chaptersFor(code).flatMap((c) => c.lessonSlugs);
  }

  /** Slug de la leçon précédant `slug` dans l'ordre du parcours (ou null). */
  previousLessonSlug(code: string, slug: string): string | null {
    const order = this.lessonOrder(code);
    const i = order.indexOf(slug);
    return i > 0 ? order[i - 1] : null;
  }

  /**
   * Prérequis pour débloquer une leçon :
   *  - 1re leçon du 1er chapitre → aucun (null) ;
   *  - 1re leçon d'un autre chapitre → réussir l'EXAM du chapitre précédent ;
   *  - sinon → terminer la leçon précédente du même chapitre.
   */
  lessonPrerequisite(code: string, lessonSlug: string): { type: 'lesson' | 'exam'; slug: string } | null {
    const chapters = this.chaptersFor(code);
    for (let ci = 0; ci < chapters.length; ci++) {
      const li = chapters[ci].lessonSlugs.indexOf(lessonSlug);
      if (li === -1) {
        continue;
      }
      if (li > 0) {
        return { type: 'lesson', slug: chapters[ci].lessonSlugs[li - 1] };
      }
      if (ci === 0) {
        return null;
      }
      return { type: 'exam', slug: chapters[ci - 1].exam.slug };
    }
    return null;
  }

  chapter(slug: string): Chapter | undefined {
    return CHAPTERS.find((c) => c.slug === slug);
  }

  examBySlug(examSlug: string): { exam: ExamSpec; chapter: Chapter } | undefined {
    const chapter = CHAPTERS.find((c) => c.exam.slug === examSlug);
    return chapter ? { exam: chapter.exam, chapter } : undefined;
  }

  chapterOfLesson(code: string, lessonSlug: string): Chapter | undefined {
    return CHAPTERS.find((c) => c.languageCode === code && c.lessonSlugs.includes(lessonSlug));
  }

  isLastLessonOfChapter(code: string, lessonSlug: string): boolean {
    const chapter = this.chapterOfLesson(code, lessonSlug);
    if (!chapter) {
      return false;
    }
    return chapter.lessonSlugs[chapter.lessonSlugs.length - 1] === lessonSlug;
  }
}
