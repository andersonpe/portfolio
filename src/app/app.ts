import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AdsTranslatePipe, I18nService } from './services/i18n/i18n.service';
import { ThemeService } from './services/theme/theme.service';
import { SiteFooter } from './shared/site-footer';
import { SiteMenu } from './shared/site-menu';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, AdsTranslatePipe, SiteMenu, SiteFooter],
  template: `
    <header>
      <div class="wrap">
        <a class="brand" routerLink="/" aria-label="Anderson da Silva">anderson <em>da silva</em></a>
        <div class="acts">
          <button id="lang" type="button" (click)="i18n.toggle()">{{ i18n.other().toUpperCase() }}</button>
          <button id="tema" type="button" (click)="theme.toggle()">{{ 'Tema' | adsT }}</button>
          <button id="mbtn" class="mbtn" type="button" aria-controls="painel" [attr.aria-expanded]="menuOpen()"
                  [attr.aria-label]="(menuOpen() ? 'Fechar menu' : 'Abrir menu') | adsT" (click)="menuOpen.set(!menuOpen())">
            <svg class="h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            <svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            Menu
          </button>
        </div>
      </div>
    </header>
    <apds-site-menu [open]="menuOpen()" (closed)="menuOpen.set(false)" />
    <router-outlet />
    <site-footer />
  `,
})
export class App {
  protected readonly i18n = inject(I18nService);
  protected readonly theme = inject(ThemeService);
  protected readonly menuOpen = signal(false);
}
