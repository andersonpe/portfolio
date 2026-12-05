import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ApdsFilterChips } from './filter-chips';

@Component({
  imports: [ApdsFilterChips],
  template: `<ads-filter-chips [options]="opts" [(value)]="selected" label="Tipo" />`,
})
class Host {
  readonly opts = [
    { value: 'todos', label: 'Todos' },
    { value: 'pdf', label: 'PDF' },
    { value: 'img', label: 'Imagens' },
  ];
  readonly selected = signal('todos');
}

describe('AdsFilterChips', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const chips = () => Array.from(fixture.nativeElement.querySelectorAll('button.ads-chip')) as HTMLButtonElement[];
    return { fixture, chips };
  }

  it('cria um botão por opção, na ordem recebida', async () => {
    const { chips } = await setup();
    expect(chips().map((b) => b.textContent?.trim())).toEqual(['Todos', 'PDF', 'Imagens']);
  });

  it('marca como pressionada apenas a opção selecionada', async () => {
    const { chips } = await setup();
    expect(chips().map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false']);
  });

  it('clicar atualiza o valor do componente pai (binding bidirecional)', async () => {
    const { fixture, chips } = await setup();
    chips()[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.selected()).toBe('img');
    expect(chips().map((b) => b.getAttribute('aria-pressed'))).toEqual(['false', 'false', 'true']);
  });

  it('expõe o rótulo do grupo para leitores de tela', async () => {
    const { fixture } = await setup();
    expect(fixture.nativeElement.querySelector('[role="group"]').getAttribute('aria-label')).toBe('Tipo');
  });
});
