import { Component, HostListener, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  styles: [`
    .nav-scrolled {
      background-color: #1a0f1e;
      border-bottom: 1px solid rgba(201,168,76,0.12);
      box-shadow: 0 4px 24px rgba(0,0,0,0.4);
    }
    .mobile-menu {
      background-color: #1a0f1e;
      border-top: 1px solid rgba(201,168,76,0.1);
    }
  `],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
         [class.nav-scrolled]="scrolled()">

      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <a routerLink="/" class="flex flex-col leading-none cursor-pointer">
          <span class="font-display text-xl font-semibold text-brand-gold tracking-wider">
            In Omnia Paratus
          </span>
          <span style="color:rgba(255,255,255,0.45);font-size:10px;letter-spacing:0.25em;text-transform:uppercase;">
            Despacho &amp; Estudio Jurídico
          </span>
        </a>

        <div class="hidden md:flex items-center gap-8">
          <a (click)="scrollTo('servicios')" class="nav-link cursor-pointer">Servicios</a>
          <a (click)="scrollTo('nosotros')"  class="nav-link cursor-pointer">Nosotros</a>
          <a (click)="scrollTo('equipo')"    class="nav-link cursor-pointer">Equipo</a>
          <a (click)="scrollTo('contacto')"  class="nav-link cursor-pointer">Contacto</a>
          <a routerLink="/agendar" class="btn-gold text-xs py-2 px-5">
            Agendar Cita
          </a>
        </div>

        <button class="md:hidden transition-colors"
                style="color:rgba(255,255,255,0.7)"
                (click)="menuOpen.set(!menuOpen())"
                aria-label="Menú">
          <svg *ngIf="!menuOpen()" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg *ngIf="menuOpen()" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <div *ngIf="menuOpen()" class="mobile-menu md:hidden px-6 py-4 flex flex-col gap-4">
        <a (click)="scrollTo('servicios'); menuOpen.set(false)" class="nav-link cursor-pointer">Servicios</a>
        <a (click)="scrollTo('nosotros');  menuOpen.set(false)" class="nav-link cursor-pointer">Nosotros</a>
        <a (click)="scrollTo('equipo');    menuOpen.set(false)" class="nav-link cursor-pointer">Equipo</a>
        <a (click)="scrollTo('contacto');  menuOpen.set(false)" class="nav-link cursor-pointer">Contacto</a>
        <a routerLink="/agendar" class="btn-gold text-xs py-2 px-5 text-center"
           (click)="menuOpen.set(false)">Agendar Cita</a>
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  scrolled = signal(false);
  menuOpen = signal(false);
  private router = inject(Router);

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 40); }

  scrollTo(id: string) {
    if (this.router.url !== '/') {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      });
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}