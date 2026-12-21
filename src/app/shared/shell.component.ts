import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LAYERS, NEWEST_BY_LAYER, VISIBLE_LAYERS, toIsoDate } from '../layers/layers';
import { PillService } from './pill.service';
import { BackToTopComponent } from './back-to-top.component';
import { PlayerComponent } from './player.component';
import { LAST_UPDATE } from './site';

/**
Marco de tres columnas que comparten las paginas.
Lo marcado con shell-header ocupa todo el ancho; el resto va en la columna central
**/
@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, PlayerComponent, BackToTopComponent],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css'
})
export class ShellComponent {
  accent = input('var(--pink)');
  eyes = input(false);

  private pill = inject(PillService);
  layers = computed(() => this.pill.taken() ? LAYERS : VISIBLE_LAYERS);
  newest = NEWEST_BY_LAYER.slice(0, 4);
  lastUpdate = LAST_UPDATE;
  toIsoDate = toIsoDate;
  year = new Date().getFullYear();
}
