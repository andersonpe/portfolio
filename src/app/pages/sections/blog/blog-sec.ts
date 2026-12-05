import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { ApdsFilterChips } from "../../../ui/filter-chips";
import { PostLayout } from "../../blog/post-layout/post-layout";
import { POSTS } from '../../../data/posts.data';

@Component({
    selector: 'apds-blog-sec',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ApdsTranslatePipe,
        ApdsFilterChips,
        PostLayout
    ],
    templateUrl: 'blog-sec.html',
})
export class BlogSec {
  protected readonly i18n = inject(I18nService);

  protected readonly homePosts = POSTS.slice(0, 4);
}