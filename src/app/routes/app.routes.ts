import { Routes } from '@angular/router';
import { BlogPage } from '../pages/blog/home/blog';
import { Docs } from '../pages/docs';
import { Home } from '../pages/home/home';
import { BlogPostPage } from '../pages/blog/post/post';
import { EducationPage } from '../pages/education/education';
import { JobPage } from '../pages/job/job';
import { CoursesPage } from '../pages/courses/courses';
import { LanguagesPage } from '../pages/languages/languages';
import { ProjectPage } from '../pages/project/project';
import { SkillsPage } from '../pages/skills/skills';
import { ApdsPortfolioContactPage } from '../pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home, data: { routeKey: 'home' } },
  // Rota em PT e EN apontando para o mesmo componente
  { path: 'educacao', component: EducationPage, data: { routeKey: 'education' } },
  { path: 'education', component: EducationPage, data: { routeKey: 'education' } },
  { path: 'experiencias', component: JobPage, data: { routeKey: 'experience' } },
  { path: 'experiences', component: JobPage, data: { routeKey: 'experience' } },
  { path: 'cursos-e-certificados', component: CoursesPage, data: { routeKey: 'courses' } },
  { path: 'courses-and-certificates', component: CoursesPage, data: { routeKey: 'courses' } },
  { path: 'idiomas', component: LanguagesPage, data: { routeKey: 'languages' } },
  { path: 'languages', component: LanguagesPage, data: { routeKey: 'languages' } },
  { path: 'projetos', component: ProjectPage, data: { routeKey: 'projects' } },
  { path: 'projects', component: ProjectPage, data: { routeKey: 'projects' } },
  { path: 'blog', component: BlogPage, data: { routeKey: 'blog' } },
  { path: 'blog', component: BlogPage, data: { routeKey: 'blog' } },
  { path: 'blog/:slug', component: BlogPostPage, data: { routeKey: 'blogPost' } },
  { path: 'competencias', component: SkillsPage, data: { routeKey: 'skills' } },
  { path: 'skills', component: SkillsPage, data: { routeKey: 'skills' } },
  { path: 'contato', component: ApdsPortfolioContactPage, data: { routeKey: 'contact' } },
  { path: 'contact', component: ApdsPortfolioContactPage, data: { routeKey: 'contact' } },
  { path: '**', redirectTo: '' },
];