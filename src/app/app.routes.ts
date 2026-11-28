import { Routes } from '@angular/router';
import { Blog } from './pages/blog/blog';
import { Docs } from './pages/docs';
import { Home } from './pages/home/home';
import { Post } from './pages/post';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'blog', component: Blog },
  { path: 'blog/:slug', component: Post },
  { path: 'documentos', component: Docs },
  { path: 'documentos/:cat', component: Docs },
  { path: '**', redirectTo: '' },
];
