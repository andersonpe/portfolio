import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdsTranslatePipe } from '../services/i18n/i18n.service';

interface Item { label: string; fragment?: string; link: string; }

/** Menu em tela cheia. O botão que abre fica no cabeçalho (app.ts). */
@Component({
  selector: 'apds-site-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AdsTranslatePipe],
  host: { '(document:keydown.escape)': 'closed.emit()' },
  template: `
    @if (open()) {
      <div id="painel" class="painel" role="dialog" aria-modal="true" [attr.aria-label]="'Menu' | adsT">
        <nav [attr.aria-label]="'Seções' | adsT">
          @for (it of items; track it.label; let i = $index) {
            <a [routerLink]="it.link" [fragment]="it.fragment" (click)="closed.emit()">
              <small>{{ i + 1 < 10 ? '0' + (i + 1) : i + 1 }}</small><span>{{ it.label | adsT }}</span>
            </a>
          }
        </nav>
      </div>
    }
  `,
})
export class SiteMenu {
  readonly open = input(false);
  readonly closed = output<void>();
  protected readonly items: Item[] = [
    { label: 'Sobre', link: '/', fragment: 'sobre' },
    { label: 'Experiência', link: '/', fragment: 'experiencia' },
    { label: 'Projetos', link: '/', fragment: 'projetos' },
    { label: 'Blog', link: '/blog' },
    { label: 'Competências', link: '/', fragment: 'competencias' },
    { label: 'Formação', link: '/', fragment: 'formacao' },
    { label: 'Idiomas', link: '/', fragment: 'idiomas' },
    { label: 'Cursos e certificados', link: '/', fragment: 'cursos' },
    { label: 'Contato', link: '/', fragment: 'contato' },
  ];

  constructor() {
    const doc = inject(DOCUMENT);
    effect(() => doc.body.classList.toggle('menu-open', this.open()));
  }
}
