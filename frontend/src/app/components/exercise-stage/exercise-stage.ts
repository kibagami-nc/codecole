import { Component, OnDestroy, OnInit, effect, inject, input, output, signal, untracked } from '@angular/core';
import { Exercise, ExerciseDef, materialize } from '../../shared/models';
import { CheatService } from '../../shared/cheat.service';
import { makeRng } from '../../shared/runners/rng';
import { ExerciseAttempt, ExerciseRunner } from '../exercise-runner/exercise-runner';

/**
 * Présente UN exercice (une variante matérialisée du modèle), et en régénère
 * une nouvelle dès que l'apprenant quitte la page : onglet caché, fenêtre
 * quittée, ou souris hors de la page — avec un popup d'avertissement.
 * On ne régénère/avertit jamais un exercice déjà réussi. Garde-fou : pour les
 * exercices HTML/CSS (aperçu iframe), seul le changement d'onglet compte
 * (sinon entrer dans l'iframe déclencherait à tort).
 */
@Component({
  selector: 'app-exercise-stage',
  imports: [ExerciseRunner],
  template: `
    <div class="stage">
      @if (regenerated()) {
        <div class="stage__flash mono">↻ Nouvel énoncé (variante)</div>
      }
      @if (current(); as cur) {
        @for (ex of [cur]; track variantId()) {
          <app-exercise-runner
            [exercise]="ex"
            [codeLabel]="codeLabel()"
            [codeLang]="codeLang()"
            [allowSolution]="!examMode()"
            (attempt)="onAttempt($event)" />
        }
      }
    </div>

    @if (showWarning()) {
      <div class="warn" (click)="dismissWarning()">
        <div class="warn__card" (click)="$event.stopPropagation()">
          <div class="warn__icon">⚠</div>
          <h3>Reste sur la page&nbsp;!</h3>
          <p class="warn__text">
            Tu as quitté la page (changement de fenêtre, onglet, ou souris sortie).
            Pour éviter la triche, l’exercice a été <strong>régénéré avec de nouvelles valeurs</strong>.
          </p>
          <button type="button" class="btn btn--accent" (click)="dismissWarning()">J’ai compris</button>
        </div>
      </div>
    }
  `,
  styles: [`
    .stage { position: relative; }
    .stage__flash {
      position: absolute;
      top: -0.6rem;
      right: 0;
      transform: translateY(-100%);
      font-size: 0.72rem;
      color: var(--accent);
      background: var(--accent-soft);
      border: 1px solid var(--accent-soft);
      padding: 0.2rem 0.5rem;
      border-radius: 999px;
      pointer-events: none;
    }
    .warn {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: grid;
      place-items: center;
      padding: 1rem;
      background: rgba(26, 25, 22, 0.55);
      backdrop-filter: blur(2px);
      -webkit-backdrop-filter: blur(2px);
    }
    .warn__card {
      background: var(--surface);
      border: 1px solid var(--line);
      border-top: 4px solid var(--err);
      border-radius: var(--radius);
      padding: clamp(20px, 4vw, 34px);
      max-width: 400px;
      text-align: center;
      box-shadow: 0 16px 50px rgba(26, 25, 22, 0.25);
    }
    .warn__icon { font-size: 2rem; line-height: 1; }
    .warn__card h3 { margin: 0.5rem 0 0.4rem; }
    .warn__text { color: var(--ink-soft); font-size: 0.95rem; margin: 0 0 1.2rem; }
  `],
})
export class ExerciseStage implements OnInit, OnDestroy {
  readonly def = input.required<ExerciseDef>();
  readonly codeLabel = input<string>('Programme');
  readonly codeLang = input<string>('text');
  /** En mode examen : pas de bouton « Voir la solution ». */
  readonly examMode = input<boolean>(false);
  readonly attempt = output<ExerciseAttempt>();

  private rng = makeRng();
  private cheat = inject(CheatService);
  /** Index de la variante affichée. Incrémenté à chaque régénération pour
   *  garantir une variante DIFFÉRENTE (rotation), pas un tirage qui retombe
   *  parfois sur la même. L'offset anti-triche GLOBAL s'y ajoute à la
   *  matérialisation, donc une triche n'importe où décale TOUT le contenu. */
  private taskIndex = 0;
  /** Garde-fou : ignore la valeur initiale de l'offset (pas une vraie triche). */
  private offsetSeen = false;
  protected current = signal<Exercise | null>(null);
  protected variantId = signal(0);
  protected passed = signal(false);
  protected regenerated = signal(false);
  protected showWarning = signal(false);
  private flashTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    // (Re)matérialise une variante dès que l'exercice (def) change — ex. quand
    // le stepper passe d'un exercice au suivant. Évite tout contenu « périmé ».
    effect(() => {
      const def = this.def();
      untracked(() => {
        this.taskIndex = this.rng.int(0, 1000); // départ varié selon la session
        this.current.set(materialize(def, this.rng, this.taskIndex + this.cheat.offset()));
        this.passed.set(false);
        this.variantId.update((n) => n + 1);
        this.regenerated.set(false);
      });
    });

    // Triche détectée N'IMPORTE OÙ → l'offset global change → on régénère aussi
    // CET exercice. Les exercices/examens non affichés se régénèrent d'eux-mêmes
    // à leur prochain affichage (ils ajoutent le même offset). On n'embête pas
    // un exercice déjà réussi.
    effect(() => {
      this.cheat.offset();
      untracked(() => {
        if (!this.offsetSeen) {
          this.offsetSeen = true;
          return;
        }
        if (this.passed()) {
          return;
        }
        this.regen();
      });
    });
  }

  ngOnInit(): void {
    window.addEventListener('blur', this.onWindowBlur);
    document.addEventListener('visibilitychange', this.onVisibility);
    document.documentElement.addEventListener('mouseleave', this.onMouseLeave);
  }

  ngOnDestroy(): void {
    window.removeEventListener('blur', this.onWindowBlur);
    document.removeEventListener('visibilitychange', this.onVisibility);
    document.documentElement.removeEventListener('mouseleave', this.onMouseLeave);
    if (this.flashTimer) {
      clearTimeout(this.flashTimer);
    }
  }

  private onVisibility = (): void => {
    if (document.hidden) {
      this.leave(false);
    }
  };

  private onWindowBlur = (): void => this.leave(true);

  private onMouseLeave = (): void => this.leave(true);

  /** Sortie de page : régénère + avertit (sauf exercice réussi ; sauf souris sur LIVE_PREVIEW). */
  private leave(viaPointer: boolean): void {
    if (this.passed()) {
      return;
    }
    if (viaPointer && this.current()?.mode === 'LIVE_PREVIEW') {
      return;
    }
    // Décale TOUS les exercices/examens (cet exercice se régénère via l'effet
    // qui écoute l'offset global).
    this.cheat.bump();
    this.showWarning.set(true);
  }

  protected dismissWarning(): void {
    this.showWarning.set(false);
  }

  private regen(): void {
    this.taskIndex += 1; // avance : variante garantie différente
    this.current.set(materialize(this.def(), this.rng, this.taskIndex + this.cheat.offset()));
    this.variantId.update((n) => n + 1);
    this.regenerated.set(true);
    if (this.flashTimer) {
      clearTimeout(this.flashTimer);
    }
    this.flashTimer = setTimeout(() => this.regenerated.set(false), 2500);
  }

  protected onAttempt(att: ExerciseAttempt): void {
    if (att.passed) {
      this.passed.set(true);
    }
    this.attempt.emit(att);
  }
}
