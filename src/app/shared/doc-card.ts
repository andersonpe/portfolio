import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { ApdsTranslatePipe, I18nService } from '../services/i18n/i18n.service';
import { DocCat, DocItem } from '../data/docs.data';

const CAT: Record<DocCat, string> = { curriculo: 'Currículo', certificados: 'Certificados', idiomas: 'Idiomas' };

/** Cartão de documento (miniatura + título). Estilos: styles.css (.dc, .th, .tg, .pgi). */
@Component({
  selector: 'site-doc-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApdsTranslatePipe],
  host: { style: 'display: block' },
  template: `
    <a class="dc" [href]="doc().file" (click)="open($event)">
      <span class="th">
        <span class="tg">{{ doc().type === 'img' ? 'IMG' : 'PDF' }}</span>
        @if (doc().type === 'img' && !broken()) {
          <img [src]="doc().file" alt="" loading="lazy" (error)="broken.set(true)" />
        } @else {
          <span class="pgi"><i></i><i></i><i></i><i></i><i></i></span>
        }
      </span>
      <h3>{{ i18n.pick(doc().title) }}</h3>
      <p class="dt">{{ category() | apdsT }} · {{ doc().type === 'img' ? 'IMG' : 'PDF' }} · {{ doc().date }}</p>
    </a>
  `,
})
export class DocCard {
  protected readonly i18n = inject(I18nService);
  readonly doc = input.required<DocItem>();
  readonly opened = output<void>();
  protected readonly broken = signal(false);
  protected readonly category = computed(() => CAT[this.doc().cat]);

  protected open(e: MouseEvent): void {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;   // abrir em nova aba continua funcionando
    e.preventDefault();
    this.opened.emit();
  }
}
