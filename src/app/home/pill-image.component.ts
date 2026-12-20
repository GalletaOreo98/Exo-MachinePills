import { Component, input } from '@angular/core';

/**
La pildora. Al tomarla tiene un efecto glitch: los colores se separan y unas franjas se desplazan a saltos
**/
@Component({
  selector: 'app-pill-image',
  host: { '[class.glitch]': 'glitch()' },
  template: `<img src="/assets/images/pill.webp" alt="" width="110" height="110">`,
  styles: `
    :host { position: relative; flex: none; }
    img { display: block; }

    :host(.glitch) img {
      filter: drop-shadow(-2px 0 var(--pink)) drop-shadow(2px 0 var(--cyan));
      animation: split 2.6s steps(1) infinite;
    }

    /* Cada franja tapa la pildora con el color de la caja y dibuja ese trozo desplazado */
    :host(.glitch)::before, :host(.glitch)::after {
      content: "";
      position: absolute;
      z-index: 1;
      inset: 0 -6px;
      background: var(--box-hover) url("/assets/images/pill.webp") center / 110px no-repeat;
      clip-path: inset(0 0 100%);
      animation: slice-top 2.6s steps(1) infinite;
    }

    :host(.glitch)::after { animation-name: slice-bottom; }

    @keyframes split {
      0%, 24%, 62%, 80%, 100% { transform: none; filter: drop-shadow(-2px 0 var(--pink)) drop-shadow(2px 0 var(--cyan)); }
      4%, 70% { transform: translateX(-3px); filter: drop-shadow(7px 0 var(--pink)) drop-shadow(-6px 0 var(--cyan)); }
      9%, 75% { transform: translateX(3px); filter: drop-shadow(-8px 0 var(--pink)) drop-shadow(5px 0 var(--cyan)); }
      14% { transform: translateY(2px); filter: hue-rotate(160deg) contrast(1.4) drop-shadow(5px 0 var(--pink)); }
      19% { transform: translateX(2px); filter: drop-shadow(-6px 0 var(--cyan)) drop-shadow(6px 0 var(--pink)); }
    }

    @keyframes slice-top {
      0%, 24%, 62%, 80%, 100% { clip-path: inset(0 0 100%); transform: none; }
      4%, 70% { clip-path: inset(22% 0 62%); transform: translateX(-12px); }
      9% { clip-path: inset(36% 0 52%); transform: translateX(12px); }
      14%, 75% { clip-path: inset(14% 0 72%); transform: translateX(11px); }
      19% { clip-path: inset(40% 0 49%); transform: translateX(-10px); }
    }

    @keyframes slice-bottom {
      0%, 24%, 62%, 80%, 100% { clip-path: inset(0 0 100%); transform: none; }
      4% { clip-path: inset(66% 0 20%); transform: translateX(12px); }
      9%, 75% { clip-path: inset(57% 0 28%); transform: translateX(-12px); }
      14% { clip-path: inset(74% 0 13%); transform: translateX(-9px); }
      19%, 70% { clip-path: inset(60% 0 30%); transform: translateX(12px); }
    }
  `
})
export class PillImageComponent {
  glitch = input(false);
}
