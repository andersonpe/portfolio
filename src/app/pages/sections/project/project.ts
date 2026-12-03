import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { EducationService } from "../../../services/education/education";
import { AdsFilterChips } from "../../../ui/filter-chips";

@Component({
    selector: 'apds-project',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ApdsTranslatePipe,
        AdsFilterChips
    ],
    templateUrl: 'project.html',
})
export class Project {
  protected readonly i18n = inject(I18nService);

    // Projetos (exemplos): troque pelos reais
  private readonly projects = [
    { name: '[NOME DO PROJETO 1]', cats: ['web'] }, { name: '[NOME DO PROJETO 2]', cats: ['mobile'] },
    { name: '[NOME DO PROJETO 3]', cats: ['api', 'dados'] }, { name: '[NOME DO PROJETO 4]', cats: ['web', 'api'] },
  ];
  protected readonly projCat = signal('todos');
  protected readonly projView = signal<'cards' | 'list'>('cards');
  protected readonly projOptions = computed(() => [
    { value: 'todos', label: this.i18n.t('Todos') }, { value: 'web', label: 'Web' }, { value: 'mobile', label: 'Mobile' },
    { value: 'api', label: 'API' }, { value: 'dados', label: this.i18n.t('Dados') },
  ]);
  protected readonly visibleProjects = computed(() => this.projects.filter((p) => this.projCat() === 'todos' || p.cats.includes(this.projCat())));
//   protected readonly educationService = inject(EducationService);
  
//   readonly education = this.educationService.education;

}