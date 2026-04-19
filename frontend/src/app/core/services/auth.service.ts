import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';

interface LoginResponse {
  ok: boolean;
  data: { token: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http   = inject(HttpClient);
  private router = inject(Router);

  private readonly TOKEN_KEY = 'inomnia_token';

  login(usuario: string, password: string): Observable<void> {
    return this.http
      .post<LoginResponse>('/api/auth/login', { usuario, password })
      .pipe(
        tap(r => sessionStorage.setItem(this.TOKEN_KEY, r.data.token)),
        map(() => void 0)
      );
  }

  cambiarPassword(usuario: string, passActual: string, passNueva: string): Observable<void> {
    return this.http
      .post<{ ok: boolean }>('/api/auth/cambiar-password', { usuario, passActual, passNueva })
      .pipe(map(() => void 0));
  }

  logout() {
    sessionStorage.removeItem(this.TOKEN_KEY);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}