import { ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation, computed, inject, input, model, signal, viewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

export interface AdsDoc { title: string; url: string; type: 'pdf' | 'img'; meta?: string; }
export interface AdsViewerLabels { close: string; prev: string; next: string; open: string; download: string; missing: string; }

/**
 * Visualizador de documentos sobre a página (usa <dialog> nativo: Esc, foco e fundo já tratados).
 * ATENÇÃO: as URLs de PDF são marcadas como confiáveis — use apenas arquivos do seu próprio servidor.
 * Uso: <ads-doc-viewer #v [items]="docs" /> ... <button (click)="v.open(2)">
 */
@Component({
  selector: 'ads-doc-viewer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <dialog #dlg class="ads-viewer" (click)="backdrop($event)" (keydown)="key($event)">
      @if (current(); as d) {
        <div class="ads-viewer__panel">
          <header class="ads-viewer__head">
            <div>
              <p class="ads-viewer__title">{{ d.title }}</p>
              <p class="ads-viewer__meta">{{ index() + 1 }} / {{ items().length }}@if (d.meta) { · {{ d.meta }} }</p>
            </div>
            <button type="button" class="ads-viewer__x" [attr.aria-label]="labels().close" (click)="close()">✕</button>
          </header>
          <div class="ads-viewer__body">
            @if (d.type === 'img') {
              @if (missing()) { <p class="ads-viewer__miss">{{ labels().missing }} {{ d.url }}</p> }
              @else { <img [src]="d.url" [alt]="d.title" (error)="missing.set(true)" /> }
            } @else {
              <iframe [src]="safeUrl()" [title]="d.title"></iframe>
            }
          </div>
          <footer class="ads-viewer__foot">
            <div class="ads-viewer__nav">
              <button type="button" [attr.aria-label]="labels().prev" [disabled]="items().length < 2" (click)="step(-1)">←</button>
              <button type="button" [attr.aria-label]="labels().next" [disabled]="items().length < 2" (click)="step(1)">→</button>
            </div>
            <div class="ads-viewer__act">
              <a class="ads-btn" [href]="d.url" target="_blank" rel="noopener">{{ labels().open }}</a>
              <a class="ads-btn ads-btn--primary" [href]="d.url" download>{{ labels().download }}</a>
            </div>
          </footer>
        </div>
      }
    </dialog>
  `,
  styles: `
    dialog.ads-viewer { padding: 0; border: 1px solid var(--ads-rule); background: var(--ads-bg); color: var(--ads-fg); width: min(1000px, calc(100% - 32px)); max-height: calc(100% - 32px); }
    dialog.ads-viewer::backdrop { background: rgba(20, 19, 17, .62); }
    body:has(dialog.ads-viewer[open]) { overflow: hidden; }
    .ads-viewer__panel { display: flex; flex-direction: column; max-height: calc(100vh - 32px); }
    .ads-viewer__head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; padding: 16px 20px; border-bottom: 1px solid var(--ads-rule); }
    .ads-viewer__title { margin: 0; font: 600 19px/1.3 var(--ads-font-display); }
    .ads-viewer__meta { margin: 0; font-size: 12px; color: var(--ads-muted); }
    .ads-viewer__body { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; overflow: auto; background: color-mix(in srgb, var(--ads-fg) 5%, var(--ads-bg)); }
    .ads-viewer__body img { max-width: 100%; max-height: 70vh; object-fit: contain; display: block; }
    .ads-viewer__body iframe { width: 100%; height: 70vh; border: 0; background: #fff; }
    .ads-viewer__miss { padding: 48px 24px; text-align: center; color: var(--ads-muted); }
    .ads-viewer__foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding: 12px 20px; border-top: 1px solid var(--ads-rule); }
    .ads-viewer__nav, .ads-viewer__act { display: flex; gap: 8px; }
    .ads-viewer__x, .ads-viewer__nav button { width: 44px; min-height: 44px; border: 1px solid var(--ads-rule); background: transparent; color: var(--ads-fg); font: inherit; cursor: pointer; }
    .ads-viewer__nav button:disabled { opacity: .4; cursor: default; }
  `,
})
export class AdsDocViewer {
  readonly items = input.required<AdsDoc[]>();
  readonly index = model(0);
  readonly labels = input<AdsViewerLabels>({ close: 'Fechar', prev: 'Anterior', next: 'Próximo', open: 'Abrir ↗', download: 'Baixar', missing: 'Arquivo não encontrado:' });
  protected readonly missing = signal(false);
  private readonly dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly current = computed(() => this.items()[this.index()]);
  protected readonly safeUrl = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.current()?.url ?? ''));

  open(i = 0): void {
    this.index.set(i);
    this.missing.set(false);
    this.dlg().nativeElement.showModal();
  }
  close(): void { this.dlg().nativeElement.close(); }
  step(n: number): void {
    const len = this.items().length;
    this.index.set((this.index() + n + len) % len);
    this.missing.set(false);
  }
  protected backdrop(e: MouseEvent): void { if (e.target === this.dlg().nativeElement) this.close(); }
  protected key(e: KeyboardEvent): void {
    if (e.key === 'ArrowLeft') this.step(-1);
    else if (e.key === 'ArrowRight') this.step(1);
  }
}
