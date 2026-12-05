import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApdsTranslatePipe } from '../services/i18n/i18n.service';
import { Flags } from './flags';
import { LocalizedRouterService } from '../services/localized-routes/localized-routes.service';

@Component({
  selector: 'apds-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ApdsTranslatePipe, Flags],
  template: `
    <footer>
      <div class="wrap">
        <div class="fcard">
          <div class="fcols">
            <div>
              <h4>{{ 'Perfil' | apdsT }}</h4>
              <a [routerLink]="navRouter.commands('about')">{{ 'Sobre' | apdsT }}</a>
              <a [routerLink]="navRouter.commands('experience')">{{ 'Experiência' | apdsT }}</a>
              <a [routerLink]="navRouter.commands('education')">{{ 'Formação' | apdsT }}</a>
              <a [routerLink]="navRouter.commands('languages')">{{ 'Idiomas' | apdsT }}</a>
            </div>
            <div>
              <h4>{{ 'Portfólio' | apdsT }}</h4>
              <a [routerLink]="navRouter.commands('projects')">{{ 'Projetos' | apdsT }}</a>
              <a [routerLink]="navRouter.commands('blog')">Blog</a>
              <a [routerLink]="navRouter.commands('skills')">{{ 'Competências' | apdsT }}</a>
              <a [routerLink]="navRouter.commands('courses')">{{ 'Cursos e certificados' | apdsT }}</a>
            </div>
            <div>
              <h4>{{ 'Contato' | apdsT }}</h4>
              <a [routerLink]="navRouter.commands('contact')">{{ 'Enviar mensagem' | apdsT }}</a>
              <!-- <a href="mailto:andersonpe@outlook.com">{{ 'E-mail' | apdsT }}</a> -->
            </div>
            <div>
              <h4>{{ 'Redes' | apdsT }}</h4>
              <a href="https://linkedin.com/in/andersonpdasilva" target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href="https://apds.me" target="_blank" rel="noopener">apds.me <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="fbot">
            <div class="fl">
              <span class="mk" aria-label="Anderson da Silva">a<em>.</em></span>
              <a class="top" href="#" (click)="top($event)"><span aria-hidden="true">↑</span><span>{{ 'Ir ao topo' | apdsT }}</span></a>
            </div>
            <p>{{ '© 2026 Anderson Pereira da Silva. Todos os direitos reservados.' | apdsT }}</p>
          </div>
        </div>
        <site-flags />
      </div>
    </footer>
  `,
})
export class ApdsSiteFooter {
  protected readonly navRouter = inject(LocalizedRouterService);
  
  protected top(e: Event): void {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
