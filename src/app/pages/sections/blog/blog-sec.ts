import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { EducationService } from "../../../services/education/education";
import { AdsFilterChips } from "../../../ui/filter-chips";
import { PostLayout } from "../../../shared/post-layout";
import { POSTS } from '../../../data/posts.data';

@Component({
    selector: 'apds-blog-sec',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ApdsTranslatePipe,
        AdsFilterChips,
        PostLayout
    ],
    templateUrl: 'blog-sec.html',
})
export class BlogSec {
  protected readonly i18n = inject(I18nService);

  protected readonly homePosts = POSTS.slice(0, 4);
}