import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

describe('StatsService', () => {

  beforeEach(() => {
    //localStorage.clear();
    //localStorage.setItem('ads-lang', 'pt');
    //TestBed.configureTestingModule({});
    //i18n = TestBed.inject(I18nService);
  });

  it('devolve o texto em português por padrão', () => {
    //expect(i18n.t('Experiência')).toBe('Experiência');
  });

  it('traduz para inglês quando o idioma muda e mantém o texto desconhecido', () => {
    //i18n.lang.set('en');
    //expect(i18n.t('Experiência')).toBe('Experience');
    //expect(i18n.t('texto que não está no dicionário')).toBe('texto que não está no dicionário');
  });
  
});
