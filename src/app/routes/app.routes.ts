import { Routes } from '@angular/router';
import { Blog } from '../pages/blog/blog';
import { Docs } from '../pages/docs';
import { Home } from '../pages/home/home';
import { Post } from '../pages/post';
import { EducationPage } from '../pages/education/education';

/*export const routes: Routes = [
  { path: '', component: Home },
  { path: 'blog', component: Blog },
  { path: 'blog/:slug', component: Post },
  { path: 'documents', component: Docs },
  { path: 'documents/:cat', component: Docs },
  { path: '**', redirectTo: '' },
];*/


export const routes: Routes = [
  { path: '', component: Home, data: { routeKey: 'home' } },

  // Rota em PT e EN apontando para o mesmo componente
  { path: 'educacao', component: EducationPage, data: { routeKey: 'education' } },
  { path: 'education', component: EducationPage, data: { routeKey: 'education' } },

  // { path: 'contato', component: ContactComponent, data: { routeKey: 'contact' } },
  // { path: 'contact', component: ContactComponent, data: { routeKey: 'contact' } },

  { path: '**', redirectTo: '' },
];