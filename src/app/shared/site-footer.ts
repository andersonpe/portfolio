import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdsTranslatePipe } from '../services/i18n/i18n.service';
import { Flags } from './flags';

@Component({
  selector: 'site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AdsTranslatePipe, Flags],
  template: `
    <footer>
      <div class="wrap">
        <div class="fcard">
          <div class="fcols">
            <div>
              <h4>{{ 'Perfil' | adsT }}</h4>
              <a routerLink="/" fragment="sobre">{{ 'Sobre' | adsT }}</a>
              <a routerLink="/" fragment="experiencia">{{ 'Experiência' | adsT }}</a>
              <a routerLink="/" fragment="formacao">{{ 'Formação' | adsT }}</a>
              <a routerLink="/" fragment="idiomas">{{ 'Idiomas' | adsT }}</a>
            </div>
            <div>
              <h4>{{ 'Portfólio' | adsT }}</h4>
              <a routerLink="/" fragment="projetos">{{ 'Projetos' | adsT }}</a>
              <a routerLink="/blog">Blog</a>
              <a routerLink="/" fragment="competencias">{{ 'Competências' | adsT }}</a>
              <a routerLink="/" fragment="cursos">{{ 'Cursos e certificados' | adsT }}</a>
            </div>
            <div>
              <h4>{{ 'Contato' | adsT }}</h4>
              <a routerLink="/" fragment="contato">{{ 'Enviar mensagem' | adsT }}</a>
              <a href="mailto:andersonpe@outlook.com">{{ 'E-mail' | adsT }}</a>
            </div>
            <div>
              <h4>{{ 'Redes' | adsT }}</h4>
              <a href="https://linkedin.com/in/andersonpdasilva" target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href="https://apds.me" target="_blank" rel="noopener">apds.me <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div class="fbot">
            <div class="fl">
              <span class="mk" aria-label="Anderson da Silva">a<em>.</em></span>
              <a class="top" href="#" (click)="top($event)"><span aria-hidden="true">↑</span><span>{{ 'Ir ao topo' | adsT }}</span></a>
            </div>
            <p>{{ '© 2026 Anderson Pereira da Silva. Todos os direitos reservados.' | adsT }}</p>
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
