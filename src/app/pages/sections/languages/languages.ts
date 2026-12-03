import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { SKILLS } from "../../../data/cv.data";
import { LanguagesService } from "../../../services/languages/languages.service";
import { RouterLink } from "@angular/router";

@Component({
    selector: 'apds-languages',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ApdsTranslatePipe,
        RouterLink
    ],
    templateUrl: 'languages.html',
})
export class Languages {
  protected readonly i18n = inject(I18nService);

  protected readonly languagesService = inject(LanguagesService);
    
  readonly languages = this.languagesService.languages;

    protected readonly skillCat = signal('todos');
    protected readonly skillOptions = computed(() => [
      { value: 'todos', label: this.i18n.t('Todos') }, { value: 'backend', label: this.i18n.t('Back-end') },
      { value: 'frontend', label: this.i18n.t('Front-end') }, { value: 'mobile', label: 'Mobile' },
      { value: 'dados', label: this.i18n.t('Bancos de dados') }, { value: 'relatorios', label: this.i18n.t('Relatórios') },
      { value: 'cloud', label: 'Cloud' }, { value: 'qualidade', label: this.i18n.t('Qualidade') },
    ]);
    protected readonly visibleSkills = computed(() => SKILLS.filter((g) => this.skillCat() === 'todos' || g.cat === this.skillCat()));
}