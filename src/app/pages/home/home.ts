import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { I18nService } from '../../services/i18n/i18n.service';
import { Hero } from '../sections/hero/hero';

@Component({
  selector: 'apds-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Hero,
  ],
  templateUrl: 'home.html',
})
export class Home {
  protected readonly i18n = inject(I18nService);

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(this.i18n.t('Anderson Pereira da Silva — Desenvolvedor Full Stack')));
  }
 
}
