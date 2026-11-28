import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { AdsFilterChips } from "../../../ui/filter-chips";
import { EducationService } from "../../../services/education/education";

@Component({
  selector: 'apds-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AdsTranslatePipe],
  templateUrl: 'education.html',
})
export class Education {
  protected readonly i18n = inject(I18nService);
  protected readonly educationService = inject(EducationService);
  
  readonly education = this.educationService.education;

}