import { Component, computed, inject, input, output } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { LessonStep } from '../../shared/models';
import { ExerciseStage } from '../exercise-stage/exercise-stage';
import { ExerciseAttempt } from '../exercise-runner/exercise-runner';

/** Affiche une étape de leçon : texte, schéma, exemple de code, ou exercice. */
@Component({
  selector: 'app-lesson-step',
  imports: [ExerciseStage],
  template: `
    @switch (step().kind) {
      @case ('prose') {
        <div class="step step--prose">
          @if (step().title) { <h3>{{ step().title }}</h3> }
          <div class="prose" [innerHTML]="step().body || ''"></div>
        </div>
      }
      @case ('diagram') {
        <figure class="step step--diagram">
          @if (step().title) { <figcaption class="label diagram__label">{{ step().title }}</figcaption> }
          <div class="diagram" [innerHTML]="safeSvg()"></div>
          @if (step().caption) { <p class="diagram__cap muted">{{ step().caption }}</p> }
        </figure>
      }
      @case ('code-sample') {
        <div class="step step--code">
          @if (step().title) { <p class="label">{{ step().title }}</p> }
          <pre class="sample mono">{{ step().code }}</pre>
        </div>
      }
      @case ('exercise') {
        <app-exercise-stage
          [def]="step().exercise!"
          [codeLabel]="codeLabel()"
          [codeLang]="codeLang()"
          (attempt)="attempt.emit($event)" />
      }
    }
  `,
  styles: [`
    .step { margin: 0; }
    .prose { color: var(--ink-soft); }
    .prose :first-child { margin-top: 0; }
    .prose code {
      font-family: var(--mono);
      font-size: 0.88em;
      background: var(--surface-2);
      padding: 0.1em 0.35em;
      border-radius: 4px;
    }
    .sample {
      margin: 0.4rem 0 0;
      padding: 0.9rem 1rem;
      background: var(--editor-bg);
      color: var(--editor-ink);
      border-radius: var(--radius-sm);
      font-size: 0.88rem;
      line-height: 1.6;
      white-space: pre;
      overflow-x: auto;
    }
    .step--diagram { margin: 0; }
    .diagram__label { display: block; margin-bottom: 0.6rem; }
    .diagram {
      display: flex;
      justify-content: center;
      padding: 0.5rem 0;
      border: 1px solid var(--line);
      border-radius: var(--radius);
      background: var(--surface);
    }
    .diagram :where(svg) { max-width: 100%; height: auto; }
    .diagram__cap { margin: 0.5rem 0 0; font-size: 0.85rem; text-align: center; }
  `],
})
export class LessonStepComponent {
  readonly step = input.required<LessonStep>();
  readonly codeLabel = input<string>('Programme');
  readonly codeLang = input<string>('text');
  readonly attempt = output<ExerciseAttempt>();

  private sanitizer = inject(DomSanitizer);
  protected readonly safeSvg = computed(() =>
    this.step().svg ? this.sanitizer.bypassSecurityTrustHtml(this.step().svg!) : '',
  );
}
