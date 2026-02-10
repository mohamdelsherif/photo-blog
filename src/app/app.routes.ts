import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { BlogComponent } from './components/blog/blog.component';
import { BlogDetailsComponent } from './components/blog-details/blog-details.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomeComponent,
    title: 'Home Page'
  },
  {
    path: 'blog',
    component: BlogComponent,
    title: 'Blog Page'
  },
  {
    path: 'blog/:id',
    component: BlogDetailsComponent,
    title: 'Blog Details Page'
  },

];
