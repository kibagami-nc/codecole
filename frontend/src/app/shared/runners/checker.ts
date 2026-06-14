import { Exercise, NormalizeRule } from '../models';
import { CheckResult } from './runner.types';

/** Applique les règles de normalisation à une chaîne. */
export function normalize(value: string, rules: NormalizeRule[] = ['trim', 'collapseWs']): string {
  let out = value ?? '';
  for (const rule of rules) {
    switch (rule) {
      case 'trim':
        out = out.trim();
        break;
      case 'collapseWs':
        // Normalise les fins de ligne, supprime les espaces de fin de ligne,
        // puis réduit les lignes vides multiples.
        out = out
          .replace(/\r\n/g, '\n')
          .split('\n')
          .map((l) => l.replace(/[ \t]+$/g, ''))
          .join('\n')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        break;
      case 'lowercase':
        out = out.toLowerCase();
        break;
    }
  }
  return out;
}

/** Compare une sortie produite à la sortie attendue (PYODIDE / OUTPUT_CHECK). */
export function checkOutput(exercise: Exercise, actual: string): CheckResult {
  const rules = exercise.normalize ?? ['trim', 'collapseWs'];
  const expected = exercise.expectedOutput ?? '';
  const passed = normalize(expected, rules) === normalize(actual, rules);
  return {
    passed,
    score: passed ? (exercise.maxScore ?? 100) : 0,
    actualOutput: actual,
    detail: passed ? undefined : 'La sortie ne correspond pas à ce qui est attendu.',
  };
}

/** Vérifie qu'un rendu HTML contient certaines sous-chaînes (LIVE_PREVIEW). */
export function checkContains(exercise: Exercise, htmlSource: string): CheckResult {
  const needles = exercise.expectedContains ?? [];
  const haystack = (htmlSource ?? '').toLowerCase();
  const missing = needles.filter((n) => !haystack.includes(n.toLowerCase()));
  const passed = needles.length > 0 && missing.length === 0;
  return {
    passed,
    score: passed ? (exercise.maxScore ?? 100) : 0,
    actualOutput: htmlSource,
    detail: passed
      ? undefined
      : needles.length === 0
        ? 'Aucun critère de validation défini.'
        : `Élément(s) manquant(s) : ${missing.join(', ')}`,
  };
}
