import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { I18nService } from '../core/i18n.service';
import { POSTS } from '../data/posts.data';
import { Blog } from './blog/home/blog';

describe('Blog (busca)', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('ads-lang', 'pt');
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  async function setup() {
    const fixture = TestBed.createComponent(Blog);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector('#bq') as HTMLInputElement;
    const titles = () => Array.from(el.querySelectorAll('.bl h3 a, .bl h4 a')).map((a) => a.textContent?.trim() ?? '');
    const count = () => el.querySelector('.bn')?.textContent?.trim();
    const type = async (value: string) => {
      input.value = value;
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };
    return { fixture, el, input, titles, count, type };
  }

  it('sem busca, lista todos os posts e não mostra contagem', async () => {
    const { titles, count } = await setup();
    expect(titles()).toHaveLength(POSTS.length);
    expect(count()).toBe('');
  });

  it('filtra por palavra do título e mostra a contagem', async () => {
    const { titles, count, type } = await setup();
    await type('mongo');
    expect(titles()).toEqual(['Do SQL ao MongoDB: pensando em documentos']);
    expect(count()).toBe('1 resultado');
  });

  it('ignora acentos e maiúsculas (também no assunto)', async () => {
    const { titles, type } = await setup();
    await type('INTEGRACOES');
    expect(titles()).toEqual(['Liquidando pagamentos via PIX direto do ERP']);
  });

  it('exige todas as palavras e avisa quando não há resultado', async () => {
    const { el, titles, count, type } = await setup();
    await type('sql angular');
    expect(titles()).toHaveLength(0);
    expect(count()).toBe('0 resultados');
    expect(el.querySelector('.ex')?.textContent).toContain('Nenhum post encontrado.');
  });

  it('o resultado único não mostra o rótulo "Em destaque"', async () => {
    const { el, type } = await setup();
    await type('flash');
    expect(el.querySelector('.bl .mt')?.textContent).not.toContain('Em destaque');
  });

  it('Esc limpa o campo e volta à lista completa', async () => {
    const { input, titles, type, fixture } = await setup();
    await type('pix');
    expect(titles()).toHaveLength(1);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(titles()).toHaveLength(POSTS.length);
    expect(input.value).toBe('');
  });

  it('busca no idioma atual', async () => {
    const { titles, count, type, fixture } = await setup();
    await type('thinking');
    expect(titles()).toHaveLength(0);              // "thinking" só existe em inglês
    TestBed.inject(I18nService).lang.set('en');
    await fixture.whenStable();
    expect(titles()).toEqual(['From SQL to MongoDB: thinking in documents']);
    expect(count()).toBe('1 result');
  });
});
