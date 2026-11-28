import '../../testing/dialog-polyfill';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ShareMenu } from './share-menu';

const TITULO = 'Do SQL ao MongoDB: pensando em documentos';

@Component({ imports: [ShareMenu], template: `<site-share-menu [title]="titulo" />` })
class Host { readonly titulo = TITULO; }

describe('ShareMenu', () => {
  const writeText = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('ads-lang', 'pt');
    writeText.mockReset().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  });
  afterEach(() => { vi.restoreAllMocks(); history.replaceState(null, '', '/'); });

  async function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const toggle = () => (el.querySelector('.shb') as HTMLButtonElement);
    const abrir = async () => { toggle().click(); await fixture.whenStable(); };
    const item = (txt: string) => Array.from(el.querySelectorAll('[role="menuitem"]')).find((x) => x.textContent?.includes(txt)) as HTMLElement;
    return { fixture, el, toggle, abrir, item };
  }

  it('começa fechado e abre com cinco opções', async () => {
    const { el, toggle, abrir } = await setup();
    expect(el.querySelector('.shm')).toBeNull();
    expect(toggle().getAttribute('aria-expanded')).toBe('false');
    await abrir();
    expect(toggle().getAttribute('aria-expanded')).toBe('true');
    expect(el.querySelectorAll('[role="menuitem"]')).toHaveLength(5);
  });

  it('os links de X, LinkedIn e e-mail levam o título e o endereço atual', async () => {
    const { abrir, item } = await setup();
    await abrir();
    const url = encodeURIComponent(location.href), titulo = encodeURIComponent(TITULO);
    const x = item('Compartilhar no X').getAttribute('href')!;
    expect(x.startsWith('https://x.com/intent/post?')).toBe(true);
    expect(x).toContain(`text=${titulo}`);
    expect(x).toContain(`url=${url}`);
    expect(item('LinkedIn').getAttribute('href')).toBe(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`);
    const mail = item('e-mail').getAttribute('href')!;
    expect(mail.startsWith('mailto:?subject=')).toBe(true);
    expect(mail).toContain(titulo);
    expect(mail).toContain(url);
  });

  it('copia o link e avisa', async () => {
    const { el, fixture, abrir, item } = await setup();
    await abrir();
    item('Copiar link').click();
    await fixture.whenStable();
    expect(writeText).toHaveBeenCalledWith(location.href);
    expect(el.querySelector('.shs')?.textContent?.trim()).toBe('Link copiado!');
  });

  it('usa o plano B quando a área de transferência falha, e avisa se nada funciona', async () => {
    const { el, fixture, abrir, item } = await setup();
    writeText.mockRejectedValue(new Error('negado'));
    (document as unknown as { execCommand: () => boolean }).execCommand = vi.fn(() => true);
    await abrir();
    item('Copiar link').click();
    await fixture.whenStable();
    expect(el.querySelector('.shs')?.textContent?.trim()).toBe('Link copiado!');
    (document as unknown as { execCommand: () => boolean }).execCommand = vi.fn(() => false);
    item('Copiar link').click();
    await fixture.whenStable();
    expect(el.querySelector('.shs')?.textContent?.trim()).toBe('Não foi possível copiar o link.');
  });

  it('o QR Code abre em um diálogo com o endereço atual e fecha o menu', async () => {
    const { el, fixture, abrir, item } = await setup();
    await abrir();
    item('QR Code').click();
    await fixture.whenStable();
    expect(el.querySelector('dialog')?.hasAttribute('open')).toBe(true);
    expect(el.querySelector('.shm')).toBeNull();
    expect(el.querySelector('site-branded-qr svg')).not.toBeNull();
    expect(el.querySelector('.qru')?.textContent?.trim()).toBe(location.href);
  });

  it('baixa o QR Code em SVG', async () => {
    const { el, fixture, abrir, item } = await setup();
    const criar = vi.fn(() => 'blob:qr');
    Object.assign(URL, { createObjectURL: criar, revokeObjectURL: vi.fn() });
    const clique = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    await abrir();
    item('QR Code').click();
    await fixture.whenStable();
    (Array.from(el.querySelectorAll('.qrp .btn')).find((b) => b.textContent?.includes('SVG')) as HTMLButtonElement).click();
    expect(criar).toHaveBeenCalledOnce();
    expect((criar.mock.calls[0] as unknown as [Blob])[0].type).toBe('image/svg+xml');
    expect(clique).toHaveBeenCalled();
  });

  it('avisa quando o endereço é longo demais para o QR Code', async () => {
    history.replaceState(null, '', '/' + 'x'.repeat(200));
    const { el, fixture, abrir, item } = await setup();
    await abrir();
    item('QR Code').click();
    await fixture.whenStable();
    expect(el.querySelector('.qrb .ex')?.textContent).toContain('longo demais');
    expect(el.querySelector('site-branded-qr')).toBeNull();
  });

  it('Esc e clique fora fecham o menu', async () => {
    const { el, fixture, abrir } = await setup();
    await abrir();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(el.querySelector('.shm')).toBeNull();
    await abrir();
    document.body.click();
    await fixture.whenStable();
    expect(el.querySelector('.shm')).toBeNull();
  });
});
