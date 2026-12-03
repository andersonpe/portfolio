import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, REQUEST, Service, effect, inject, signal } from '@angular/core';
import { SiteTheme } from '../../types/SiteTheme';
import { LOCAL } from '../../data/local/local.data';

@Service()
export class ThemeService {
  private readonly dom = inject(DOCUMENT);
  private platformId = inject(PLATFORM_ID);
  private request = inject(REQUEST, { optional: true }); 
  
  readonly theme = signal<SiteTheme>(this.getThemeFromCookie());

  constructor() {
    effect(() => {

    //   const t = this.theme();
    //   const root = this.dom.documentElement;
    //   if (t === 'auto') root.removeAttribute('data-theme');
    //   else root.setAttribute('data-theme', t);
    //   try { this.dom.defaultView?.localStorage.setItem(KEY, t); } catch { /* storage indisponível */ }
    });
  }

  initTheme() {
    const isBrowser = isPlatformBrowser(this.platformId);
    const theme = this.getThemeFromCookie();
    this.applyThemeToDocument(theme);
  }

  private applyThemeToDocument(theme: 'light' | 'dark') {
    const root = this.dom.documentElement;
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }

  private getThemeFromCookie(): 'light' | 'dark' {
    const cookieHeader = isPlatformBrowser(this.platformId)
      ? this.dom.cookie
      : this.request?.headers.get('cookie') || '';

    const match = cookieHeader.match(/(?:^|;\s*)apds-theme=([^;]*)/);
    return (match?.[1] as 'light' | 'dark') || 'light';
  }

  toggle(): void {
    const theme = this.isDark() ? 'light' : 'dark'
    if (isPlatformBrowser(this.platformId)) {
      document.cookie = `${LOCAL.THEME}=${theme}; path=/; max-age=31536000; SameSite=Lax`;
    }
    this.theme.set(theme);
    this.applyThemeToDocument(theme);
  }

  private isDark(): boolean {
    const t = this.theme();
    if (t !== 'auto') return t === 'dark';
    return !!this.dom.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches;
  }

}
