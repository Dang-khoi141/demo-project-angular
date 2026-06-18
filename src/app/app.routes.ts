import { Routes } from '@angular/router';
import { UsersListComponent } from './features/users/users-list/users-list';

export const routes: Routes = [
{
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/home')
        .then(m => m.HomeComponent)
  },

  {
    path: 'products/:id',
    loadComponent: () =>
      import('./features/products/product-detail/products')
        .then(m => m.ProductDetailComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login')
        .then(m => m.LoginPageComponent)
  },

  {
    path: 'register',
    loadComponent: () => 
      import('./features/register/register')
      .then(m => m.RegisterComponent)
  },

  {
    path: 'verify-otp',
    loadComponent: () => 
      import('./features/verify-otp/verify-otp')
        .then(m => m.VerifyOtpComponent)
  },
];
