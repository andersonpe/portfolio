import { ChangeDetectionStrategy, Component, computed, effect, inject, input, linkedSignal, signal, viewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ApdsTranslatePipe, I18nService } from '../services/i18n/i18n.service';
import { DOCS } from '../data/docs.data';
import { DocCard } from '../shared/doc-card';
import { ApdsFilterChips } from '../ui/filter-chips';
import { AdsDoc, AdsDocViewer } from '../ui/doc-viewer';

const CATS = ['curriculo', 'certificados', 'idiomas'];

@Component({
  selector: 'app-docs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApdsTranslatePipe, ApdsFilterChips, AdsDocViewer, DocCard],
  template: `
    <main class="wrap bv">
      <p class="mt">{{ 'Documentos' | apdsT }}</p>
      <h1>{{ 'Documentos' | apdsT }}</h1>
      <p class="lead">{{ 'Certificados, comprovantes e outros arquivos.' | apdsT }}</p>
      <div class="df">
        <div class="fgr"><span class="flb">{{ 'Tipo' | apdsT }}</span><apds-filter-chips [options]="typeOptions()" [(value)]="type" /></div>
        <div class="fgr"><span class="flb">{{ 'Categoria' | apdsT }}</span><apds-filter-chips [options]="catOptions()" [(value)]="category" /></div>
      </div>
      @if (items().length) {
        <div class="dg">
          @for (d of items(); track d.id; let i = $index) {
            <site-doc-card [doc]="d" (opened)="viewer().open(i)" />
          }
        </div>
      } @else {
        <p class="ex">{{ 'Nenhum documento com esses filtros.' | apdsT }}</p>
      }
      <ads-doc-viewer [items]="viewerItems()" [labels]="i18n.viewerLabels()" />
    </main>
  `,
})
export class Docs {
  protected readonly i18n = inject(I18nService);
  /** parâmetro :cat da rota (ex.: /documentos/certificados) */
  readonly cat = input<string>();
  protected readonly type = signal('todos');
  protected readonly category = linkedSignal(() => (CATS.includes(this.cat() ?? '') ? this.cat()! : 'todos'));
  protected readonly viewer = viewChild.required(AdsDocViewer);

  protected readonly typeOptions = computed(() => [
    { value: 'todos', label: this.i18n.t('Todos') }, { value: 'pdf', label: 'PDF' }, { value: 'img', label: this.i18n.t('Imagens') },
  ]);
  protected readonly catOptions = computed(() => [
    { value: 'todos', label: this.i18n.t('Todos') }, { value: 'curriculo', label: this.i18n.t('Currículo') },
    { value: 'certificados', label: this.i18n.t('Certificados') }, { value: 'idiomas', label: this.i18n.t('Idiomas') },
  ]);
  protected readonly items = computed(() =>
    DOCS.filter((d) => (this.type() === 'todos' || d.type === this.type()) && (this.category() === 'todos' || d.cat === this.category())));
  protected readonly viewerItems = computed<AdsDoc[]>(() =>
    this.items().map((d) => ({ title: this.i18n.pick(d.title), url: d.file, type: d.type, meta: d.date })));

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(this.i18n.t('Documentos — Anderson da Silva')));
  }
}
