import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { AdsTranslatePipe, I18nService } from '../../services/i18n/i18n.service';
import { COURSES, SKILLS } from '../../data/cv.data';
import { ContactForm } from '../../shared/contact-form';
import { PostLayout } from '../../shared/post-layout';
import { RegionMap } from '../../shared/region-map';
import { AdsFilterChips } from '../../ui/filter-chips';
import { AdsTypewriter } from '../../ui/typewriter.directive';
import { Education } from '../sections/education/education';
import { Hero } from '../sections/hero/hero';
import { Job } from '../sections/job/job';
import { Project } from '../sections/project/project';
import { BlogSec } from '../sections/blog/blog-sec';
import { Skills } from '../sections/skills/skills';
import { Languages } from '../sections/languages/languages';
import { Courses } from '../sections/courses/courses';
import { Contact } from '../sections/contact/contact';

@Component({
  selector: 'apds-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Hero,
    Job,
    Project,
    BlogSec,
    Skills,
    Languages,
    Courses,
    Education, 
    Contact,
    RouterLink, AdsTranslatePipe, AdsFilterChips, PostLayout, ContactForm, RegionMap],
  templateUrl: 'home.html',
})
export class Home {
  protected readonly i18n = inject(I18nService);

  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(this.i18n.t('Anderson Pereira da Silva — Desenvolvedor Full Stack')));
  }





  




  
}
