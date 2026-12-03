import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { I18nService } from "../../services/i18n/i18n.service";

@Component({
    selector: 'apds-p-education',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
    ],
    templateUrl: 'education.html',
})
export class EducationPage {
  protected readonly i18n = inject(I18nService);

  // protected readonly homePosts = POSTS.slice(0, 4);
}