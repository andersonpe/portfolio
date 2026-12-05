import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, input, OnInit, viewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApdsTranslatePipe, I18nService } from '../../../services/i18n/i18n.service';
import { DOCS, DocItem } from '../../../data/docs.data';
import { POSTS } from '../../../data/posts.data';
import { DocCard } from '../../../shared/doc-card';
import { ShareMenu } from '../../../shared/share-menu';
import { AdsCarousel } from '../../../ui/carousel';
import { AdsDoc, AdsDocViewer } from '../../../ui/doc-viewer';
import { LocalizedRouterService } from '../../../services/localized-routes/localized-routes.service';

// Texto provisório do corpo dos posts: troque pelo conteúdo real de cada post.
const BODY = [
  '[Escreva aqui a introdução: o contexto e o problema que o artigo resolve.]',
  '[Desenvolva o conteúdo principal, com exemplos de código ou imagens quando fizer sentido.]',
  '[Feche com as conclusões e os próximos passos.]',
];

@Component({
  selector: 'app-page-blog-post',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ApdsTranslatePipe, AdsCarousel, AdsDocViewer, DocCard, ShareMenu],
  template: `
    <main class="wrap bv">
      @if (post(); as p) {
        <a class="lk" routerLink="/blog">{{ '← Voltar ao blog' | apdsT }}</a>
        <p class="mt" style="margin-top: 32px">{{ i18n.pick(p.tag) }} · {{ i18n.date(p.date) }} · {{ p.minutes }} min {{ 'de leitura' | apdsT }}</p>
        <h1>{{ i18n.pick(p.title) }}</h1>
        <p class="lead">{{ i18n.pick(p.excerpt) }}</p>
        <site-share-menu [title]="i18n.pick(p.title)" />
        <div class="cv pcv" aria-hidden="true">{{ p.cover }}</div>
        <div class="pb">
          @for (t of body; track t) { <p>{{ t | apdsT }}</p> }
          <p class="dt">{{ 'Texto de exemplo: substitua pelo conteúdo do artigo.' | apdsT }}</p>
        </div>

        @if (docs().length) {
          <div class="postdocs">
            <ads-carousel [heading]="'Documentos deste post' | apdsT" [prevLabel]="'Anterior' | apdsT" [nextLabel]="'Próximo' | apdsT">
              @for (d of docs(); track d.id; let i = $index) {
                <site-doc-card [doc]="d" (opened)="viewer().open(i)" />
              }
            </ads-carousel>
            <p style="margin: 14px 0 0"><a class="lk" routerLink="/documentos">{{ 'Ver todos os documentos →' | apdsT }}</a></p>
          </div>
          <ads-doc-viewer [items]="viewerItems()" [labels]="i18n.viewerLabels()" />
        }
        <p style="margin-top: 48px"><a class="lk" routerLink="/blog">{{ '← Voltar ao blog' | apdsT }}</a></p>
      } @else {
        <h1>404</h1>
        <p style="margin-top: 24px"><a class="lk" routerLink="/blog">{{ '← Voltar ao blog' | apdsT }}</a></p>
      }
    </main>
  `,
})
export class BlogPostPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly navRouter = inject(LocalizedRouterService);
  private readonly destroyRef = inject(DestroyRef);

  private searchPost(currentSlug: string) {
    return POSTS.find(
      (item) => item.slug.pt === currentSlug || item.slug.en === currentSlug
    );
  }

  ngOnInit(): void {
    this.navRouter.registerParamTranslator('blogPost', (params, targetLang) => {
      const currentSlug = params['slug'];
      if (!currentSlug) return params;

      const found = this.searchPost(currentSlug);

      if (!found) return params;

      return { ...params, slug: found.slug[targetLang] };
    });

    this.destroyRef.onDestroy(() => {
      this.navRouter.unregisterParamTranslator('blogPost');
    });
  }

  protected readonly i18n = inject(I18nService);
  /** parâmetro :slug da rota (withComponentInputBinding) */
  readonly slug = input<string>();
  protected readonly body = BODY;
  protected readonly post = computed(() => this.searchPost(this.slug() as string));
  protected readonly docs = computed(() => (this.post()?.docs ?? []).map((id) => DOCS.find((d) => d.id === id)).filter((d): d is DocItem => !!d));
  protected readonly viewerItems = computed<AdsDoc[]>(() =>
    this.docs().map((d) => ({ title: this.i18n.pick(d.title), url: d.file, type: d.type, meta: d.date })));
  protected readonly viewer = viewChild.required(AdsDocViewer);

  constructor() {
    const title = inject(Title);
    effect(() => {
      const p = this.post();
      title.setTitle(p ? `${this.i18n.pick(p.title)} — Anderson da Silva` : '404');
    });
  }
}
