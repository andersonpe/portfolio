import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../services/i18n/i18n.service";
import { EducationService } from "../../services/education/education";

@Component({
  selector: 'apds-page-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApdsTranslatePipe],
  templateUrl: 'education.html',
})
export class EducationPage {
  protected readonly i18n = inject(I18nService);
  protected readonly educationService = inject(EducationService);
  
  readonly education = this.educationService.education;

}