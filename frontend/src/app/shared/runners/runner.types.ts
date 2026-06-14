/** Résultat brut d'une exécution. */
export interface RunResult {
  stdout: string;
  error: string | null;
}

/** Verdict d'un exercice après vérification. */
export interface CheckResult {
  passed: boolean;
  score: number;
  actualOutput: string;
  detail?: string;
}
