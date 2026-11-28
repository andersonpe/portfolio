import { DOCUMENT } from '@angular/common';
import { Injectable, Pipe, PipeTransform, Service, computed, effect, inject, signal } from '@angular/core';
import { EN } from '../../core/i18n.en';

export type Lang = 'pt' | 'en';
const KEY = 'ads-lang';
const MONTHS: Record<Lang, string[]> = {
  pt: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'],
  en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
};

/** Idioma, traduções e datas. O texto em português é a chave de tradução (veja i18n.en.ts). */
@Service()
export class I18nService {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(this.initial());
  readonly other = computed<Lang>(() => (this.lang() === 'pt' ? 'en' : 'pt'));

  /** Rótulos do visualizador de documentos no idioma atual. */
  readonly viewerLabels = computed(() => ({
    close: this.t('Fechar'), prev: this.t('Anterior'), next: this.t('Próximo'),
    open: this.t('Abrir ↗'), download: this.t('Baixar'), missing: this.t('Arquivo não encontrado: '),
  }));

  constructor() {
    effect(() => {
      const l = this.lang();
      this.doc.documentElement.lang = l === 'en' ? 'en' : 'pt-BR';
      try { this.doc.defaultView?.localStorage.setItem(KEY, l); } catch { /* ignorar */ }
    });
  }

  t(pt: string): string { return this.lang() === 'en' ? (EN[pt] ?? pt) : pt; }
  pick<T>(v: { pt: T; en: T }): T { return v[this.lang()]; }
  toggle(): void { this.lang.set(this.other()); }

  /** "2026-11-12" -> "12 NOV 2026" (pt) ou "NOV 12, 2026" (en) */
  date(iso: string): string {
    const [y, m, d] = iso.split('-');
    const mo = MONTHS[this.lang()][+m - 1];
    return this.lang() === 'en' ? `${mo} ${+d}, ${y}` : `${d} ${mo} ${y}`;
  }

  private initial(): Lang {
    try {
      const s = this.doc.defaultView?.localStorage.getItem(KEY);
      if (s === 'pt' || s === 'en') return s;
    } catch { /* ignorar */ }
    return (this.doc.defaultView?.navigator?.language ?? 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  }
}

/** Uso: {{ 'texto em português' | adsT }} */
@Pipe({ name: 'adsT', pure: false })
export class AdsTranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);
  transform(pt: string): string { return this.i18n.t(pt); }
}
