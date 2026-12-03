import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { ApdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { EducationService } from "../../../services/education/education";
import { AdsFilterChips } from "../../../ui/filter-chips";
import { PostLayout } from "../../../shared/post-layout";
import { POSTS } from '../../../data/posts.data';
import { COURSES, SKILLS } from "../../../data/cv.data";

@Component({
    selector: 'apds-courses',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ApdsTranslatePipe,
        AdsFilterChips,
        PostLayout
    ],
    templateUrl: 'courses.html',
})
export class Courses {
  protected readonly i18n = inject(I18nService);

  protected readonly courseCat = signal('todos');
  protected readonly courseOptions = computed(() => [
    { value: 'todos', label: this.i18n.t('Todos') }, { value: 'dados', label: this.i18n.t('Banco de dados') },
    { value: 'cloud', label: 'Cloud' }, { value: 'testes', label: this.i18n.t('Testes') },
  ]);
  protected readonly visibleCourses = computed(() => COURSES.filter((g) => this.courseCat() === 'todos' || g.cat === this.courseCat()));
}