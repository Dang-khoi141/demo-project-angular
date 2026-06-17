import { Routes } from '@angular/router';
import { UsersListComponent } from './features/users/users-list/users-list';

export const routes: Routes = [
{
    path: '',
    loadComponent: () =>
      import('./features/home/home')
        .then(m => m.HomeComponent)
  },

  {
    path: 'products',
    loadComponent: () =>
      import('./features/products/products')
        .then(m => m.Products)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login')
        .then(m => m.LoginPageComponent)
  }
];
