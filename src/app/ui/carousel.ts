import { ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation, input, viewChild } from '@angular/core';

/** Carrossel horizontal com rolagem e setas. Os filhos viram itens. Uso: <ads-carousel heading="Documentos"> ...itens... </ads-carousel> */
@Component({
  selector: 'ads-carousel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="ads-carousel__head">
      <h2 class="ads-carousel__title">{{ heading() }}</h2>
      <div class="ads-carousel__btns">
        <button type="button" class="ads-carousel__btn" [attr.aria-label]="prevLabel()" (click)="scroll(-1)">←</button>
        <button type="button" class="ads-carousel__btn" [attr.aria-label]="nextLabel()" (click)="scroll(1)">→</button>
      </div>
    </div>
    <div class="ads-carousel__track" #track><ng-content /></div>
  `,
  styles: `
    ads-carousel { display: block; }
    .ads-carousel__head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; }
    .ads-carousel__title { margin: 0; font: 600 13px var(--ads-font-body); letter-spacing: .14em; text-transform: uppercase; color: var(--ads-muted); }
    .ads-carousel__btns { display: flex; gap: 8px; }
    .ads-carousel__btn { width: 44px; min-height: 44px; border: 1px solid var(--ads-rule); background: transparent; color: var(--ads-fg); font: inherit; cursor: pointer; }
    .ads-carousel__btn:hover { border-color: var(--ads-fg); }
    .ads-carousel__track { display: flex; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 12px; scrollbar-width: thin; }
    .ads-carousel__track > * { flex: 0 0 min(240px, 72%); scroll-snap-align: start; }
  `,
})
export class AdsCarousel {
  readonly heading = input<string>('');
  readonly prevLabel = input<string>('Anterior');
  readonly nextLabel = input<string>('Próximo');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  scroll(dir: -1 | 1): void {
    const t = this.track().nativeElement;
    t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: 'smooth' });
  }
}
