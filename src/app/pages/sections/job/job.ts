import { ChangeDetectionStrategy, Component, inject, Pipe, PipeTransform } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { JobService } from "../../../services/job/job.service";
import { PluckJoinPipe } from "../../../pipe/PluckJoin.pipe";
import { DateRangePipe } from "../../../pipe/DateRange.pipe";
import { DateDurationPipe } from "../../../pipe/DateDuration.pipe";
import { RoleProgressionPipe } from "../../../pipe/RoleProgression.pipe";
import { MergeDescriptionsPipe } from "../../../pipe/MergeDescriptions.pipe";

@Component({
  selector: 'apds-job',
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
})
export class Job {
  protected readonly i18n = inject(I18nService);
  protected readonly jobService = inject(JobService);
  
  readonly job = this.jobService.jobs;
}
