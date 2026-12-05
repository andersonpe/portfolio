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
export class ApdsPortfolioSkillPage {
  protected readonly i18n = inject(I18nService);
  private readonly skillService = inject(SkillService)

  skillSelected = signal('all');
  readonly skills = this.skillService.skills;
  readonly skillOptions = this.skillService.skillsOptions;
  
  protected readonly filteredSkills = computed(() => {
    return this.skills().filter((s) => this.skillSelected() === 'all' || s.category === this.skillSelected());
  });

}