import { Routes } from '@angular/router';
import { BlogPage } from '../pages/blog/home/blog';
import { Docs } from '../pages/docs';
import { ApdsPortfolioHomePage } from '../pages/home/home';
import { BlogPostPage } from '../pages/blog/post/post';
import { ApdsPortfolioEducationPage } from '../pages/education/education';
import { ApdsPortfolioJobPage } from '../pages/job/job';
import { ApdsPorfolioCoursesPage } from '../pages/courses/courses';
import { ApdsPortfolioLanguagePage } from '../pages/language/language';
import { ApdsPortfolioProjectPage } from '../pages/project/project';
import { ApdsPortfolioSkillPage } from '../pages/skills/skills';
import { ApdsPortfolioContactPage } from '../pages/contact/contact';

export const routes: Routes = [
  { path: '', component: ApdsPortfolioHomePage, data: { routeKey: 'home' } },
  // Rota em PT e EN apontando para o mesmo componente
  { path: 'educacao', component: ApdsPortfolioEducationPage, data: { routeKey: 'education' } },
  { path: 'education', component: ApdsPortfolioEducationPage, data: { routeKey: 'education' } },
  { path: 'experiencias', component: ApdsPortfolioJobPage, data: { routeKey: 'experience' } },
  { path: 'experiences', component: ApdsPortfolioJobPage, data: { routeKey: 'experience' } },
  { path: 'cursos-e-certificados', component: ApdsPorfolioCoursesPage, data: { routeKey: 'courses' } },
  { path: 'courses-and-certificates', component: ApdsPorfolioCoursesPage, data: { routeKey: 'courses' } },
  { path: 'idiomas', component: ApdsPortfolioLanguagePage, data: { routeKey: 'languages' } },
  { path: 'languages', component: ApdsPortfolioLanguagePage, data: { routeKey: 'languages' } },
  { path: 'projetos', component: ApdsPortfolioProjectPage, data: { routeKey: 'projects' } },
  { path: 'projects', component: ApdsPortfolioProjectPage, data: { routeKey: 'projects' } },
  { path: 'blog', component: BlogPage, data: { routeKey: 'blog' } },
  { path: 'blog', component: BlogPage, data: { routeKey: 'blog' } },
  { path: 'blog/:slug', component: BlogPostPage, data: { routeKey: 'blogPost' } },
  { path: 'competencias', component: ApdsPortfolioSkillPage, data: { routeKey: 'skills' } },
  { path: 'skills', component: ApdsPortfolioSkillPage, data: { routeKey: 'skills' } },
  { path: 'contato', component: ApdsPortfolioContactPage, data: { routeKey: 'contact' } },
  { path: 'contact', component: ApdsPortfolioContactPage, data: { routeKey: 'contact' } },
  { path: '**', redirectTo: '' },
];