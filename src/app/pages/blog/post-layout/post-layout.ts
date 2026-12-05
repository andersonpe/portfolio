import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApdsTranslatePipe, I18nService } from '../../../services/i18n/i18n.service';
import { Post } from '../../../data/posts.data';
import { LocalizedRouterService } from '../../../services/localized-routes/localized-routes.service';

/** Layout "destaque + lista" do blog. Estilos: styles.css (.bl, .cv, .mt, .mini). */
@Component({
  selector: 'apds-page-post-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ApdsTranslatePipe],
  template: `
    @if (first(); as f) {
      <div class="bl">
        <div>
          <div class="cv" aria-hidden="true">{{ f.cover }}</div>
          <p class="mt">{{ plain() ? '' : ('Em destaque' | apdsT) + ' · ' }}{{ i18n.pick(f.tag) }}</p>
          <h3><a [routerLink]="navRouter.commands('blogPost', i18n.lang(), { slug: i18n.pick(f.slug) })">{{ i18n.pick(f.title) }}</a></h3>
          <p class="ex">{{ i18n.pick(f.excerpt) }}</p>
          <a class="lk" [routerLink]="['/blog', f.slug]">{{ 'Ler artigo →' | apdsT }}</a>
        </div>
        <div>
          @for (p of rest(); track p.slug) {
            <div class="mini">
              <p class="mt">{{ i18n.pick(p.tag) }}</p>
              <h4><a [routerLink]="['/blog', p.slug]">{{ i18n.pick(p.title) }}</a></h4>
              <p class="dt">{{ i18n.date(p.date) }} · {{ p.minutes }} min</p>
            </div>
          }
          @if (allLink()) {
            <p style="margin: 18px 0 0"><a class="lk" routerLink="/blog">{{ 'Ver todos os posts →' | apdsT }}</a></p>
          }
        </div>
      </div>
    }
  `,
})
export class PostLayout {
  protected readonly i18n = inject(I18nService);
  private readonly navRouter = inject(LocalizedRouterService);
  readonly posts = input.required<Post[]>();
  readonly allLink = input(false);
  /** true = sem o rótulo "Em destaque" (ex.: resultados de busca) */
  readonly plain = input(false);
  protected readonly first = computed(() => this.posts()[0]);
  protected readonly rest = computed(() => this.posts().slice(1));
}
