import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center px-6"
         style="background-color:#1e1428">

      <div class="w-full max-w-sm">

        <!-- Logo -->
        <div class="text-center mb-10">
          <p class="font-display text-3xl text-white mb-1">In Omnia Paratus</p>
          <p style="color:rgba(255,255,255,0.35);font-size:10px;letter-spacing:0.3em;text-transform:uppercase">
            Panel de administración
          </p>
        </div>

        <!-- Form login -->
        <form *ngIf="!cambiandoPass()"
              [formGroup]="form" (ngSubmit)="ingresar()"
              class="p-8 space-y-5"
              style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1)">

          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Usuario</label>
            <input formControlName="usuario" type="text"
                   class="input-field" placeholder="admin"
                   autocomplete="username">
          </div>

          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Contraseña</label>
            <div class="relative">
              <input formControlName="password"
                     [type]="verPass() ? 'text' : 'password'"
                     class="input-field pr-10" placeholder="••••••••"
                     autocomplete="current-password">
              <button type="button"
                      (click)="verPass.set(!verPass())"
                      class="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity"
                      style="color:rgba(255,255,255,0.4)">
                <!-- Ojo abierto -->
                <svg *ngIf="!verPass()" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <!-- Ojo cerrado -->
                <svg *ngIf="verPass()" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Error -->
          <div *ngIf="error()"
               class="p-3 text-xs text-center"
               style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:rgba(252,165,165,1)">
            {{ error() }}
          </div>

          <button type="submit" class="btn-gold w-full justify-center py-3"
                  [disabled]="cargando()">
            <svg *ngIf="cargando()" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle style="opacity:0.25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
              <path style="opacity:0.75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            <span *ngIf="!cargando()">Ingresar</span>
            <span *ngIf="cargando()">Verificando...</span>
          </button>

          <div class="text-center pt-2">
            <button type="button"
                    (click)="cambiandoPass.set(true)"
                    class="text-xs transition-colors"
                    style="color:rgba(255,255,255,0.3)">
              Cambiar contraseña
            </button>
          </div>

        </form>

        <!-- Form cambiar contraseña -->
        <form *ngIf="cambiandoPass()"
              [formGroup]="formPass" (ngSubmit)="cambiarPass()"
              class="p-8 space-y-5"
              style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1)">

          <div class="text-center mb-2">
            <p class="text-white text-sm font-semibold">Cambiar contraseña</p>
            <p class="text-xs mt-1" style="color:rgba(255,255,255,0.35)">
              Ingresa tu usuario y contraseña actual para continuar
            </p>
          </div>

          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Usuario</label>
            <input formControlName="usuario" type="text" class="input-field" placeholder="admin">
          </div>

          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Contraseña actual</label>
            <div class="relative">
              <input formControlName="passActual"
                     [type]="verPassActual() ? 'text' : 'password'"
                     class="input-field pr-10" placeholder="••••••••">
              <button type="button" (click)="verPassActual.set(!verPassActual())"
                      class="absolute right-3 top-1/2 -translate-y-1/2"
                      style="color:rgba(255,255,255,0.4)">
                <svg *ngIf="!verPassActual()" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <svg *ngIf="verPassActual()" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Nueva contraseña</label>
            <div class="relative">
              <input formControlName="passNueva"
                     [type]="verPassNueva() ? 'text' : 'password'"
                     class="input-field pr-10" placeholder="••••••••">
              <button type="button" (click)="verPassNueva.set(!verPassNueva())"
                      class="absolute right-3 top-1/2 -translate-y-1/2"
                      style="color:rgba(255,255,255,0.4)">
                <svg *ngIf="!verPassNueva()" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <svg *ngIf="verPassNueva()" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Error / éxito -->
          <div *ngIf="error()" class="p-3 text-xs text-center"
               style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:rgba(252,165,165,1)">
            {{ error() }}
          </div>
          <div *ngIf="exito()" class="p-3 text-xs text-center"
               style="background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);color:#4ade80">
            {{ exito() }}
          </div>

          <button type="submit" class="btn-gold w-full justify-center py-3"
                  [disabled]="cargando()">
            <span *ngIf="!cargando()">Actualizar contraseña</span>
            <span *ngIf="cargando()">Actualizando...</span>
          </button>

          <div class="text-center pt-2">
            <button type="button"
                    (click)="cambiandoPass.set(false); error.set(''); exito.set('')"
                    class="text-xs" style="color:rgba(255,255,255,0.3)">
              ← Volver al login
            </button>
          </div>

        </form>

        <div class="text-center mt-6">
          <a routerLink="/" class="text-xs" style="color:rgba(255,255,255,0.3);letter-spacing:0.1em">
            ← Volver al sitio
          </a>
        </div>

      </div>
    </div>
  `,
})
export class LoginComponent {
  private fb      = inject(FormBuilder);
  private authSvc = inject(AuthService);
  private router  = inject(Router);

  cargando      = signal(false);
  error         = signal('');
  exito         = signal('');
  verPass       = signal(false);
  verPassActual = signal(false);
  verPassNueva  = signal(false);
  cambiandoPass = signal(false);

  form = this.fb.group({
    usuario:  ['', Validators.required],
    password: ['', Validators.required],
  });

  formPass = this.fb.group({
    usuario:   ['', Validators.required],
    passActual:['', Validators.required],
    passNueva: ['', [Validators.required, Validators.minLength(6)]],
  });

  ingresar() {
    if (this.form.invalid) return;
    this.cargando.set(true);
    this.error.set('');

    const { usuario, password } = this.form.value;
    this.authSvc.login(usuario!, password!).subscribe({
      next: () => this.router.navigate(['/admin']),
      error: () => {
        this.error.set('Usuario o contraseña incorrectos');
        this.cargando.set(false);
      },
    });
  }

  cambiarPass() {
    if (this.formPass.invalid) return;
    this.cargando.set(true);
    this.error.set('');
    this.exito.set('');

    const { usuario, passActual, passNueva } = this.formPass.value;
    this.authSvc.cambiarPassword(usuario!, passActual!, passNueva!).subscribe({
      next: () => {
        this.exito.set('Contraseña actualizada correctamente');
        this.cargando.set(false);
        this.formPass.reset();
      },
      error: (err) => {
        this.error.set(err?.error?.error ?? 'Error al cambiar contraseña');
        this.cargando.set(false);
      },
    });
  }
}