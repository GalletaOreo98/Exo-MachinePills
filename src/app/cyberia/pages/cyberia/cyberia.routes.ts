import { Routes } from '@angular/router';

export const cyberiaRoutes: Routes = [
  {
    path: '',
    title: 'Cyberia',
    loadComponent: () => import('./cyberia.component'),
  },
  {
    path: 'laintest',
    title: 'Lain Test',
    loadComponent: () => import('../laintest/laintest.component').then(c => c.LaintestComponent),
  }
];
