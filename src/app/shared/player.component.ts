import { Component, inject } from '@angular/core';
import { PlayerService } from './player.service';

@Component({
  selector: 'app-player',
  host: { class: 'box', role: 'region', 'aria-label': 'Reproductor de música' },
  template: `
    <h2>Now playing</h2>
    <div class="box-body">
      <div class="screen">
        <p class="pixel status" role="status">{{ player.playing() ? 'Reproduciendo' : 'Detenido' }}</p>
        <p class="track">Cyberia lyr{{ player.track() }}</p>
        <p>Sewerslvt</p>
        <div class="bars" [class.on]="player.playing()" aria-hidden="true">
          @for (bar of bars; track $index) {
            <i [style.height.%]="bar" [style.animation-delay.s]="-($index * 0.37 % 1.1)"></i>
          }
        </div>
      </div>
      <div class="controls">
        <button type="button" class="btn" aria-label="Anterior" (click)="player.previous()">
          <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3h3v12H3zM15 3v12L6 9z" /></svg>
        </button>
        @if (player.playing()) {
          <button type="button" class="btn main" aria-label="Detener" (click)="player.pause()">
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3h12v12H3z" /></svg>
          </button>
        } @else {
          <button type="button" class="btn main" aria-label="Reproducir" (click)="player.play()">
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2l12 7-12 7z" /></svg>
          </button>
        }
        <button type="button" class="btn" aria-label="Siguiente" (click)="player.next()">
          <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M12 3h3v12h-3zM3 3l9 6-9 6z" /></svg>
        </button>
      </div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .screen { padding: 14px; border-radius: 8px; background: var(--bg); }
    .status { color: var(--cyan); }
    .track { margin-top: 6px; color: #fff; font: 500 24px/1.2 var(--font-title); }
    .bars { display: flex; align-items: flex-end; gap: 3px; height: 56px; margin-top: 12px; }
    .bars i { flex: 1; background: var(--accent); transform: scaleY(.2); transform-origin: bottom; }
    .bars i:nth-child(even) { background: var(--cyan); }
    .bars.on i { transform: none; animation: eq .9s ease-in-out infinite alternate; }
    .controls { display: flex; gap: 6px; margin-top: 10px; }
    .controls .btn { flex: 1; border-radius: 10px; }
    svg { width: 18px; height: 18px; fill: currentColor; }
    @keyframes eq { to { transform: scaleY(.3); } }
  `
})
export class PlayerComponent {
  player = inject(PlayerService);
  bars = Array.from({ length: 18 }, (_, i) => Math.round(30 + Math.abs(Math.sin(i * 1.7)) * 70));
}
