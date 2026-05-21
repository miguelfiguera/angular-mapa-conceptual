import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/concept-map-page/concept-map-page.component').then(
        (m) => m.ConceptMapPageComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];
