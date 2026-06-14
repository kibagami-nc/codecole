import { Component, computed, input } from '@angular/core';

/** Affiche la sortie standard / les erreurs d'une exécution. */
@Component({
  selector: 'app-console-output',
  template: `
    <div class="console">
      <div class="console__bar mono">{{ title() }}</div>
      <pre class="console__body mono" [class.console__body--error]="!!error()">{{ text() }}</pre>
    </div>
  `,
  styles: [`
    .console {
      border-radius: var(--radius-sm);
      overflow: hidden;
      border: 1px solid var(--editor-line);
      background: #16150f;
    }
    .console__bar {
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--faint);
      padding: 0.45rem 0.8rem;
      border-bottom: 1px solid var(--editor-line);
    }
    .console__body {
      margin: 0;
      padding: 0.85rem 1rem;
      min-height: 2.5rem;
      max-height: 18rem;
      overflow: auto;
      color: var(--editor-ink);
      font-size: 0.88rem;
      line-height: 1.55;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .console__body--error { color: #f2a99a; }
  `],
})
export class ConsoleOutput {
  readonly output = input<string>('');
  readonly error = input<string | null>(null);
  readonly title = input<string>('Sortie');

  readonly text = computed(() => {
    const err = this.error();
    const out = this.output();
    if (err) {
      return (out ? out + '\n' : '') + err;
    }
    return out || '—';
  });
}
