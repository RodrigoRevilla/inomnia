import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../shared/components/navbar.component';
import { FooterComponent } from '../../shared/components/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pattern-overlay">
      <div class="absolute inset-0" style="background: linear-gradient(135deg, #1a0f1e 0%, #2d1830 50%, #1a0f1e 100%)"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
           style="border: 1px solid rgba(201,168,76,0.05)"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full pointer-events-none"
           style="border: 1px solid rgba(201,168,76,0.08)"></div>

      <div class="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p class="text-brand-gold tracking-widest uppercase text-xs mb-6"
           style="letter-spacing:0.5em; animation: fadeIn 0.7s ease forwards;">
          ✦ Oaxaca, México ✦
        </p>
        <h1 class="font-display font-semibold text-white leading-none mb-6"
            style="font-size: clamp(3rem, 10vw, 6rem); animation: fadeUp 0.7s ease forwards;">
          In Omnia<br>
          <span class="text-brand-gold" style="font-style:italic">Paratus</span>
        </h1>
        <div class="gold-line"></div>
        <p class="text-lg font-light leading-relaxed mt-6 mb-10 max-w-2xl mx-auto"
           style="color:rgba(255,255,255,0.6); animation: fadeUp 0.7s 0.2s ease forwards;">
          Despacho &amp; Estudio Jurídico especializado en derecho fiscal y administrativo.
          Preparados para todo, comprometidos con tu tranquilidad legal.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a routerLink="/agendar" class="btn-gold">
            Agendar consulta
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
          <a href="#servicios" class="btn-outline">Conocer servicios</a>
        </div>
      </div>

      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
           style="animation: bounce 2s infinite">
        <span style="color:rgba(255,255,255,0.3);font-size:10px;letter-spacing:0.2em;text-transform:uppercase">Scroll</span>
        <div class="w-px h-10" style="background: linear-gradient(to bottom, rgba(201,168,76,0.4), transparent)"></div>
      </div>
    </section>

    <!-- SERVICIOS -->
    <section id="servicios" class="py-28 px-6" style="background-color:#1a0f1e">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <p class="text-brand-gold uppercase text-xs mb-3" style="letter-spacing:0.4em">Lo que hacemos</p>
          <h2 class="section-title">Tres pilares de <span class="text-brand-gold" style="font-style:italic">excelencia</span></h2>
          <div class="gold-line"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div *ngFor="let s of servicios" class="card-service">
            <div class="text-brand-gold text-4xl mb-6 font-display font-light">{{ s.num }}</div>
            <div class="w-10 mb-6" style="height:1px;background-color:rgba(201,168,76,0.4)"></div>
            <h3 class="font-display text-xl text-white mb-4">{{ s.titulo }}</h3>
            <p class="text-sm leading-relaxed mb-6" style="color:rgba(255,255,255,0.5)">{{ s.desc }}</p>
            <p class="text-xs leading-relaxed italic" style="color:rgba(201,168,76,0.7);border-left:2px solid rgba(201,168,76,0.3);padding-left:16px">
              {{ s.cita }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- NOSOTROS -->
    <section id="nosotros" class="py-28 px-6 relative overflow-hidden" style="background-color:#2d1830">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p class="text-brand-gold uppercase text-xs mb-3" style="letter-spacing:0.4em">Quiénes somos</p>
          <h2 class="section-title mb-6">
            Filosofía de <span class="text-brand-gold" style="font-style:italic">preparación</span> total
          </h2>
          <div class="w-16 mb-8" style="height:2px;background-color:#C9A84C"></div>
          <p class="leading-relaxed mb-6" style="color:rgba(255,255,255,0.6)">
            Nuestra filosofía, basada en la frase latina
            <em style="color:#C9A84C">"In Omnia Paratus"</em> — "Preparados para todo" —,
            refleja nuestro compromiso, disciplina y preparación para enfrentar cualquier
            situación legal, incluso las más difíciles.
          </p>
          <p class="leading-relaxed mb-8" style="color:rgba(255,255,255,0.6)">
            Ofrecemos soluciones en materia fiscal y administrativa, enfocadas en las
            necesidades específicas de nuestros clientes en México, con sede en Oaxaca.
          </p>
          <a routerLink="/agendar" class="btn-gold">Primera consulta</a>
        </div>
        <div class="space-y-6">
          <div class="p-8" style="background:rgba(255,255,255,0.03);border:1px solid rgba(201,168,76,0.2)">
            <p class="text-brand-gold text-xs tracking-widest uppercase mb-3 font-bold">Misión</p>
            <p class="text-sm leading-relaxed" style="color:rgba(255,255,255,0.65)">
              Proporcionar servicios especializados basados en normas y estándares de calidad
              nacionales e internacionales, garantizando excelencia a través de auditorías
              internas, capacitaciones continuas y uso de tecnología avanzada.
            </p>
          </div>
          <div class="p-8" style="background:rgba(255,255,255,0.03);border:1px solid rgba(201,168,76,0.2)">
            <p class="text-brand-gold text-xs tracking-widest uppercase mb-3 font-bold">Visión</p>
            <p class="text-sm leading-relaxed" style="color:rgba(255,255,255,0.65)">
              Ser un equipo de abogados expertos, líderes e innovadores en México, expandiendo
              operaciones a nivel nacional y adoptando tecnología avanzada que consolide
              relaciones de confianza a largo plazo.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- VALORES -->
    <section class="py-28 px-6" style="background-color:#1a0f1e">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <p class="text-brand-gold uppercase text-xs mb-3" style="letter-spacing:0.4em">Nuestros principios</p>
          <h2 class="section-title">Valores que <span class="text-brand-gold" style="font-style:italic">nos definen</span></h2>
          <div class="gold-line"></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div *ngFor="let v of valores"
               class="text-center p-8 transition-all duration-300"
               style="border:1px solid rgba(255,255,255,0.05)">
            <div class="text-brand-gold text-3xl mb-4">{{ v.icono }}</div>
            <h3 class="font-display text-lg text-white mb-3">{{ v.titulo }}</h3>
            <p class="text-sm leading-relaxed" style="color:rgba(255,255,255,0.45)">{{ v.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="equipo" class="py-28 px-6" style="background-color:#2d1830">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <p class="text-brand-gold uppercase text-xs mb-3" style="letter-spacing:0.4em">Las personas detrás</p>
          <h2 class="section-title">Nuestro <span class="text-brand-gold" style="font-style:italic">equipo</span></h2>
          <div class="gold-line"></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div *ngFor="let a of equipo" class="text-center">
            <div class="w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6"
                 style="background-color:#4A2A4D;border:2px solid rgba(201,168,76,0.3)">
              <span class="font-display text-3xl text-brand-gold">{{ a.iniciales }}</span>
            </div>
            <h3 class="font-display text-xl text-white mb-1">{{ a.nombre }}</h3>
            <p class="text-brand-gold text-xs tracking-widest uppercase mb-3">{{ a.cargo }}</p>
            <p class="text-sm leading-relaxed max-w-xs mx-auto" style="color:rgba(255,255,255,0.45)">
              {{ a.especialidad }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-28 px-6 relative overflow-hidden pattern-overlay" style="background-color:#2d1830">
      <div class="relative z-10 max-w-3xl mx-auto text-center">
        <p class="text-brand-gold uppercase text-xs mb-4" style="letter-spacing:0.4em">Da el primer paso</p>
        <h2 class="section-title mb-6">
          Tu solución legal<br>comienza <span class="text-brand-gold" style="font-style:italic">aquí</span>
        </h2>
        <div class="gold-line"></div>
        <p class="mt-6 mb-10 leading-relaxed" style="color:rgba(255,255,255,0.6)">
          Agenda una consulta y uno de nuestros especialistas analizará tu situación
          sin compromiso. Oaxaca y toda la República Mexicana.
        </p>
        <a routerLink="/agendar" class="btn-gold text-sm py-4 px-12">
          Agendar mi consulta
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
        </a>
      </div>
    </section>

    <!-- CONTACTO -->
    <section id="contacto" class="py-28 px-6" style="background-color:#1a0f1e">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <p class="text-brand-gold uppercase text-xs mb-3" style="letter-spacing:0.4em">Encuéntranos</p>
          <h2 class="section-title mb-6">Contacto</h2>
          <div class="w-16 mb-8" style="height:2px;background-color:#C9A84C"></div>
          <ul class="space-y-6">
  <li class="flex items-start gap-4">
    <span class="text-white text-lg mt-0.5" style="opacity:0.5">✦</span>
    <div>
      <p class="text-xs tracking-widest uppercase mb-1" style="color:rgba(255,255,255,0.3)">Ubicación</p>
      <p style="color:rgba(255,255,255,0.7)">Dalias 300, Reforma, 68050 Oaxaca de Juárez, Oax.</p>
    </div>
  </li>
  <li class="flex items-start gap-4">
    <span class="text-white text-lg mt-0.5" style="opacity:0.5">✦</span>
    <div>
      <p class="text-xs tracking-widest uppercase mb-1" style="color:rgba(255,255,255,0.3)">Correo</p>
      <a href="mailto:despacho.paratus@gmail.com"
         class="transition-colors hover:text-white"
         style="color:rgba(255,255,255,0.7)">despacho.paratus&#64;gmail.com</a>
    </div>
  </li>
  <li class="flex items-start gap-4">
    <span class="text-white text-lg mt-0.5" style="opacity:0.5">✦</span>
    <div>
      <p class="text-xs tracking-widest uppercase mb-1" style="color:rgba(255,255,255,0.3)">Teléfonos</p>
      <p style="color:rgba(255,255,255,0.7)">+52 81 3867 4346</p>
      <p style="color:rgba(255,255,255,0.7)">951 112 77 49</p>
    </div>
  </li>
  <li class="flex items-start gap-4">
    <span class="text-white text-lg mt-0.5" style="opacity:0.5">✦</span>
    <div>
      <p class="text-xs tracking-widest uppercase mb-1" style="color:rgba(255,255,255,0.3)">Instagram</p>
      <a href="https://instagram.com/inomniaparatusdespacho"
         target="_blank"
         class="transition-colors hover:text-white"
         style="color:rgba(255,255,255,0.7)">&#64;inomniaparatusdespacho</a>
    </div>
  </li>
  <li class="flex items-start gap-4">
    <span class="text-white text-lg mt-0.5" style="opacity:0.5">✦</span>
    <div>
      <p class="text-xs tracking-widest uppercase mb-1" style="color:rgba(255,255,255,0.3)">Horario</p>
      <p style="color:rgba(255,255,255,0.7)">Lun – Vie: 9:00 – 18:00</p>
    </div>
  </li>
</ul>
        </div>
        <div class="flex flex-col justify-center">
          <p class="text-sm leading-relaxed mb-6" style="color:rgba(255,255,255,0.4)">
            ¿Tienes dudas antes de agendar? Escríbenos directamente y te
            responderemos a la brevedad.
          </p>
          <a routerLink="/agendar" class="btn-gold justify-center">
            Agendar cita en línea
          </a>
        </div>
      </div>
    </section>

    <app-footer />
  `,
})
export class HomeComponent implements AfterViewInit {

  servicios = [
    {
      num: '01', titulo: 'Prevención',
      desc: 'Diseñamos estrategias legales preventivas apoyándonos en análisis de datos avanzados y herramientas tecnológicas. Minimizamos riesgos fiscales y administrativos de manera proactiva.',
      cita: 'Al igual que la medicina moderna, el derecho debe ser cada vez más preventivo.',
    },
    {
      num: '02', titulo: 'Conflicto & Litigio',
      desc: 'Representamos a nuestros clientes con enfoque estratégico y ético en procedimientos fiscales y administrativos. Experiencia comprobada ante autoridades locales y nacionales.',
      cita: 'La procuración de justicia exige un desempeño objetivo, regido por el principio de legalidad.',
    },
    {
      num: '03', titulo: 'Planificación',
      desc: 'Servicios personalizados de planeación fiscal y administrativa, integrando soluciones versátiles que optimicen recursos y garanticen el cumplimiento normativo.',
      cita: 'Nuestro propósito es asegurar el éxito empresarial de nuestros clientes.',
    },
  ];

  valores = [
    { icono: '⚖', titulo: 'Pasión y empatía', desc: 'Compromiso genuino para entender y resolver las necesidades únicas de cada cliente.' },
    { icono: '◈', titulo: 'Innovación tecnológica', desc: 'Herramientas digitales y análisis avanzados para garantizar soluciones legales modernas.' },
    { icono: '◆', titulo: 'Confianza y profesionalismo', desc: 'Relaciones sólidas basadas en transparencia, ética y cumplimiento.' },
    { icono: '⊕', titulo: 'Enfoque local', desc: 'Conocemos las particularidades legales de Oaxaca y la federación.' },
  ];
  equipo = [
    {
      iniciales: 'AG',
      nombre: 'L.D. Alexis Gonzáles Martínez',
      cargo: 'Socio Fundador',
      especialidad: 'Derecho fiscal y planeación tributaria estratégica.',
    },
    {
      iniciales: 'EL',
      nombre: 'L.D. Emanuel Lascarez Gutiérrez',
      cargo: 'Socio Fundador',
      especialidad: 'Conflictos fiscales y representación ante autoridades.',
    },
  ];

  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.opacity = '1';
          (e.target as HTMLElement).style.transform = 'translateY(0)';
          observer.unobserve(e.target);
        }
      }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach(el => {
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateY(24px)';
      (el as HTMLElement).style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      observer.observe(el);
    });
  }
}