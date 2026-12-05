import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ThemeService } from "../../services/theme/theme.service";
import { ApdsTranslatePipe } from "../../services/i18n/i18n.service";

@Component({
  selector: 'apds-theme-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ApdsTranslatePipe, 
  ],
  templateUrl: 'theme-switcher.html'
})
export class ApdsThemeSwitcher {
    protected readonly theme = inject(ThemeService);
}
