import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApdsTranslatePipe } from '../../services/i18n/i18n.service';
import { MenuService } from '../../services/menu/menu.service';
import { MenuItem } from '../../types/MenuItem';
import { LocalizedRouterService } from '../../services/localized-routes/localized-routes.service';

@Component({
  selector: 'apds-site-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ApdsTranslatePipe],
  host: { '(document:keydown.escape)': 'closed.emit()' },
  template: `
    @if (open()) {
      <div id="painel" class="painel" role="dialog" aria-modal="true" [attr.aria-label]="'Menu' | apdsT">
        <nav [attr.aria-label]="'Seções' | apdsT">
          @for (item of menuItems(); track item.label; let i = $index) {
            <a [routerLink]="navRouter.commands(item.key)" (click)="closed.emit()">
              <small>{{ i + 1 < 10 ? '0' + (i + 1) : i + 1 }}</small><span>{{ item.label | apdsT }}</span>
            </a>
          }
        </nav>
      </div>
    }
  `,
})
export class SiteMenu {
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
