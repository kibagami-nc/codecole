import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  effect,
  input,
  model,
  viewChild,
} from '@angular/core';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import {
  HighlightStyle,
  bracketMatching,
  indentOnInput,
  syntaxHighlighting,
} from '@codemirror/language';
import { cpp } from '@codemirror/lang-cpp';
import { css } from '@codemirror/lang-css';
import { html } from '@codemirror/lang-html';
import { java } from '@codemirror/lang-java';
import { javascript } from '@codemirror/lang-javascript';
import { php } from '@codemirror/lang-php';
import { python } from '@codemirror/lang-python';
import { MySQL, sql } from '@codemirror/lang-sql';
import { EditorState, Extension } from '@codemirror/state';
import {
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from '@codemirror/view';
import { tags as t } from '@lezer/highlight';

/** Coloration syntaxique sobre, accordée à la palette papier/encre/teal. */
const soberHighlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.moduleKeyword], color: '#7cc0b3' },
  { tag: [t.string, t.special(t.string)], color: '#d8b384' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: '#7c766a', fontStyle: 'italic' },
  { tag: [t.number, t.bool, t.null, t.atom], color: '#cf9387' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: '#ece3d2' },
  { tag: [t.typeName, t.className, t.namespace], color: '#9ec9c1' },
  { tag: [t.operator, t.operatorKeyword], color: '#b8b2a6' },
  { tag: [t.propertyName, t.attributeName], color: '#c8b78f' },
  { tag: [t.tagName, t.angleBracket], color: '#7cc0b3' },
  { tag: [t.variableName], color: '#e7decd' },
  { tag: [t.punctuation, t.separator, t.bracket], color: '#9b958a' },
]);

function soberTheme(minRows: number): Extension {
  return EditorView.theme(
    {
      '&': {
        backgroundColor: '#1c1b18',
        color: '#efe9db',
        fontSize: '0.9rem',
        height: 'auto',
      },
      '.cm-content': {
        fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        padding: '0.6rem 0',
        caretColor: '#efe9db',
      },
      '.cm-scroller': {
        fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        lineHeight: '1.6',
        minHeight: `${minRows * 1.6}rem`,
        maxHeight: '60vh',
      },
      '.cm-gutters': {
        backgroundColor: '#1c1b18',
        color: '#6f6a60',
        border: 'none',
      },
      '.cm-activeLine': { backgroundColor: 'rgba(239, 233, 219, 0.04)' },
      '.cm-activeLineGutter': { backgroundColor: 'transparent', color: '#9c968a' },
      '.cm-cursor, .cm-dropCursor': { borderLeftColor: '#efe9db' },
      '&.cm-focused': { outline: 'none' },
      '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': {
        backgroundColor: 'rgba(124, 192, 179, 0.25)',
      },
      '.cm-matchingBracket': {
        backgroundColor: 'rgba(124, 192, 179, 0.25)',
        outline: 'none',
      },
    },
    { dark: true },
  );
}

function langExtension(lang: string): Extension[] {
  switch (lang) {
    case 'python': return [python()];
    case 'html': return [html()];
    case 'css': return [css()];
    case 'javascript': return [javascript()];
    case 'java': return [java()];
    case 'c': return [cpp()];
    case 'php': return [php()];
    case 'mysql':
    case 'sql': return [sql({ dialect: MySQL })];
    default: return [];
  }
}

/** Éditeur de code CodeMirror 6 (coloration, n° de ligne, indentation auto). */
@Component({
  selector: 'app-code-editor',
  template: `
    <div class="ed">
      @if (label()) {
        <div class="ed__bar mono">{{ label() }}</div>
      }
      <div class="ed__host" #host></div>
    </div>
  `,
  styles: [`
    .ed {
      border-radius: var(--radius-sm);
      overflow: hidden;
      border: 1px solid var(--editor-line);
      background: var(--editor-bg);
    }
    .ed__bar {
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--faint);
      padding: 0.45rem 0.8rem;
      border-bottom: 1px solid var(--editor-line);
    }
    .ed__host { display: block; }
    .ed__host .cm-editor { background: var(--editor-bg); }
  `],
})
export class CodeEditor implements OnDestroy {
  readonly value = model<string>('');
  readonly label = input<string>('');
  readonly readonly = input<boolean>(false);
  readonly language = input<string>('text');
  readonly rows = input<number>(8);

  private host = viewChild.required<ElementRef<HTMLDivElement>>('host');
  private view?: EditorView;
  private applyingExternal = false;

  constructor() {
    afterNextRender(() => this.createView());

    effect(() => {
      const v = this.value();
      const view = this.view;
      if (!view || this.applyingExternal) {
        return;
      }
      const current = view.state.doc.toString();
      if (v !== current) {
        this.applyingExternal = true;
        view.dispatch({ changes: { from: 0, to: current.length, insert: v } });
        this.applyingExternal = false;
      }
    });
  }

  private createView(): void {
    const updateListener = EditorView.updateListener.of((u) => {
      if (u.docChanged && !this.applyingExternal) {
        this.value.set(u.state.doc.toString());
      }
    });

    const state = EditorState.create({
      doc: this.value(),
      extensions: [
        lineNumbers(),
        highlightActiveLine(),
        highlightActiveLineGutter(),
        history(),
        bracketMatching(),
        closeBrackets(),
        indentOnInput(),
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        syntaxHighlighting(soberHighlight),
        ...langExtension(this.language()),
        EditorState.readOnly.of(this.readonly()),
        EditorView.editable.of(!this.readonly()),
        soberTheme(this.rows()),
        updateListener,
      ],
    });

    this.view = new EditorView({ state, parent: this.host().nativeElement });
  }

  ngOnDestroy(): void {
    this.view?.destroy();
  }
}
