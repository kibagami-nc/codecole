/** Types partagés de CodeCole. */

import type { Rng } from './runners/rng';

export type Role = 'STUDENT' | 'TEACHER';

/** Stratégie de pratique d'un exercice / langage. */
export type RunnerMode = 'PYODIDE' | 'LIVE_PREVIEW' | 'OUTPUT_CHECK';

export type LanguageCode = 'python' | 'java' | 'html' | 'css' | 'php' | 'c' | 'mysql';

export type NormalizeRule = 'trim' | 'collapseWs' | 'lowercase';

/* --- Authentification --------------------------------------------------- */

export interface Me {
  id: number;
  role: Role;
  email: string | null;
  prenom: string | null;
  nom: string | null;
  avatarUrl: string | null;
  classId: number | null;
}

export interface TokenResponse {
  token: string;
  role: Role;
  email: string | null;
  displayName: string | null;
}

export interface RedeemResponse {
  ticket: string;
  prenom: string | null;
  nom: string | null;
}

export interface ProvidersResponse {
  googleEnabled: boolean;
}

/* --- Catalogue ---------------------------------------------------------- */

export interface LanguageMeta {
  code: LanguageCode;
  name: string;
  mode: RunnerMode;
  sortOrder: number;
}

/* --- Contenu des leçons (vit dans data/) -------------------------------- */

export interface Exercise {
  slug: string;
  mode: RunnerMode;
  prompt: string;
  starterCode?: string;
  starterHtml?: string;
  starterCss?: string;
  expectedOutput?: string;
  expectedContains?: string[];
  hints?: string[];
  maxScore?: number;
  normalize?: NormalizeRule[];
  /** Script SQL de préparation (CREATE TABLE + INSERT) exécuté avant la requête
   *  de l'élève, pour les exercices MySQL réellement exécutés (moteur sql.js). */
  setupSql?: string;
  /** Solution de référence (affichée à la demande via « Voir la solution »). */
  solution?: string;
  /** Exemple résolu (valeurs DIFFÉRENTES) montré avant l'éditeur : « je te montre,
   *  à toi de jouer ». Dérivé d'une autre variante au moment de la matérialisation. */
  example?: ExerciseExample;
}

/** Exemple résolu présenté au-dessus de l'éditeur. */
export interface ExerciseExample {
  /** Énoncé de l'exemple (contient les tables de données pour MySQL). */
  prompt?: string;
  /** Code résolu (PYODIDE / OUTPUT_CHECK). */
  code?: string;
  /** Sortie de cet exemple. */
  output?: string;
  /** Variante LIVE_PREVIEW : HTML/CSS résolus. */
  html?: string;
  css?: string;
  /** Préparation SQL de l'exemple (MySQL). */
  setupSql?: string;
}

export interface LessonStep {
  kind: 'prose' | 'code-sample' | 'exercise' | 'diagram';
  title?: string;
  body?: string;
  code?: string;
  svg?: string;
  caption?: string;
  exercise?: ExerciseDef;
}

export interface Lesson {
  slug: string;
  languageCode: LanguageCode;
  title: string;
  summary: string;
  estMinutes: number;
  steps: LessonStep[];
}

/* --- Variantes d'exercices ---------------------------------------------- */

/** Produit les champs variables d'un exercice (énoncé, sortie attendue…). */
export type ExerciseGenerator = (rng: Rng) => Partial<Exercise>;

/** Exercice « modèle » : exercice de base + générateur OU variantes pré-calculées. */
export interface ExerciseDef extends Exercise {
  generate?: ExerciseGenerator;
  /** Variantes prêtes à l'emploi (ex. exercices d'examen) : une est tirée au hasard. */
  variants?: Partial<Exercise>[];
}

/** Squelette de départ « à toi de coder », par langage (déduit du slug). */
const SKELETONS: Record<string, string> = {
  python: '# Écris ton code ici\n',
  mysql: '-- Écris ta requête ici\n',
  php: '<?php\n// Écris ton code ici\n\n?>\n',
  c: '#include <stdio.h>\n\nint main() {\n    // Écris ton code ici\n\n    return 0;\n}\n',
  java: 'public class Main {\n    public static void main(String[] args) {\n        // Écris ton code ici\n\n    }\n}\n',
};

function languageOfSlug(slug: string): string {
  return slug.split('-')[0];
}

