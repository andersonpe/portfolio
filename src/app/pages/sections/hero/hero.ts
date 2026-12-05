import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { ApdsTypewriter } from "../../../ui/typewriter.directive";
import { StatsService } from "../../../services/stats/stats.service";

export interface RolePeriod {
  startDate: string;
  endDate?: string | null;
}

export interface CompanyExperience {
  company: string;
  roles: RolePeriod[];
}

@Component({
  selector: 'apds-section-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ApdsTypewriter,
    ApdsTranslatePipe],
  templateUrl: 'hero.html',
})
export class ApdsSectionHero {
  protected readonly i18n = inject(I18nService);
  protected readonly statsService = inject(StatsService);
  
  readonly stats = this.statsService.stats;

  protected print(): void { 
    window.print(); 
  }

}