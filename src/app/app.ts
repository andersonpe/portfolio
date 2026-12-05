import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ApdsTranslatePipe } from './services/i18n/i18n.service';
import { ThemeService } from './services/theme/theme.service';
import { ApdsSiteFooter } from './shared/site-footer';
import { ApdsPortfolioSiteMenu } from './shared/menu/site-menu';
import { ApdsLanguageSwitcher } from './shared/language-switcher/language-switcher';
import { ApdsThemeSwitcher } from './shared/theme-switcher/theme-switcher';
import { ApdsRegionMap } from './shared/region-map';
import { ApdsMenuButton } from './shared/menu-button/menu-button';
import { MenuService } from './services/menu/menu.service';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    RouterLink,
    ApdsTranslatePipe,
    ApdsLanguageSwitcher,
    ApdsPortfolioSiteMenu,
    ApdsSiteFooter,
    ApdsLanguageSwitcher,
    ApdsThemeSwitcher,
    ApdsRegionMap,
    ApdsMenuButton
],
  templateUrl: `app.html`,
})
export class App {
  protected readonly themeService = inject(ThemeService);
  protected readonly menuService = inject(MenuService);
}
