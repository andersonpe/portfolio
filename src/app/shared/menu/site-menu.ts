import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApdsTranslatePipe } from '../../services/i18n/i18n.service';
import { MenuService } from '../../services/menu/menu.service';
import { LocalizedRouterService } from '../../services/localized-routes/localized-routes.service';

@Component({
  selector: 'apds-site-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink, 
    ApdsTranslatePipe
  ],
  host: { '(document:keydown.escape)': 'closed.emit()' },
  templateUrl: `site-menu.html`,
})
export class ApdsPortfolioSiteMenu {
  menuService = inject(MenuService);
  readonly open = input(false);
  readonly closed = output<void>();
  protected readonly menuItems = this.menuService.menu;
  protected readonly navRouter = inject(LocalizedRouterService);

  constructor() {
    const doc = inject(DOCUMENT);
    effect(() => doc.body.classList.toggle('menu-open', this.open()));
  }
}
