import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

const LAYERS = ['Essence', 'Immersion', 'Aurora', 'Wadom', 'Connection', 'Ether'];

/**
Navegacion para volver a Home o pasar al layer anterior/siguiente.
Crypt no aparece como siguiente porque es un layer oculto
**/
@Component({
  selector: 'app-layer-nav',
  imports: [RouterLink],
  template: `
    <nav class="d-flex flex-wrap justify-content-center gap-2 py-4" aria-label="Layers">
      @if (previous(); as layer) {
        <a class="btn btn-outline-light" [routerLink]="'/layers/' + layer.toLowerCase()">← {{ layer }}</a>
      }
      <a class="btn btn-danger" routerLink="/">Home</a>
      @if (next(); as layer) {
        <a class="btn btn-outline-light" [routerLink]="'/layers/' + layer.toLowerCase()">{{ layer }} →</a>
      }
    </nav>
  `
})
export class LayerNavComponent {
  layerName = input.required<string>();

  private index = computed(() => LAYERS.indexOf(this.layerName()));
  previous = computed(() => LAYERS[this.index() - 1]);
  next = computed(() => this.index() < 0 ? undefined : LAYERS[this.index() + 1]);
}
