import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { AgendarComponent } from './features/citas/agendar';
import { AdminComponent } from './features/admin/admin';
import { LoginComponent } from './features/auth/login';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '',       component: HomeComponent },
  { path: 'agendar', component: AgendarComponent },
  { path: 'login',   component: LoginComponent },
  { path: 'admin',   component: AdminComponent, canActivate: [authGuard] },
  { path: '**',      redirectTo: '' },
];