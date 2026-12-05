import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ApdsTranslatePipe } from './services/i18n/i18n.service';
import { ThemeService } from './services/theme/theme.service';
import { ApdsSiteFooter } from './shared/site-footer';
import { SiteMenu } from './shared/menu/site-menu';
import { ApdsLanguageSwitcher } from './core/language-switcher/language-switcher';
import { ApdsThemeSwitcher } from './core/theme-switcher/theme-switcher';
import { ApdsRegionMap } from './shared/region-map';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    RouterLink,
    ApdsTranslatePipe,
    ApdsLanguageSwitcher,
    SiteMenu,
    ApdsSiteFooter,
    ApdsLanguageSwitcher,
    ApdsThemeSwitcher,
    ApdsRegionMap
],
  templateUrl: `app.html`,
})
export class App {
  protected readonly theme = inject(ThemeService);
  protected readonly menuOpen = signal(false);
}
