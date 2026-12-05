import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ApdsTranslatePipe, I18nService } from '../../../services/i18n/i18n.service';
import { POSTS } from '../../../data/posts.data';
import { PostLayout } from '../post-layout/post-layout';

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

@Component({
  selector: 'app-page-blog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApdsTranslatePipe, PostLayout],
  templateUrl: 'blog.html',
})
export class BlogPage {
  private readonly i18n = inject(I18nService);
  protected readonly q = signal('');
  protected readonly terms = computed(() => norm(this.q()).split(/\s+/).filter(Boolean));
  protected readonly results = computed(() =>
    POSTS.filter((p) => {
      const hay = norm(`${this.i18n.pick(p.title)} ${this.i18n.pick(p.excerpt)} ${this.i18n.pick(p.tag)}`);
      return this.terms().every((t) => hay.includes(t));
    }),
  );
  protected readonly count = computed(() => {
    if (!this.terms().length) return '';
    const n = this.results().length;
    return `${n} ${this.i18n.t(n === 1 ? 'resultado' : 'resultados')}`;
  });

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(this.i18n.t('Blog — Anderson da Silva')));
  }

  protected clear(e: Event): void {
    if (!this.q()) return;
    e.preventDefault();
    this.q.set('');
  }
}
