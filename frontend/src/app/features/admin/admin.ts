import { Component, inject, signal, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CitasService, Cita, EstadoCita } from '../../core/services/citas.service';
import { AuthService } from '../../core/services/auth.service';
import { NavbarComponent } from '../../shared/components/navbar.component';
import { FooterComponent } from '../../shared/components/footer.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, FooterComponent, DatePipe],
  styles: [`
    .filtro-activo   { border-color:#C9A84C; color:#C9A84C; background:rgba(201,168,76,0.08); }
    .filtro-inactivo { border-color:rgba(255,255,255,0.1); color:rgba(255,255,255,0.4); }
    .badge-pendiente  { background:rgba(201,168,76,0.1); color:#C9A84C; border:1px solid rgba(201,168,76,0.2); padding:2px 10px; font-size:11px; }
    .badge-confirmada { background:rgba(34,197,94,0.1); color:#4ade80; border:1px solid rgba(34,197,94,0.2); padding:2px 10px; font-size:11px; }
    .badge-cancelada  { background:rgba(239,68,68,0.08); color:rgba(248,113,113,0.7); border:1px solid rgba(239,68,68,0.15); padding:2px 10px; font-size:11px; }
    .btn-confirm { border:1px solid rgba(34,197,94,0.4); color:#4ade80; font-size:11px; padding:2px 10px; transition:background 0.2s; }
    .btn-confirm:hover { background:rgba(34,197,94,0.1); }
    .btn-cancel  { border:1px solid rgba(239,68,68,0.3); color:rgba(248,113,113,0.7); font-size:11px; padding:2px 10px; transition:background 0.2s; }
    .btn-cancel:hover  { background:rgba(239,68,68,0.1); }
    .btn-msg { border:1px solid rgba(255,255,255,0.1); color:rgba(255,255,255,0.4); font-size:11px; padding:2px 10px; transition:all 0.2s; }
    .btn-msg:hover { border-color:rgba(255,255,255,0.2); color:white; }
    .btn-logout { border:1px solid rgba(239,68,68,0.3); color:rgba(248,113,113,0.7); font-size:11px; padding:6px 16px; transition:background 0.2s; }
    .btn-logout:hover { background:rgba(239,68,68,0.1); }
    .row-hover:hover { background:rgba(255,255,255,0.02); }
  `],
  template: `
    <app-navbar />

    <main class="min-h-screen pt-28 pb-20 px-6" style="background-color:#1a0f1e">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <p class="text-brand-gold uppercase text-xs mb-2" style="letter-spacing:0.3em">Panel de gestión</p>
            <h1 class="font-display text-4xl text-white">Citas agendadas</h1>
          </div>
          <div class="flex gap-3 flex-wrap">
            <button (click)="cargar()" class="btn-outline text-xs py-2 px-5">Actualizar</button>
            <a routerLink="/agendar" class="btn-gold text-xs py-2 px-5">+ Nueva cita</a>
            <button (click)="cerrarSesion()" class="btn-logout">Cerrar sesión</button>
          </div>
        </div>

        <div class="flex gap-2 mb-8 flex-wrap">
          <button *ngFor="let f of filtros"
                  (click)="filtroActivo.set(f.valor)"
                  class="px-4 py-1 text-xs tracking-widest uppercase border transition-all duration-200"
                  [class.filtro-activo]="filtroActivo() === f.valor"
                  [class.filtro-inactivo]="filtroActivo() !== f.valor">
            {{ f.label }} ({{ contarPorEstado(f.valor) }})
          </button>
        </div>

        <div *ngIf="cargando()" class="text-center py-24" style="color:rgba(255,255,255,0.3)">
          Cargando citas...
        </div>

        <div *ngIf="!cargando() && citasFiltradas().length > 0" class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr style="border-bottom:1px solid rgba(255,255,255,0.08)">
                <th class="text-left py-3 pr-6 text-xs tracking-widest uppercase"
                    style="color:rgba(255,255,255,0.3)">Cliente</th>
                <th class="text-left py-3 pr-6 text-xs tracking-widest uppercase"
                    style="color:rgba(255,255,255,0.3)">Servicio</th>
                <th class="text-left py-3 pr-6 text-xs tracking-widest uppercase"
                    style="color:rgba(255,255,255,0.3)">Fecha</th>
                <th class="text-left py-3 pr-6 text-xs tracking-widest uppercase"
                    style="color:rgba(255,255,255,0.3)">Estado</th>
                <th class="text-left py-3 text-xs tracking-widest uppercase"
                    style="color:rgba(255,255,255,0.3)">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let cita of citasFiltradas()"
                  class="row-hover" style="border-bottom:1px solid rgba(255,255,255,0.04)">
                <td class="py-4 pr-6">
                  <p class="text-white font-medium">{{ cita.Nombre }}</p>
                  <p class="text-xs" style="color:rgba(255,255,255,0.4)">{{ cita.Email }}</p>
                  <p *ngIf="cita.Telefono" class="text-xs" style="color:rgba(255,255,255,0.4)">
                    {{ cita.Telefono }}
                  </p>
                </td>
                <td class="py-4 pr-6 text-xs" style="color:rgba(201,168,76,0.8)">
                  {{ servicioLabel(cita.Servicio) }}
                </td>
                <td class="py-4 pr-6 text-xs" style="color:rgba(255,255,255,0.6)">
                  {{ cita.FechaHora | date:'dd/MM/yyyy HH:mm' }}
                </td>
                <td class="py-4 pr-6">
                  <span [class.badge-pendiente]="cita.Estado === 'pendiente'"
                        [class.badge-confirmada]="cita.Estado === 'confirmada'"
                        [class.badge-cancelada]="cita.Estado === 'cancelada'">
                    {{ cita.Estado }}
                  </span>
                </td>
                <td class="py-4">
                  <div class="flex gap-2 flex-wrap">
                    <button *ngIf="cita.Estado === 'pendiente'"
                            (click)="cambiarEstado(cita.ID, 'confirmada')"
                            class="btn-confirm">Confirmar</button>
                    <button *ngIf="cita.Estado === 'pendiente' || cita.Estado === 'confirmada'"
                            (click)="cambiarEstado(cita.ID, 'cancelada')"
                            class="btn-cancel">Cancelar</button>
                    <button *ngIf="cita.Mensaje"
                            (click)="verMensaje(cita)"
                            class="btn-msg">Mensaje</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div *ngIf="!cargando() && citasFiltradas().length === 0"
             class="text-center py-24 border border-dashed"
             style="border-color:rgba(255,255,255,0.08)">
          <p class="text-brand-gold text-3xl mb-4">◈</p>
          <p class="text-sm" style="color:rgba(255,255,255,0.3)">No hay citas con ese estado</p>
        </div>

      </div>
    </main>

    <div *ngIf="mensajeModal()"
         class="fixed inset-0 z-50 flex items-center justify-center p-6"
         style="background:rgba(0,0,0,0.6)"
         (click)="mensajeModal.set(null)">
      <div class="p-8 max-w-lg w-full"
           style="background:#2d1830;border:1px solid rgba(201,168,76,0.2)"
           (click)="$event.stopPropagation()">
        <p class="text-brand-gold text-xs tracking-widest uppercase mb-3">Mensaje del cliente</p>
        <p class="text-sm leading-relaxed mb-6" style="color:rgba(255,255,255,0.7)">
          {{ mensajeModal() }}
        </p>
        <button (click)="mensajeModal.set(null)" class="btn-outline text-xs py-2 px-5">Cerrar</button>
      </div>
    </div>

    <app-footer />
  `,
})
export class AdminComponent implements OnInit {
  private citasSvc = inject(CitasService);
  private authSvc = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  citas = signal<Cita[]>([]);
  cargando = signal(true);
  filtroActivo = signal<string>('todas');
  mensajeModal = signal<string | null>(null);

