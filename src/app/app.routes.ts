import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { StartdeskComponent } from './startdesk/startdesk.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'startdesk', component: StartdeskComponent },
  { path: '**', redirectTo: '' },
];
