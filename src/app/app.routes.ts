import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./features/home/home/home').then(m => m.Home),
    title: 'Home - Angular Template',
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login),
    title: 'Login - Angular Template',
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/register/register').then(m => m.Register),
    title: 'Registro - Angular Template',
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard/dashboard').then(m => m.Dashboard),
    title: 'Dashboard - Angular Template',
  },
  {
    path: 'pokemon',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/pokemon/pokemon-list/pokemon-list').then(m => m.PokemonList),
        title: 'Pokédex - Lista de Pokémon',
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./features/pokemon/pokemon-details/pokemon-details').then(m => m.PokemonDetails),
        title: 'Pokédex - Detalhes do Pokémon',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '/login',
  },
];
