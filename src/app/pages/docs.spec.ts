import '../../testing/dialog-polyfill';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { DOCS } from '../data/docs.data';
import { Docs } from './docs';

describe('Docs (filtros e visualizador)', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('ads-lang', 'pt');
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  async function setup(cat?: string) {
    const fixture = TestBed.createComponent(Docs);
    if (cat) fixture.componentRef.setInput('cat', cat);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const cards = () => el.querySelectorAll('site-doc-card').length;
    const chip = async (label: string) => {
      const b = Array.from(el.querySelectorAll('button.ads-chip')).find((x) => x.textContent?.trim() === label) as HTMLButtonElement;
      b.click();
      await fixture.whenStable();
    };
    return { fixture, el, cards, chip };
  }

  it('começa mostrando todos os documentos', async () => {
    const { cards } = await setup();
    expect(cards()).toBe(DOCS.length);
  });

  it('filtra por tipo', async () => {
    const { cards, chip } = await setup();
    await chip('Imagens');
    expect(cards()).toBe(DOCS.filter((d) => d.type === 'img').length);
    await chip('PDF');
    expect(cards()).toBe(DOCS.filter((d) => d.type === 'pdf').length);
  });

  it('filtra por categoria e combina com o tipo', async () => {
    const { cards, chip } = await setup();
    await chip('Certificados');
    expect(cards()).toBe(DOCS.filter((d) => d.cat === 'certificados').length);
    await chip('Imagens');
    expect(cards()).toBe(DOCS.filter((d) => d.cat === 'certificados' && d.type === 'img').length);
  });

  it('a categoria da rota (/documentos/:cat) já chega selecionada', async () => {
    const { cards, el } = await setup('idiomas');
    expect(cards()).toBe(DOCS.filter((d) => d.cat === 'idiomas').length);
    const pressed = Array.from(el.querySelectorAll('button.ads-chip[aria-pressed="true"]')).map((b) => b.textContent?.trim());
    expect(pressed).toContain('Idiomas');
  });

  it('categoria inválida na rota cai em "Todos"', async () => {
    const { cards } = await setup('inexistente');
    expect(cards()).toBe(DOCS.length);
  });

  it('avisa quando os filtros não encontram nada', async () => {
    const { el, cards, chip } = await setup();
    await chip('Currículo');
    await chip('Imagens');
    expect(cards()).toBe(0);
    expect(el.querySelector('.ex')?.textContent).toContain('Nenhum documento com esses filtros.');
  });

  it('clicar em um cartão abre o visualizador nesse documento', async () => {
    const { fixture, el } = await setup();
    (el.querySelectorAll('a.dc')[1] as HTMLAnchorElement).click();
    await fixture.whenStable();
    expect(el.querySelector('dialog')?.hasAttribute('open')).toBe(true);
    expect(el.querySelector('.ads-viewer__title')?.textContent?.trim()).toBe('Resultado EF SET (inglês C2)');
  });
});
