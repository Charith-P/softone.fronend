import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./Componant/Login/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'tasks',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    loadChildren: () =>
      import('./Router/pages.routes').then(m => m.TASKS_ROUTES)
  }
];