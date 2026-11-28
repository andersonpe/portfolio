import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { AdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { AdsTypewriter } from "../../../ui/typewriter.directive";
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
  selector: 'apds-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AdsTypewriter,
    AdsTranslatePipe],
  templateUrl: 'hero.html',
})
export class Hero {
  protected readonly i18n = inject(I18nService);
  protected readonly statsService = inject(StatsService);
  
  readonly stats = this.statsService.getData();

  protected print(): void { 
    window.print(); 
  }

}