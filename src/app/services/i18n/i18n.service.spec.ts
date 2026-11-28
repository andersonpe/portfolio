import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  let i18n: I18nService;

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('ads-lang', 'pt');
    TestBed.configureTestingModule({});
    i18n = TestBed.inject(I18nService);
  });

  it('devolve o texto em português por padrão', () => {
    expect(i18n.t('Experiência')).toBe('Experiência');
  });

  it('traduz para inglês quando o idioma muda e mantém o texto desconhecido', () => {
    i18n.lang.set('en');
    expect(i18n.t('Experiência')).toBe('Experience');
    expect(i18n.t('texto que não está no dicionário')).toBe('texto que não está no dicionário');
  });

  it('alterna entre pt e en', () => {
    i18n.toggle();
    expect(i18n.lang()).toBe('en');
    i18n.toggle();
    expect(i18n.lang()).toBe('pt');
  });

  it('escolhe o valor do idioma atual em pick()', () => {
    const v = { pt: 'olá', en: 'hello' };
    expect(i18n.pick(v)).toBe('olá');
    i18n.lang.set('en');
    expect(i18n.pick(v)).toBe('hello');
  });

  it('formata datas nos dois idiomas', () => {
    expect(i18n.date('2026-11-12')).toBe('12 NOV 2026');
    i18n.lang.set('en');
    expect(i18n.date('2026-11-12')).toBe('NOV 12, 2026');
  });

  it('atualiza o atributo lang do documento e guarda a escolha', () => {
    i18n.lang.set('en');
    TestBed.inject(ApplicationRef).tick();
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('ads-lang')).toBe('en');
  });
});
