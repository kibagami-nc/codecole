import { Chapter, LanguageCode, LanguageMeta, Lesson } from '../shared/models';
import { BuiltLanguage, RawExamLanguage, RawLanguage, buildLanguage } from './build';
import { RAW_C } from './gen/c';
import { RAW_CSS } from './gen/css';
import { RAW_HTML } from './gen/html';
import { RAW_JAVA } from './gen/java';
import { RAW_MYSQL } from './gen/mysql';
import { RAW_PHP } from './gen/php';
import { RAW_PYTHON } from './gen/python';
import { EXAM_C } from './gen/exams/c';
import { EXAM_CSS } from './gen/exams/css';
import { EXAM_HTML } from './gen/exams/html';
import { EXAM_JAVA } from './gen/exams/java';
import { EXAM_MYSQL } from './gen/exams/mysql';
import { EXAM_PHP } from './gen/exams/php';
import { EXAM_PYTHON } from './gen/exams/python';

/** Métadonnées des langages (ordre d'affichage + mode de pratique). */
export const LANGUAGES: LanguageMeta[] = [
  { code: 'python', name: 'Python', mode: 'PYODIDE', sortOrder: 1 },
  { code: 'html', name: 'HTML', mode: 'LIVE_PREVIEW', sortOrder: 2 },
  { code: 'css', name: 'CSS', mode: 'LIVE_PREVIEW', sortOrder: 3 },
  { code: 'java', name: 'Java', mode: 'OUTPUT_CHECK', sortOrder: 4 },
  { code: 'c', name: 'C', mode: 'OUTPUT_CHECK', sortOrder: 5 },
  { code: 'php', name: 'PHP', mode: 'OUTPUT_CHECK', sortOrder: 6 },
  { code: 'mysql', name: 'MySQL', mode: 'OUTPUT_CHECK', sortOrder: 7 },
];

const RAW: Record<LanguageCode, RawLanguage> = {
  python: RAW_PYTHON as RawLanguage,
  html: RAW_HTML as RawLanguage,
  css: RAW_CSS as RawLanguage,
  java: RAW_JAVA as RawLanguage,
  c: RAW_C as RawLanguage,
  php: RAW_PHP as RawLanguage,
  mysql: RAW_MYSQL as RawLanguage,
};

const EXAMS: Record<LanguageCode, RawExamLanguage> = {
  python: EXAM_PYTHON as RawExamLanguage,
  html: EXAM_HTML as RawExamLanguage,
  css: EXAM_CSS as RawExamLanguage,
  java: EXAM_JAVA as RawExamLanguage,
  c: EXAM_C as RawExamLanguage,
  php: EXAM_PHP as RawExamLanguage,
  mysql: EXAM_MYSQL as RawExamLanguage,
};

const BUILT: BuiltLanguage[] = LANGUAGES.map((l) => buildLanguage(l.code, l.mode, RAW[l.code], EXAMS[l.code]));

/** Toutes les leçons et tous les chapitres, tous langages confondus. */
export const LESSONS: Lesson[] = BUILT.flatMap((b) => b.lessons);
export const CHAPTERS: Chapter[] = BUILT.flatMap((b) => b.chapters);
