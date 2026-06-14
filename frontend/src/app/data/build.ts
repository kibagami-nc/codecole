import { Chapter, ExamSpec, ExerciseDef, LanguageCode, Lesson, LessonStep, RunnerMode } from '../shared/models';

/* Données brutes produites par la génération (data/gen/*.ts). Pas de slug, pas
   de mode : ils sont assignés ici de façon déterministe. */

interface RawExercise {
  prompt: string;
  starterCode?: string;
  starterHtml?: string;
  starterCss?: string;
  expectedOutput?: string;
  expectedContains?: string[];
  hints?: string[];
  setupSql?: string;
  solution?: string;
  variants?: RawVariant[];
}
interface RawStep {
  kind: string;
  title?: string;
  body?: string;
  code?: string;
  svg?: string;
  caption?: string;
  // champs d'exercice (à plat, comme produits par la génération)
  prompt?: string;
  starterCode?: string;
  starterHtml?: string;
  starterCss?: string;
  expectedOutput?: string;
  expectedContains?: string[];
  hints?: string[];
  setupSql?: string;
  solution?: string;
  variants?: RawVariant[];
  exercise?: RawExercise;
}
interface RawLesson {
  title: string;
  summary?: string;
  estMinutes?: number;
  steps: RawStep[];
}
interface RawChapter {
  title: string;
  summary?: string;
  lessons: RawLesson[];
}
export interface RawLanguage {
  chapters: RawChapter[];
}

/* Exercices d'examen dédiés (data/gen/exams/*.ts) : alignés par index sur les
   chapitres. Chaque exercice fournit plusieurs variantes pré-calculées. */
interface RawVariant {
  prompt?: string;
  starterCode?: string;
  starterHtml?: string;
  starterCss?: string;
  expectedOutput?: string;
  expectedContains?: string[];
  hints?: string[];
  setupSql?: string;
  solution?: string;
}
interface RawExamExercise {
  variants?: RawVariant[];
}
interface RawExamChapter {
  exercises?: RawExamExercise[];
}
export interface RawExamLanguage {
  chapters?: RawExamChapter[];
}

export interface BuiltLanguage {
  lessons: Lesson[];
  chapters: Chapter[];
}

/** Transforme les données brutes d'un langage en Lesson[] + Chapter[] typés.
 *  `exams` (optionnel) fournit des exercices d'examen dédiés (avec variantes),
 *  alignés par index sur les chapitres ; sinon on retombe sur les exercices des leçons. */
export function buildLanguage(
  code: LanguageCode,
  mode: RunnerMode,
  raw: RawLanguage | undefined,
  exams?: RawExamLanguage,
): BuiltLanguage {
  const lessons: Lesson[] = [];
  const chapters: Chapter[] = [];
  const rawChapters = raw?.chapters ?? [];

  rawChapters.forEach((rc, ci) => {
    const chapterSlug = `${code}-c${ci + 1}`;
    const lessonSlugs: string[] = [];
    const examExercises: ExerciseDef[] = [];

    (rc.lessons ?? []).forEach((rl, li) => {
      const lessonSlug = `${chapterSlug}-l${li + 1}`;
      lessonSlugs.push(lessonSlug);

      let ei = 0;
      const steps: LessonStep[] = (rl.steps ?? []).map((rs): LessonStep => {
        if (rs.kind === 'exercise') {
          ei += 1;
          const src = rs.exercise ?? rs;
          const exercise: ExerciseDef = {
            slug: `${lessonSlug}-e${ei}`,
            mode,
            prompt: src.prompt ?? '',
            starterCode: src.starterCode,
            starterHtml: src.starterHtml,
            starterCss: src.starterCss,
            expectedOutput: src.expectedOutput,
            expectedContains: src.expectedContains,
            hints: src.hints,
            setupSql: src.setupSql,
            solution: src.solution,
            // Variantes (instances résolues) : « exemple + à toi de jouer » et
            // régénération anti-triche. La 1re reprend l'exercice d'origine.
            variants: (src.variants && src.variants.length > 0)
              ? (src.variants as Partial<ExerciseDef>[])
              : undefined,
          };
          examExercises.push(exercise);
          return { kind: 'exercise', exercise };
        }
        if (rs.kind === 'diagram') {
          return { kind: 'diagram', title: rs.title, svg: rs.svg, caption: rs.caption };
        }
        if (rs.kind === 'code-sample') {
          return { kind: 'code-sample', title: rs.title, code: rs.code };
        }
        return { kind: 'prose', title: rs.title, body: rs.body };
      });

      lessons.push({
        slug: lessonSlug,
        languageCode: code,
        title: rl.title,
        summary: rl.summary ?? '',
        estMinutes: rl.estMinutes ?? 10,
        steps,
      });
    });

    // Exercices d'examen DÉDIÉS (différents des leçons) avec variantes, sinon repli.
    const rawExamEx = exams?.chapters?.[ci]?.exercises;
    const examFinalExercises: ExerciseDef[] = rawExamEx && rawExamEx.length > 0
      ? rawExamEx.map((e, k) => {
          const variants = (e.variants ?? []) as Partial<ExerciseDef>[];
          const base = variants[0] ?? {};
          return {
            slug: `${chapterSlug}-exam-e${k + 1}`,
            mode,
            prompt: base.prompt ?? '',
            starterCode: base.starterCode,
            starterHtml: base.starterHtml,
            starterCss: base.starterCss,
            expectedOutput: base.expectedOutput,
            expectedContains: base.expectedContains,
            hints: base.hints,
            setupSql: base.setupSql,
            solution: base.solution,
            variants,
          };
        })
      : examExercises;

    const exam: ExamSpec = {
      slug: `${chapterSlug}-exam`,
      title: `Exam — ${rc.title}`,
      passScore: 70,
      exercises: examFinalExercises,
    };

    chapters.push({
      slug: chapterSlug,
      languageCode: code,
      title: rc.title,
      summary: rc.summary,
      lessonSlugs,
      exam,
    });
  });

  return { lessons, chapters };
}
