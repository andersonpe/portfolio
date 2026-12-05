import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, model } from '@angular/core';

export interface ApdsChipOption { value: string; label: string; }

/** Uso: <apds-filter-chips [options]="opts" [(value)]="selecionado" label="Categoria" /> */
@Component({
  selector: 'apds-filter-chips',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="ads-chips" role="group" [attr.aria-label]="label() || null">
      @for (o of options(); track o.value) {
        <button type="button" class="ads-chip" [attr.aria-pressed]="value() === o.value" (click)="value.set(o.value)">
          {{ o.label }}
        </button>
      }
    </div>
  `,
  styles: `
    .ads-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .ads-chip { min-height: 44px; padding: 0 22px; border: 1px solid var(--ads-rule); background: transparent; color: var(--ads-fg); font: inherit; font-size: 14px; cursor: pointer; border-radius: 0; }
    .ads-chip:hover { border-color: var(--ads-fg); }
    .ads-chip[aria-pressed='true'] { background: var(--ads-btn); color: var(--ads-on-btn); border-color: var(--ads-btn); }
  `,
})
export class ApdsFilterChips {
  readonly options = input.required<ApdsChipOption[]>();
  readonly value = model<string>('todos');
  readonly label = input<string>('');
}
