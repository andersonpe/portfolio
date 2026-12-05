import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { I18nService } from '../../services/i18n/i18n.service';
import { ApdsSectionHero } from '../sections/hero/hero';

@Component({
  selector: 'apds-page-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ApdsSectionHero,
  ],
  templateUrl: 'home.html',
})
export class ApdsPortfolioHomePage {
  protected readonly i18n = inject(I18nService);

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(this.i18n.t('Anderson Pereira da Silva — Desenvolvedor Full Stack')));
  }
 
}
