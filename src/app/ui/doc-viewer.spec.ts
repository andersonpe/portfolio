import '../../testing/dialog-polyfill';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { describe, expect, it } from 'vitest';
import { AdsDoc, AdsDocViewer } from './doc-viewer';

@Component({ imports: [AdsDocViewer], template: `<ads-doc-viewer [items]="items" />` })
class Host {
  readonly items: AdsDoc[] = [
    { title: 'Currículo', url: 'docs/cv.pdf', type: 'pdf', meta: '11/2026' },
    { title: 'Resultado EF SET', url: 'docs/ef-set.png', type: 'img' },
    { title: 'Azure AZ-900', url: 'docs/az-900.pdf', type: 'pdf' },
  ];
}

describe('AdsDocViewer', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const viewer = fixture.debugElement.query(By.directive(AdsDocViewer)).componentInstance as AdsDocViewer;
    const el = fixture.nativeElement as HTMLElement;
    const dialog = el.querySelector('dialog') as HTMLDialogElement;
    const title = () => el.querySelector('.ads-viewer__title')?.textContent?.trim();
    const settle = () => fixture.whenStable();
    return { fixture, viewer, el, dialog, title, settle };
  }

  it('abre o diálogo no documento pedido', async () => {
    const { viewer, dialog, title, settle } = await setup();
    viewer.open(0);
    await settle();
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(title()).toBe('Currículo');
  });

  it('mostra PDF em iframe e imagem em img', async () => {
    const { viewer, el, settle } = await setup();
    viewer.open(0);
    await settle();
    expect(el.querySelector('iframe')).not.toBeNull();
    expect(el.querySelector('.ads-viewer__body img')).toBeNull();
    viewer.open(1);
    await settle();
    expect(el.querySelector('iframe')).toBeNull();
    expect(el.querySelector('.ads-viewer__body img')?.getAttribute('src')).toBe('docs/ef-set.png');
  });

  it('avança e volta, dando a volta nas pontas', async () => {
    const { viewer, title, settle } = await setup();
    viewer.open(0);
    viewer.step(1); await settle();
    expect(title()).toBe('Resultado EF SET');
    viewer.step(1); viewer.step(1); await settle();
    expect(title()).toBe('Currículo');
    viewer.step(-1); await settle();
    expect(title()).toBe('Azure AZ-900');
  });

  it('as setas do teclado trocam de documento', async () => {
    const { viewer, dialog, title, settle } = await setup();
    viewer.open(0); await settle();
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await settle();
    expect(title()).toBe('Resultado EF SET');
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await settle();
    expect(title()).toBe('Currículo');
  });

  it('fecha pelo botão X e ao clicar no fundo', async () => {
    const { viewer, el, dialog, settle } = await setup();
    viewer.open(0); await settle();
    (el.querySelector('.ads-viewer__x') as HTMLButtonElement).click();
    expect(dialog.hasAttribute('open')).toBe(false);
    viewer.open(0); await settle();
    dialog.click();   // clique no próprio <dialog> = fundo
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('oferece abrir em nova aba e baixar o arquivo', async () => {
    const { viewer, el, settle } = await setup();
    viewer.open(2); await settle();
    const links = Array.from(el.querySelectorAll('.ads-viewer__act a')) as HTMLAnchorElement[];
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['docs/az-900.pdf', 'docs/az-900.pdf']);
    expect(links[0].target).toBe('_blank');
    expect(links[1].hasAttribute('download')).toBe(true);
  });

  it('avisa quando a imagem não existe', async () => {
    const { viewer, el, settle } = await setup();
    viewer.open(1); await settle();
    el.querySelector('.ads-viewer__body img')!.dispatchEvent(new Event('error'));
    await settle();
    expect(el.querySelector('.ads-viewer__miss')?.textContent).toContain('docs/ef-set.png');
  });

  it('desativa as setas quando há só um documento', async () => {
    const fixture = TestBed.createComponent(AdsDocViewer);
    fixture.componentRef.setInput('items', [{ title: 'Único', url: 'docs/a.pdf', type: 'pdf' }]);
    fixture.detectChanges();
    await fixture.whenStable();
    const buttons = Array.from(fixture.nativeElement.querySelectorAll('.ads-viewer__nav button')) as HTMLButtonElement[];
    expect(buttons.every((b) => b.disabled)).toBe(true);
  });
});
