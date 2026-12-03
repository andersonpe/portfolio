import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Injectable,
  Pipe,
  PipeTransform,
  PLATFORM_ID,
  REQUEST,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { EN } from '../../core/i18n.en';
import { LOCAL } from '../../data/local/local.data';
import { ROUTE_SLUGS } from '../../routes/route-slugs';

export type Lang = 'pt' | 'en';
const MONTHS: Record<Lang, string[]> = {
  pt: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'],
  en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly request = inject(REQUEST, { optional: true });

  readonly lang = signal<Lang>(this.resolveInitialLang());
  readonly other = computed<Lang>(() => (this.lang() === 'pt' ? 'en' : 'pt'));

  readonly viewerLabels = computed(() => ({
    close: this.t('Fechar'),
    prev: this.t('Anterior'),
    next: this.t('Próximo'),
    open: this.t('Abrir ↗'),
    download: this.t('Baixar'),
    missing: this.t('Arquivo não encontrado: '),
  }));

  constructor() {
    effect(() => {
      const l = this.lang();

      // 1. Atualiza a tag <html lang="..."> (funciona no SSR e Browser)
      if (this.doc.documentElement) {
        this.doc.documentElement.lang = l === 'en' ? 'en' : 'pt-BR';
      }

      // 2. Salva o cookie apenas no Browser
      if (isPlatformBrowser(this.platformId)) {
        document.cookie = `${LOCAL.LANGUAGE}=${l}; path=/; max-age=31536000; SameSite=Lax`;
      }
    });
  }

  t(pt: string): string {
    return this.lang() === 'en' ? (EN[pt] ?? pt) : pt;
  }

  pick<T>(v: { pt: T; en: T }): T {
    return v[this.lang()];
  }

  toggle(): void {
    this.lang.update((current) => (current === 'pt' ? 'en' : 'pt'));
  }

  setLang(newLang: Lang): void {
    if (this.lang() !== newLang) {
      this.lang.set(newLang);
    }
  }

  date(iso: string): string {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    const mo = MONTHS[this.lang()][+m - 1];
    return this.lang() === 'en' ? `${mo} ${+d}, ${y}` : `${d} ${mo} ${y}`;
  }

  private resolveInitialLang(): Lang {
        // 2. Tenta inferir pela URL acessada (tanto SSR quanto Browser)
    const pathname = this.getInitialPathname();
    const urlLang = this.detectLangFromPathname(pathname);
    if (urlLang) {
      return urlLang;
    }

    // 1. Tenta ler o cookie no Browser ou no Servidor (SSR)
    const rawCookies = isPlatformBrowser(this.platformId)
      ? document.cookie
      : this.request?.headers.get('cookie') ?? '';

    const match = rawCookies.match(new RegExp(`(?:^|;\\s*)${LOCAL.LANGUAGE}=(pt|en)(?:;|$)`));
    if (match?.[1]) {
      return match[1] as Lang;
    }



    // 3. Fallback: Accept-Language no SSR ou navigator.language no Browser
    if (isPlatformBrowser(this.platformId)) {
      return (navigator.language ?? 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
    } else {
      const acceptLang = this.request?.headers.get('accept-language') ?? '';
      return acceptLang.toLowerCase().includes('en') ? 'en' : 'pt';
    }
  }

  /**
 * Extrai o pathname da URL atual de forma segura tanto no Browser quanto no SSR (Node.js).
 */
private getInitialPathname(): string {
  // 1. Execução no Navegador (Client-side)
  if (isPlatformBrowser(this.platformId)) {
    return this.doc.defaultView?.location.pathname ?? '';
  }

  // 2. Execução no Servidor (SSR Node.js) via token REQUEST
  const rawUrl = this.request?.url;
  if (!rawUrl) return '';

  try {
    // Trata URLs relativas e absolutas enviadas na requisição do SSR
    return new URL(rawUrl, 'http://localhost').pathname;
  } catch {
    return rawUrl.split('?')[0].split('#')[0];
  }
}

/**
 * Mapeia a primeira parte do pathname (/educacao -> 'pt', /education -> 'en')
 */
private detectLangFromPathname(pathname: string): Lang | null {
  // Normaliza a string da URL (remove acentos/encodings e pega a primeira palavra da rota)
  const decodedPath = decodeURIComponent(pathname);
  const firstSegment = decodedPath.split('/').filter(Boolean)[0]?.toLowerCase() ?? '';

  if (!firstSegment) return null;

  // Busca em qual lista de slugs a rota se encaixa
  for (const [_, slugs] of Object.entries(ROUTE_SLUGS)) {
    if (slugs.pt.toLowerCase() === firstSegment) return 'pt';
    if (slugs.en.toLowerCase() === firstSegment) return 'en';
  }

  return null;
}

/**
 * Leitura do cookie "ads-lang" tanto no Browser quanto no SSR
 */
private readLangFromCookie(): Lang | null {
  const rawCookies = isPlatformBrowser(this.platformId)
    ? document.cookie
    : this.request?.headers.get('cookie') ?? '';

  const match = rawCookies.match(new RegExp(`(?:^|;\\s*)${LOCAL.LANGUAGE}=(pt|en)(?:;|$)`));
  return (match?.[1] as Lang) ?? null;
}

/**
 * Fallback via Accept-Language (SSR) ou navigator.language (Browser)
 */
private detectBrowserOrHeaderLang(): Lang {
  if (isPlatformBrowser(this.platformId)) {
    return (navigator.language ?? 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  }

  const acceptLang = this.request?.headers.get('accept-language') ?? '';
    return acceptLang.toLowerCase().includes('en') ? 'en' : 'pt';
  }
}


@Pipe({ name: 'apdsT', pure: false, standalone: true })
export class ApdsTranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(pt: string): string {
    return this.i18n.t(pt);
  }
}
