import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CitasService } from '../../core/services/citas.service';
import { NavbarComponent } from '../../shared/components/navbar.component';
import { FooterComponent } from '../../shared/components/footer.component';

type FormState = 'idle' | 'loading' | 'success' | 'error';

@Component({
  selector: 'app-agendar',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />

    <main class="min-h-screen pt-28 pb-20" style="background-color:#1a0f1e">

      <div class="text-center px-6 mb-16">
        <p class="text-brand-gold uppercase text-xs mb-3" style="letter-spacing:0.4em">✦ Primer paso ✦</p>
        <h1 class="font-display font-semibold text-white mb-4" style="font-size:clamp(2.5rem,6vw,4rem)">
          Agenda tu <span class="text-brand-gold" style="font-style:italic">consulta</span>
        </h1>
        <div class="gold-line"></div>
        <p class="mt-4 max-w-xl mx-auto text-sm leading-relaxed" style="color:rgba(255,255,255,0.5)">
          Completa el formulario y uno de nuestros especialistas se pondrá en contacto
          contigo para confirmar la cita.
        </p>
      </div>

      <!-- SUCCESS -->
      <div *ngIf="estado() === 'success'"
           class="max-w-lg mx-auto px-6 text-center">
        <div class="p-12" style="background:rgba(74,42,77,0.3);border:1px solid rgba(201,168,76,0.3)">
          <div class="text-brand-gold text-5xl mb-6">✦</div>
          <h2 class="font-display text-3xl text-white mb-3">¡Solicitud enviada!</h2>
          <p class="text-sm leading-relaxed mb-6" style="color:rgba(255,255,255,0.6)">
            Hemos recibido tu solicitud. Nuestro equipo la revisará y recibirás
            una confirmación a la brevedad.
          </p>
          <p class="text-brand-gold text-xs tracking-widest uppercase mb-8">
            ID: {{ citaId() }}
          </p>
          <div class="flex gap-4 justify-center">
            <button (click)="resetForm()" class="btn-outline text-xs py-2 px-6">Nueva cita</button>
            <a routerLink="/" class="btn-gold text-xs py-2 px-6">Inicio</a>
          </div>
        </div>
      </div>

      <!-- FORMULARIO -->
      <div *ngIf="estado() !== 'success'" class="max-w-2xl mx-auto px-6">
        <form [formGroup]="form" (ngSubmit)="enviar()"
              class="p-8 md:p-12 space-y-6"
              style="background:rgba(74,42,77,0.1);border:1px solid rgba(201,168,76,0.15)">

          <!-- Nombre -->
          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Nombre completo *</label>
            <input formControlName="nombre" type="text"
                   class="input-field" placeholder="Lic. Juan García">
            <p *ngIf="touched('nombre') && form.get('nombre')?.invalid"
               class="text-xs mt-1" style="color:rgba(239,68,68,0.7)">Campo requerido</p>
          </div>

          <!-- Email + Teléfono -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label class="block text-xs tracking-widest uppercase mb-2"
                     style="color:rgba(255,255,255,0.4)">Correo electrónico *</label>
              <input formControlName="email" type="email"
                     class="input-field" placeholder="correo@ejemplo.com">
              <p *ngIf="touched('email') && form.get('email')?.invalid"
                 class="text-xs mt-1" style="color:rgba(239,68,68,0.7)">Correo inválido</p>
            </div>
            <div>
              <label class="block text-xs tracking-widest uppercase mb-2"
                     style="color:rgba(255,255,255,0.4)">Teléfono</label>
              <input formControlName="telefono" type="tel"
                     class="input-field" placeholder="951 123 4567">
            </div>
          </div>

          <!-- Servicio -->
          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Servicio de interés *</label>
<select formControlName="servicio" class="input-field cursor-pointer">
  <option value="" disabled>Selecciona un servicio</option>
  <option value="defensa_fiscal">Defensa &amp; Estrategia Fiscal</option>
  <option value="delitos_fiscales">Delitos en Materia Fiscal</option>
  <option value="estructuracion">Estructuración &amp; Reestructura Corporativa</option>
  <option value="seguridad_social">Seguridad Social, Patronal &amp; Compliance Laboral</option>
  <option value="litigio_administrativo">Litigio Administrativo &amp; Amparo</option>
  <option value="blindaje_patrimonial">Protección &amp; Blindaje Patrimonial</option>
  <option value="litigio_civil">Litigio Civil, Mercantil &amp; Derecho Inmobiliario Fiscal</option>
  <option value="familia_patrimonio">Familia &amp; Patrimonio de Alto Perfil</option>
</select>
            <p *ngIf="touched('servicio') && form.get('servicio')?.invalid"
               class="text-xs mt-1" style="color:rgba(239,68,68,0.7)">Selecciona un servicio</p>
          </div>

          <!-- Fecha -->
          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Fecha y hora preferida *</label>
            <input formControlName="fecha" type="datetime-local"
                   class="input-field" [min]="minFecha">
            <p *ngIf="touched('fecha') && form.get('fecha')?.invalid"
               class="text-xs mt-1" style="color:rgba(239,68,68,0.7)">Selecciona una fecha válida</p>
          </div>

          <!-- Mensaje -->
          <div>
            <label class="block text-xs tracking-widest uppercase mb-2"
                   style="color:rgba(255,255,255,0.4)">Describe brevemente tu situación</label>
            <textarea formControlName="mensaje" class="input-field resize-none" rows="4"
                      placeholder="Cuéntanos sobre tu caso o las dudas que tienes...">
            </textarea>
          </div>

          <!-- Error global -->
          <div *ngIf="estado() === 'error'"
               class="p-4 text-sm" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:rgba(252,165,165,1)">
            {{ errorMsg() }}
          </div>

          <!-- Submit -->
          <button type="submit"
                  class="btn-gold w-full justify-center py-4"
                  [disabled]="estado() === 'loading'"
                  style="opacity: estado() === 'loading' ? 0.5 : 1">
            <svg *ngIf="estado() === 'loading'"
                 class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle style="opacity:0.25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
              <path style="opacity:0.75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            <span *ngIf="estado() !== 'loading'">Solicitar cita</span>
            <span *ngIf="estado() === 'loading'">Enviando...</span>
          </button>

          <p class="text-xs text-center" style="color:rgba(255,255,255,0.25)">
            Al enviar aceptas que nos comuniquemos contigo para confirmar la cita.
          </p>

        </form>
      </div>

    </main>

    <app-footer />
  `,
})
export class AgendarComponent {
  private fb = inject(FormBuilder);
  private citasSvc = inject(CitasService);

  estado = signal<FormState>('idle');
  citaId = signal('');
  errorMsg = signal('');

  minFecha = new Date(Date.now() + 3600_000).toISOString().slice(0, 16);

  form = this.fb.group({
    nombre: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telefono: [''],
    servicio: ['', Validators.required],
    fecha: ['', Validators.required],
    mensaje: [''],
  });

  touched(field: string): boolean {
    return !!this.form.get(field)?.touched;
  }

  enviar() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.estado.set('loading');
    const v = this.form.value;

    this.citasSvc.agendar({
      nombre: v.nombre!,
      email: v.email!,
      telefono: v.telefono ?? '',
      servicio: v.servicio as any,
      mensaje: v.mensaje ?? '',
      fecha: v.fecha!,
    }).subscribe({
      next: res => { this.citaId.set(res.ID); this.estado.set('success'); },
      error: err => {
        this.errorMsg.set(err?.error?.error ?? 'Error al enviar. Intenta de nuevo.');
        this.estado.set('error');
      },
    });
  }

  resetForm() {
    this.form.reset();
    this.estado.set('idle');
    this.citaId.set('');
  }
}