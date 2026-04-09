import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { AgendarComponent } from './features/citas/agendar';
import { AdminComponent } from './features/admin/admin';

export const routes: Routes = [
  { path: '',        component: HomeComponent },
  { path: 'agendar', component: AgendarComponent },
  { path: 'admin',   component: AdminComponent },
  { path: '**',      redirectTo: '' },
];