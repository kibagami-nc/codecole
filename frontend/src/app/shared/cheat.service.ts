import { Injectable, signal } from '@angular/core';

/**
 * Décalage anti-triche GLOBAL, partagé par tous les `ExerciseStage`.
 *
 * À chaque sortie de page détectée (changement d'onglet/fenêtre, souris hors
 * page), on incrémente l'offset. Chaque exercice ajoute cet offset à son index
 * de variante : une seule triche régénère donc les valeurs de TOUS les
 * exercices et examens — celui affiché immédiatement, les autres à leur
 * prochain affichage.
 */
@Injectable({ providedIn: 'root' })
export class CheatService {
  /** Nombre de triches détectées depuis le début de la session. */
  readonly offset = signal(0);

  /** Signale une triche : décale les variantes de tout le contenu. */
  bump(): void {
    this.offset.update((n) => n + 1);
  }
}
