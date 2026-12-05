import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { LocalizedRouterService } from "../../services/localized-routes/localized-routes.service";
import { I18nService, ApdsTranslatePipe } from "../../services/i18n/i18n.service";
import { MenuService } from "../../services/menu/menu.service";

@Component({
  selector: 'apds-menu-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ApdsTranslatePipe
],
  templateUrl: 'menu-button.html'
})
export class ApdsMenuButton {
    private readonly navRouter = inject(LocalizedRouterService);
    protected readonly i18n = inject(I18nService);
    protected menuService = inject(MenuService);

    

    switchLanguage(): void {
        this.i18n.toggle();
        this.navRouter.syncCurrentRouteToLang(this.i18n.lang());
    }
}
