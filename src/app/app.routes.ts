import { ActivatedRouteSnapshot, Routes, UrlSegment } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { findLayer } from './layers/layers';

const loadErrorPage = () => import('./error-page/error-page.component');

export const routes: Routes = [
  { path: '', title: 'Exo-Machine Pills', component: HomeComponent },

  // Las 7 capas. Si el nombre no existe la ruta no coincide y se muestra el 404
  {
    path: 'layers/:slug',
    canMatch: [(_: unknown, segments: UrlSegment[]) => !!findLayer(segments[1].path)],
    title: (route: ActivatedRouteSnapshot) => findLayer(route.params['slug'])!.name,
    loadComponent: () => import('./layers/layer-page.component').then(c => c.LayerPageComponent)
  },

  // Cyberia
  { path: 'cyberia', loadChildren: () => import('./cyberia/pages/cyberia/cyberia.routes').then(m => m.cyberiaRoutes) },

  // Error
  { path: 'error', title: 'Error 404', loadComponent: loadErrorPage },
  { path: '**', title: 'Error 404', loadComponent: loadErrorPage },
];
