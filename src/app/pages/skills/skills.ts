import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../services/i18n/i18n.service";
import { ApdsFilterChips } from "../../ui/filter-chips";
import { SkillService } from "../../services/skills/skills.service";
import { SkillCategoryItem } from "../../types/SkillCategoryItem";
// import { SKILLS } from "../../data/cv.data";

@Component({
    selector: 'apds-page-skills',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ApdsTranslatePipe,
        ApdsFilterChips,
    ],
    templateUrl: 'skills.html',
    styleUrl: 'skills.scss'
})
export class SkillsPage {
  protected readonly i18n = inject(I18nService);
  private readonly skillService = inject(SkillService)

  skillSelected = signal('todos');
  readonly skills = this.skillService.skills;
  readonly skillOptions = this.skillService.skillsOptions;
  
  protected readonly filteredSkills = computed(() => {
    return this.skills().filter((s) => this.skillSelected() === 'todos' || s.category === this.skillSelected());
  });




    /*protected readonly skillCat = signal('todos');
    protected readonly skillOptions = computed(() => [
      { value: 'todos', label: this.i18n.t('Todos') }, { value: 'backend', label: this.i18n.t('Back-end') },
      { value: 'frontend', label: this.i18n.t('Front-end') }, { value: 'mobile', label: 'Mobile' },
      { value: 'dados', label: this.i18n.t('Bancos de dados') }, { value: 'relatorios', label: this.i18n.t('Relatórios') },
      { value: 'cloud', label: 'Cloud' }, { value: 'qualidade', label: this.i18n.t('Qualidade') },
    ]);
    protected readonly visibleSkills = computed(() => SKILLS.filter((g) => this.skillCat() === 'todos' || g.cat === this.skillCat()));*/
}