import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApdsTranslatePipe } from '../services/i18n/i18n.service';
import { Flags } from './flags';

@Component({
  selector: 'site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ApdsTranslatePipe, Flags],
  template: `
    <footer>
      <div class="wrap">
        <div class="fcard">
          <div class="fcols">
            <div>
              <h4>{{ 'Perfil' | apdsT }}</h4>
              <a routerLink="/" fragment="sobre">{{ 'Sobre' | apdsT }}</a>
              <a routerLink="/" fragment="experiencia">{{ 'Experiência' | apdsT }}</a>
              <a routerLink="/" fragment="formacao">{{ 'Formação' | apdsT }}</a>
              <a routerLink="/" fragment="idiomas">{{ 'Idiomas' | apdsT }}</a>
            </div>
            <div>
              <h4>{{ 'Portfólio' | apdsT }}</h4>
              <a routerLink="/" fragment="projetos">{{ 'Projetos' | apdsT }}</a>
              <a routerLink="/blog">Blog</a>
              <a routerLink="/" fragment="competencias">{{ 'Competências' | apdsT }}</a>
              <a routerLink="/" fragment="cursos">{{ 'Cursos e certificados' | apdsT }}</a>
            </div>
            <div>
              <h4>{{ 'Contato' | apdsT }}</h4>
              <a routerLink="/" fragment="contato">{{ 'Enviar mensagem' | apdsT }}</a>
              <a href="mailto:andersonpe@outlook.com">{{ 'E-mail' | apdsT }}</a>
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
export class SiteFooter {
  protected top(e: Event): void {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
