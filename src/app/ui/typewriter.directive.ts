import { DestroyRef, Directive, ElementRef, afterNextRender, booleanAttribute, inject, input, numberAttribute, output, signal } from '@angular/core';

/**
 * Efeito "máquina de escrever" sobre os nós de texto do elemento (preserva <em>, <b>...).
 * Uso: <h1 adsTypewriter="42" [delay]="500" (done)="...">Texto <em>destacado</em></h1>
 */
@Directive({
  selector: '[apdsTypewriter]',
  exportAs: 'apdsTypewriter',
  host: { '[class.ads-typing]': 'typing()', '[style.visibility]': "!auto() && !started() ? 'hidden' : null" },
})
export class ApdsTypewriter {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /** milissegundos por caractere */
  readonly speed = input(42, { alias: 'adsTypewriter', transform: (v: unknown) => numberAttribute(v, 42) });
  readonly delay = input(400, { transform: (v: unknown) => numberAttribute(v, 400) });
  /** false = espera start() (ex.: encadear depois de outro texto). Fica invisível até começar. */
  readonly auto = input(true, { transform: booleanAttribute });
  readonly done = output<void>();
  protected readonly started = signal(false);
  readonly typing = signal(false);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    afterNextRender(() => { if (this.auto()) this.start(); });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  /** Inicia (ou reinicia) a digitação. */
  start(): void {
    clearTimeout(this.timer);
    this.started.set(true);
    const el = this.host.nativeElement;
    const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { this.done.emit(); return; }

    el.setAttribute('aria-label', el.textContent ?? '');
    el.style.minHeight = `${el.offsetHeight}px`;
    const walker = el.ownerDocument.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    const texts: string[] = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const t = n as Text;
      if (t.nodeValue?.trim()) { nodes.push(t); texts.push(t.nodeValue); t.nodeValue = ''; }
    }
    let i = 0;
    let j = 0;
    this.typing.set(true);
    const tick = () => {
      if (i >= nodes.length) {
        this.typing.set(false);
        el.style.minHeight = '';
        this.done.emit();
        return;
      }
      j++;
      nodes[i].nodeValue = texts[i].slice(0, j);
      if (j >= texts[i].length) { i++; j = 0; }
      this.timer = setTimeout(tick, this.speed());
    };
    this.timer = setTimeout(tick, this.delay());
  }
}
