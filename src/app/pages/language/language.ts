import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../services/i18n/i18n.service";
import { LanguagesService } from "../../services/languages/languages.service";
import { RouterLink } from "@angular/router";

@Component({
    selector: 'apds-page-language',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ApdsTranslatePipe,
        RouterLink
    ],
    templateUrl: 'language.html',
    styleUrl: 'language.scss'
})
export class ApdsPortfolioLanguagePage {
  protected readonly i18n = inject(I18nService);

  protected readonly languagesService = inject(LanguagesService);
    
  readonly languages = this.languagesService.languages;
}