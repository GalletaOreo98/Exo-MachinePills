import { Component, DestroyRef, NgZone, inject, signal } from '@angular/core';

/** Cuanto hay que haber bajado para que tenga sentido ofrecer volver arriba */
const MIN_DEPTH = 700;
/** Cuanto hay que subir seguido para que aparezca */
const UP_DISTANCE = 250;

/**
Boton flotante para volver al inicio de la pagina.
Aparece cuando, estando lejos del inicio, se sube bastante con el scroll; se oculta al volver a bajar
**/
@Component({
  selector: 'app-back-to-top',
  template: `
    <button type="button" class="btn main" [class.shown]="shown()" aria-label="Volver arriba" (click)="goTop()">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 2h2v2h2v2h2v2h2v2h-5v4H6v-4H1V8h2V6h2V4h2z" /></svg>
    </button>
  `,
  styles: `
    button {
      position: fixed; right: 18px; bottom: 18px; z-index: 20;
      width: 52px; min-height: 52px; padding: 0;
      box-shadow: 0 4px 0 #0008;
      opacity: 0; visibility: hidden; transform: translateY(16px);
      transition: opacity .2s, transform .2s, visibility .2s;
    }
    button.shown { opacity: 1; visibility: visible; transform: none; }
    svg { width: 24px; height: 24px; fill: currentColor; shape-rendering: crispEdges; }
    @media (max-width: 760px) { button { right: 12px; bottom: 12px; } }
  `
})
export class BackToTopComponent {
  shown = signal(false);

  private lastY = 0;
  private upDistance = 0;

  constructor() {
    // El scroll se escucha fuera de Angular: solo el signal provoca cambios en la vista
    const onScroll = () => this.update(scrollY);
    inject(NgZone).runOutsideAngular(() => addEventListener('scroll', onScroll, { passive: true }));
    inject(DestroyRef).onDestroy(() => removeEventListener('scroll', onScroll));
  }

  private update(y: number) {
    const delta = y - this.lastY;
    this.lastY = y;
    // Subiendo se acumula la distancia; al bajar se reinicia
    this.upDistance = delta < 0 ? this.upDistance - delta : 0;

    if (y < MIN_DEPTH / 2 || delta > 8) {
      this.shown.set(false);
    } else if (y > MIN_DEPTH && this.upDistance > UP_DISTANCE) {
      this.shown.set(true);
    }
  }

  goTop() {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    // El boton se va a ocultar: el foco vuelve al inicio del documento
    (document.activeElement as HTMLElement | null)?.blur();
  }
}
