/** Petit générateur aléatoire pour produire des variantes d'exercices. */
export interface Rng {
  /** Entier entre min et max inclus. */
  int(min: number, max: number): number;
  /** Élément au hasard d'un tableau. */
  pick<T>(arr: readonly T[]): T;
  /** Booléen au hasard. */
  bool(): boolean;
}

export function makeRng(): Rng {
  return {
    int: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
    bool: () => Math.random() < 0.5,
  };
}
