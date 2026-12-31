import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'startdesk',
    loadComponent: () => import('./startdesk/startdesk.component').then((m) => m.StartdeskComponent),
  },
  {
    path: 'startdesk/privacy',
    loadComponent: () =>
      import('./startdesk/privacy/sd-privacy.component').then((m) => m.SdPrivacyComponent),
  },
  {
    path: 'startdesk/terms',
    loadComponent: () =>
      import('./startdesk/terms/sd-terms.component').then((m) => m.SdTermsComponent),
  },
  {
    path: 'startdesk/removed',
    loadComponent: () =>
      import('./startdesk/removed/sd-removed.component').then((m) => m.SdRemovedComponent),
  },
  { path: '**', redirectTo: '' },
];