/**
 * Concrétise un exercice « je te montre, à toi de jouer ». Le slug reste
 * identique (clé de progression stable). Si l'exercice possède des variantes
 * (instances résolues), on en tire UNE comme tâche (éditeur vidé en squelette,
 * sa solution révélable) et une AUTRE comme exemple résolu affiché au-dessus.
 * Sans variantes, on retombe sur le comportement historique.
 */
export function materialize(def: ExerciseDef, rng: Rng, taskIndex?: number): Exercise {
  const { generate, variants, ...base } = def;
  if (variants && variants.length > 0) {
    const n = variants.length;
    // taskIndex fourni (anti-triche) → on AVANCE de façon déterministe pour
    // garantir une variante DIFFÉRENTE à chaque régénération ; sinon au hasard.
    const ti = taskIndex === undefined ? rng.int(0, n - 1) : ((taskIndex % n) + n) % n;
    const taskV = variants[ti];
    const exV = n > 1 ? variants[(ti + 1) % n] : null;
    return codingTask(base, taskV, exV);
  }
  if (generate) {
    return { ...base, ...generate(rng) };
  }
  return { ...base };
}

/** Construit la tâche (squelette + solution cachée) et son exemple résolu. */
function codingTask(base: Exercise, task: Partial<Exercise>, ex: Partial<Exercise> | null): Exercise {
  const merged: Exercise = { ...base, ...task };
  const result: Exercise = { ...merged };

  // LIVE_PREVIEW (HTML/CSS) : l'aperçu en direct guide déjà l'élève. On garde le
  // starter de la variante (pas de squelette vide, pas d'exemple) ; seul l'intérêt
  // ici est de faire tourner des variantes (énoncé + critères différents) pour
  // l'anti-triche.
  if (merged.mode === 'LIVE_PREVIEW') {
    return result;
  }

  const lang = languageOfSlug(merged.slug);
  // Le code « résolu » de la tâche sert de solution révélable.
  result.solution = task.solution ?? task.starterCode ?? base.solution ?? base.starterCode;
  // L'éditeur démarre vide (squelette) : à l'élève d'écrire.
  result.starterCode = SKELETONS[lang] ?? '';

  // Exemple résolu = une autre variante (valeurs différentes).
  if (ex) {
    result.example = {
      prompt: ex.prompt,
      code: ex.solution ?? ex.starterCode,
      output: ex.expectedOutput,
      setupSql: ex.setupSql,
    };
  }
  return result;
}

/* --- Chapitres + examens ------------------------------------------------ */

export interface ExamSpec {
  slug: string;
  title: string;
  passScore: number;
  exercises: ExerciseDef[];
}

export interface Chapter {
  slug: string;
  languageCode: LanguageCode;
  title: string;
  summary?: string;
  lessonSlugs: string[];
  exam: ExamSpec;
}

/* --- Progression -------------------------------------------------------- */

export interface MyProgressItem {
  languageCode: string;
  lessonSlug: string;
  status: 'STARTED' | 'COMPLETED';
  score: number;
}

export interface LanguageProgress {
  languageCode: string;
  started: number;
  completed: number;
  score: number;
}

export interface StudentProgressRow {
  id: number;
  prenom: string;
  nom: string;
  email: string | null;
  status: string;
  hasCode: boolean;
  codePrefix: string | null;
  codeRedeemed: boolean;
  lessonsStarted: number;
  lessonsCompleted: number;
  totalScore: number;
  byLanguage: LanguageProgress[];
}

export interface TeacherProgress {
  className: string;
  students: StudentProgressRow[];
}

export interface ClassInfo {
  id: number;
  name: string;
}

export interface CreatedStudent {
  id: number;
  prenom: string;
  nom: string;
  code: string;
}

export interface StudentDetail {
  id: number;
  prenom: string;
  nom: string;
  email: string | null;
  status: string;
  hasCode: boolean;
  codePrefix: string | null;
  codeRedeemed: boolean;
  items: MyProgressItem[];
}

export interface StudentInput {
  prenom: string;
  nom: string;
}

/* --- Payloads de progression -------------------------------------------- */

export interface StartLessonPayload {
  languageCode: string;
  languageName?: string;
  languageMode?: string;
  lessonSlug: string;
  lessonTitle?: string;
  lessonOrder?: number;
}

export interface SubmitProgressPayload {
  languageCode: string;
  languageName?: string;
  languageMode?: string;
  lessonSlug: string;
  lessonTitle?: string;
  lessonOrder?: number;
  exerciseSlug: string;
  exerciseKind?: string;
  passed: boolean;
  score: number;
  code?: string;
  actualOutput?: string;
  lessonCompleted?: boolean;
}