  filtros = [
    { valor: 'todas', label: 'Todas' },
    { valor: 'pendiente', label: 'Pendientes' },
    { valor: 'confirmada', label: 'Confirmadas' },
    { valor: 'cancelada', label: 'Canceladas' },
  ];

  ngOnInit() { this.cargar(); }

  cerrarSesion() { this.authSvc.logout(); }

  cargar() {
    this.cargando.set(true);
    this.citasSvc.listar().subscribe({
      next: lista => { this.citas.set(lista); this.cargando.set(false); },
      error: () => this.cargando.set(false),
    });
  }

  citasFiltradas(): Cita[] {
    const f = this.filtroActivo();
    return f === 'todas' ? this.citas() : this.citas().filter(c => c.Estado === f);
  }

  contarPorEstado(estado: string): number {
    return estado === 'todas'
      ? this.citas().length
      : this.citas().filter(c => c.Estado === estado).length;
  }

  cambiarEstado(id: string, estado: EstadoCita) {
    this.citasSvc.cambiarEstado(id, estado).subscribe({
      next: () => {
        this.citas.update(lista =>
          lista.map(c => c.ID === id ? { ...c, Estado: estado } : c)
        );
        this.cdr.detectChanges();
      },
    });
  }

  servicioLabel(s: string): string {
    const map: Record<string, string> = {
      defensa_fiscal: 'Defensa & Estrategia Fiscal',
      delitos_fiscales: 'Delitos en Materia Fiscal',
      estructuracion: 'Estructuración & Reestructura Corporativa',
      seguridad_social: 'Seguridad Social, Patronal & Compliance Laboral',
      litigio_administrativo: 'Litigio Administrativo & Amparo',
      blindaje_patrimonial: 'Protección & Blindaje Patrimonial',
      litigio_civil: 'Litigio Civil, Mercantil & Derecho Inmobiliario Fiscal',
      familia_patrimonio: 'Familia & Patrimonio de Alto Perfil',
    };
    return map[s] ?? s;
  }

  verMensaje(cita: Cita) { this.mensajeModal.set(cita.Mensaje); }
}