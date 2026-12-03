import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { ApdsTranslatePipe } from '../services/i18n/i18n.service';
import { qrMatrix } from '../core/qr';
import { brandedQr, brandedQrSvg } from '../core/qr-brand';
import { BrandedQr } from './branded-qr';

const enc = encodeURIComponent;

/**
 * Botão "Compartilhar": X, LinkedIn, e-mail, copiar link e QR Code com a marca.
 * Compartilha o endereço aberto no momento. Uso: <site-share-menu [title]="título do post" />
 */
@Component({
  selector: 'site-share-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandedQr, ApdsTranslatePipe],
  host: { '(document:click)': 'outside($event)', '(document:keydown.escape)': 'open.set(false)' },
  template: `
    <div class="share">
      <button type="button" class="shb" aria-haspopup="true" [attr.aria-expanded]="open()" (click)="toggle()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="M16 6l-4-4-4 4" /><path d="M12 2v13" /></svg>
        <span>{{ 'Compartilhar' | apdsT }}</span>
      </button>
      @if (open()) {
        <div class="shm" role="menu">
          <a role="menuitem" [href]="xUrl()" target="_blank" rel="noopener"><span class="shi">X</span>{{ 'Compartilhar no X' | apdsT }}</a>
          <a role="menuitem" [href]="linkedinUrl()" target="_blank" rel="noopener"><span class="shi">in</span>{{ 'Compartilhar no LinkedIn' | apdsT }}</a>
          <a role="menuitem" [href]="mailUrl()">
            <span class="shi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg></span>{{ 'Enviar por e-mail' | apdsT }}
          </a>
          <button type="button" role="menuitem" (click)="copy()">
            <span class="shi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg></span>{{ 'Copiar link' | apdsT }}
          </button>
          <button type="button" role="menuitem" (click)="showQr()">
            <span class="shi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3zM14 20h3M20 17v4" /></svg></span>{{ 'QR Code' | apdsT }}
          </button>
          <p class="dt shs" role="status" aria-live="polite">{{ status() | apdsT }}</p>
        </div>
      }
      <dialog #qrd class="qrd" [attr.aria-label]="'QR Code' | apdsT" (click)="dialogClick($event)">
        <div class="qrp">
          <div class="qrh">
            <p class="vtt">{{ 'QR Code' | apdsT }}</p>
            <button type="button" class="vx" [attr.aria-label]="'Fechar' | apdsT" (click)="closeQr()">✕</button>
          </div>
          <div class="qrb">
            @if (qrState().matrix; as m) {
              <site-branded-qr [matrix]="m" />
            } @else if (qrState().error) {
              <p class="ex">{{ 'O endereço é longo demais para gerar o QR Code.' | apdsT }}</p>
            }
          </div>
          <p class="dt">{{ 'Aponte a câmera do celular para abrir este post.' | apdsT }}</p>
          <p class="dt qru">{{ qrValue() }}</p>
          @if (qrState().matrix) {
            <button type="button" class="btn" (click)="downloadQr()">{{ 'Baixar QR Code (SVG)' | apdsT }}</button>
          }
        </div>
      </dialog>
    </div>
  `,
})
export class ShareMenu {
  private readonly doc = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('qrd');

  /** título do conteúdo (vai no texto do X e no assunto do e-mail) */
  readonly title = input.required<string>();

  protected readonly open = signal(false);
  protected readonly status = signal('');
  protected readonly href = signal('');
  protected readonly qrValue = signal('');

  protected readonly xUrl = computed(() => `https://x.com/intent/post?text=${enc(this.title())}&url=${enc(this.href())}`);
  protected readonly linkedinUrl = computed(() => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(this.href())}`);
  protected readonly mailUrl = computed(() => `mailto:?subject=${enc(this.title())}&body=${enc(`${this.title()}\n\n${this.href()}`)}`);
  protected readonly qrState = computed(() => {
    const v = this.qrValue();
    if (!v) return { matrix: null, error: false };
    try { return { matrix: qrMatrix(v), error: false }; } catch { return { matrix: null, error: true }; }
  });

  protected toggle(): void {
    this.href.set(this.doc.location.href);       // sempre o endereço atual
    this.status.set('');
    this.open.update((v) => !v);
  }

  protected outside(e: Event): void {
    if (this.open() && !this.host.nativeElement.contains(e.target as Node)) this.open.set(false);
  }

  protected async copy(): Promise<void> {
    const url = this.href();
    let ok = false;
    try {
      await this.doc.defaultView!.navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      ok = this.legacyCopy(url);                 // navegadores sem a API da área de transferência
    }
    this.status.set(ok ? 'Link copiado!' : 'Não foi possível copiar o link.');
  }

  private legacyCopy(text: string): boolean {
    const area = this.doc.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;opacity:0';
    this.doc.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = this.doc.execCommand('copy'); } catch { /* ignorar */ }
    area.remove();
    return ok;
  }

  protected showQr(): void {
    this.open.set(false);
    this.qrValue.set(this.href());
    this.dialog().nativeElement.showModal();
  }
  protected closeQr(): void { this.dialog().nativeElement.close(); }
  protected dialogClick(e: MouseEvent): void { if (e.target === this.dialog().nativeElement) this.closeQr(); }

  protected downloadQr(): void {
    const m = this.qrState().matrix;
    if (!m) return;
    const url = URL.createObjectURL(new Blob([brandedQrSvg(brandedQr(m))], { type: 'image/svg+xml' }));
    const a = this.doc.createElement('a');
    a.href = url;
    a.download = 'qr-anderson-da-silva.svg';
    a.click();
    URL.revokeObjectURL(url);
  }
}
