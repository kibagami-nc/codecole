import { Component, ElementRef, effect, input, viewChild } from '@angular/core';

/** Aperçu HTML/CSS/JS dans une iframe isolée (origine opaque), mis à jour en direct. */
@Component({
  selector: 'app-live-preview',
  template: `
    <div class="preview">
      <div class="preview__bar mono">Aperçu</div>
      <iframe #frame class="preview__frame" title="Aperçu" sandbox="allow-scripts"></iframe>
    </div>
  `,
  styles: [`
    .preview {
      border-radius: var(--radius-sm);
      overflow: hidden;
      border: 1px solid var(--line);
      background: #ffffff;
    }
    .preview__bar {
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--muted);
      padding: 0.45rem 0.8rem;
      border-bottom: 1px solid var(--line);
      background: var(--surface);
    }
    .preview__frame {
      display: block;
      width: 100%;
      height: 16rem;
      border: 0;
      background: #ffffff;
    }
  `],
})
export class LivePreview {
  readonly html = input<string>('');
  readonly css = input<string>('');
  readonly js = input<string>('');

  private frame = viewChild<ElementRef<HTMLIFrameElement>>('frame');

  constructor() {
    effect(() => {
      const iframe = this.frame()?.nativeElement;
      if (!iframe) {
        return;
      }
      const script = this.js() ? `<script>${this.js()}<\/script>` : '';
      iframe.srcdoc =
        `<!doctype html><html lang="fr"><head><meta charset="utf-8">` +
        `<style>body{font-family:system-ui,Arial,sans-serif;margin:12px;}${this.css()}</style>` +
        `</head><body>${this.html()}${script}</body></html>`;
    });
  }
}
