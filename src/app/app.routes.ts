import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./features/auth/register/register').then(m => m.Register) 
  },
  { 
    path: 'products', 
    loadComponent: () => import('./features/products/product-list/product-list').then(m => m.ProductList) 
  },
  { 
    path: 'seller/dashboard', 
    loadComponent: () => import('./features/seller/dashboard/seller-dashboard').then(m => m.SellerDashboard),
    canActivate: [authGuard, roleGuard('SELLER')]
  },
  { 
    path: 'seller/media', 
    loadComponent: () => import('./features/seller/media-manager/media-manager').then(m => m.MediaManager),
    canActivate: [authGuard, roleGuard('SELLER')]
  },
  { path: '**', redirectTo: 'products' }
];