import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  styles: [`
    .footer-wrap {
      background-color: #2d1830;
      border-top: 1px solid rgba(201,168,76,0.1);
    }
  `],
  template: `
    <footer class="footer-wrap py-16 px-6">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

        <div>
          <p class="font-display text-2xl text-brand-gold mb-1">In Omnia Paratus</p>
          <p style="font-size:10px;letter-spacing:0.3em;text-transform:uppercase;color:rgba(255,255,255,0.35)"
             class="mb-4">Despacho &amp; Estudio Jurídico</p>
          <p class="text-sm leading-relaxed" style="color:rgba(255,255,255,0.45)">
            Preparados para todo, comprometidos con tu tranquilidad legal. Oaxaca, México.
          </p>
        </div>

        <div>
          <p class="text-brand-gold text-xs tracking-widest uppercase mb-4 font-bold">Navegación</p>
          <ul class="space-y-2 text-sm" style="color:rgba(255,255,255,0.45)">
            <li><a href="#servicios" class="hover:text-brand-gold transition-colors">Servicios</a></li>
            <li><a href="#nosotros"  class="hover:text-brand-gold transition-colors">Nosotros</a></li>
            <li><a href="#equipo"    class="hover:text-brand-gold transition-colors">Equipo</a></li>
            <li><a routerLink="/agendar" class="hover:text-brand-gold transition-colors">Agendar Cita</a></li>
          </ul>
        </div>

        <div>
          <p class="text-brand-gold text-xs tracking-widest uppercase mb-4 font-bold">Contacto</p>
          <ul class="space-y-2 text-sm" style="color:rgba(255,255,255,0.45)">
            <li class="flex items-start gap-2">
              <span class="text-brand-gold mt-0.5">✦</span>
              Dalias 300, Reforma, 68050 Oaxaca de Juárez, Oax.
            </li>
            <li class="flex items-center gap-2">
              <span class="text-brand-gold">✦</span>
              <a href="mailto:despacho.paratus@gmail.com"
                 class="hover:text-brand-gold transition-colors">
                despacho.paratus&#64;gmail.com
              </a>
            </li>
            <li class="flex items-center gap-2">
              <span class="text-brand-gold">✦</span> +52 81 3867 4346
            </li>
            <li class="flex items-center gap-2">
              <span class="text-brand-gold">✦</span> 951 112 77 49
            </li>
            <li class="flex items-center gap-2">
              <span class="text-brand-gold">✦</span>
              <a href="https://instagram.com/inomniaparatusdespacho"
                 target="_blank"
                 class="hover:text-brand-gold transition-colors">
                &#64;inomniaparatusdespacho
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div class="max-w-7xl mx-auto mt-12 pt-6 text-center text-xs"
           style="border-top:1px solid rgba(255,255,255,0.05);color:rgba(255,255,255,0.2);letter-spacing:0.1em">
        © {{ year }} In Omnia Paratus · Todos los derechos reservados
      </div>
    </footer>
  `,
})
export class FooterComponent {
  year = new Date().getFullYear();
}