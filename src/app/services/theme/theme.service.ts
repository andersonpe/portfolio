import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, REQUEST, Service, effect, inject, signal } from '@angular/core';
import { SiteTheme } from '../../types/SiteTheme';

const KEY = 'ads-theme';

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
    console.log(theme);
    console.log(`[${isBrowser ? 'BROWSER' : 'SERVER'}] Request presente?`, !!this.request, '| Tema:', theme);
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

    const match = cookieHeader.match(/(?:^|;\s*)theme=([^;]*)/);
    return (match?.[1] as 'light' | 'dark') || 'light';
  }

  toggle(): void {
    const theme = this.isDark() ? 'light' : 'dark'
    if (isPlatformBrowser(this.platformId)) {
      document.cookie = `theme=${theme}; path=/; max-age=31536000; SameSite=Lax`;
    }
    this.theme.set(theme);
    this.applyThemeToDocument(theme);
  }

  private isDark(): boolean {
    const t = this.theme();
    if (t !== 'auto') return t === 'dark';
    return !!this.dom.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches;
  }

  // private read(): SiteTheme {
  //   try {
  //     const v = this.dom.defaultView?.localStorage.getItem(KEY);
  //     return v === 'light' || v === 'dark' ? v : 'dark';
  //   } catch { return 'auto'; }
  // }
}
