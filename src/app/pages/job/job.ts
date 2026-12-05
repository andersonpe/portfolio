import { ChangeDetectionStrategy, Component, inject, Pipe, PipeTransform } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../services/i18n/i18n.service";
import { JobService } from "../../services/job/job.service";
import { PluckJoinPipe } from "../../pipes/PluckJoin.pipe";
import { DateRangePipe } from "../../pipes/DateRange.pipe";
import { DateDurationPipe } from "../../pipes/DateDuration.pipe";
import { RoleProgressionPipe } from "../../pipes/RoleProgression.pipe";
import { MergeDescriptionsPipe } from "../../pipes/MergeDescriptions.pipe";

@Component({
  selector: 'apds-page-job',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ 
    ApdsTranslatePipe,
    PluckJoinPipe,
    DateRangePipe,
    DateDurationPipe,
    RoleProgressionPipe,
    MergeDescriptionsPipe
  ],
  templateUrl: 'job.html',
  styleUrl: 'job.scss'
})
export class ApdsPortfolioJobPage {
  protected readonly i18n = inject(I18nService);
  protected readonly jobService = inject(JobService);
  
  readonly job = this.jobService.jobs;
}
