import { Routes } from '@angular/router';

export const cyberiaRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./cyberia.component'),
  },
  {
    path: 'laintest',
    title: 'Lain Test',
    loadComponent: () => import('../laintest/laintest.component').then(c => c.LaintestComponent),
  }
];
