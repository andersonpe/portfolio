import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LocalizedRouterService } from "../../services/localized-routes/localized-routes.service";
import { I18nService } from "../../services/i18n/i18n.service";

@Component({
  selector: 'apds-language-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [

  ],
  templateUrl: 'language-switcher.html'
})
export class ApdsLanguageSwitcher {
    private readonly navRouter = inject(LocalizedRouterService);
    protected readonly i18n = inject(I18nService);

    switchLanguage(): void {
        this.i18n.toggle();
        this.navRouter.syncCurrentRouteToLang(this.i18n.lang());
    }
}
