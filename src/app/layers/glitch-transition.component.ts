import { Component, input } from '@angular/core';

/** Duracion de la animacion. La imagen de abajo debe cambiar justo a la mitad */
export const GLITCH_TIME = 900;

/**
Transicion glitch entre dos imagenes, se coloca encima de la imagen que cambia.
Separa los canales rojo y cian de la imagen actual y la invade con franjas de la otra
**/
@Component({
  selector: 'app-glitch-transition',
  host: {
    '[style.--image]': `'url(' + image() + ')'`,
    '[style.--other]': `'url(' + other() + ')'`,
    '[style.--time]': `'${GLITCH_TIME}ms'`
  },
  template: `<i class="cyan"></i><i class="red"></i><i class="slices"></i><i class="slices right"></i>`,
  styles: `
    :host { position: absolute; inset: 4px; overflow: hidden; isolation: isolate; }
    i { position: absolute; inset: 0; background: var(--image) center / 100% 100%; animation: var(--time) steps(1) both; }

    /* Cada capa deja pasar solo sus canales: juntas y alineadas forman la imagen normal */
    .cyan, .red { --side: 1; background-color: #0ff; background-blend-mode: multiply; animation-name: split; }
    .red { --side: -1; background-color: #f00; mix-blend-mode: screen; }
    .slices { background-image: var(--other); animation-name: slices; }
    .right { animation-name: slices-right; }

    @keyframes split {
      0%, 88% { translate: calc(var(--side) * 1%); }
      12%, 74% { translate: calc(var(--side) * -2%); }
      25%, 62% { translate: calc(var(--side) * 3%); }
      38%, 50% { translate: calc(var(--side) * -4%); }
    }

    /* Las franjas crecen hasta la mitad, cuando cambia la imagen, y luego se van */
    @keyframes slices {
      0% { clip-path: polygon(0 22%, 100% 22%, 100% 25%, 0 25%); translate: -4%; }
      12% { clip-path: polygon(0 58%, 100% 58%, 100% 66%, 0 66%); translate: -7%; }
      25% { clip-path: polygon(0 8%, 100% 8%, 100% 17%, 0 17%, 0 70%, 100% 70%, 100% 82%, 0 82%); translate: 5%; }
      38% { clip-path: polygon(0 0, 100% 0, 100% 14%, 0 14%, 0 44%, 100% 44%, 100% 63%, 0 63%); translate: -6%; }
      50% { clip-path: polygon(0 18%, 100% 18%, 100% 34%, 0 34%, 0 76%, 100% 76%, 100% 92%, 0 92%); translate: 7%; }
      62% { clip-path: polygon(0 5%, 100% 5%, 100% 14%, 0 14%, 0 52%, 100% 52%, 100% 62%, 0 62%); translate: -5%; }
      74% { clip-path: polygon(0 37%, 100% 37%, 100% 44%, 0 44%); translate: 6%; }
      88%, 100% { clip-path: polygon(0 81%, 100% 81%, 100% 84%, 0 84%); translate: -3%; }
    }

    @keyframes slices-right {
      0% { clip-path: polygon(0 71%, 100% 71%, 100% 73%, 0 73%); translate: 5%; }
      12% { clip-path: polygon(0 30%, 100% 30%, 100% 37%, 0 37%); translate: 6%; }
      25% { clip-path: polygon(0 41%, 100% 41%, 100% 53%, 0 53%); translate: -8%; }
      38% { clip-path: polygon(0 24%, 100% 24%, 100% 33%, 0 33%, 0 78%, 100% 78%, 100% 95%, 0 95%); translate: 7%; }
      50% { clip-path: polygon(0 3%, 100% 3%, 100% 11%, 0 11%, 0 48%, 100% 48%, 100% 64%, 0 64%); translate: -6%; }
      62% { clip-path: polygon(0 24%, 100% 24%, 100% 35%, 0 35%); translate: 8%; }
      74% { clip-path: polygon(0 68%, 100% 68%, 100% 75%, 0 75%); translate: -5%; }
      88%, 100% { clip-path: polygon(0 15%, 100% 15%, 100% 17%, 0 17%); translate: 4%; }
    }
  `
})
export class GlitchTransitionComponent {
  image = input.required<string>();
  other = input.required<string>();
}
