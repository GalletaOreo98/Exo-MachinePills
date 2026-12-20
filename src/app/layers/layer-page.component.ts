import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { createAudio, playAudio } from '../shared/audio';
import { PlayerService } from '../shared/player.service';
import { SeoService } from '../shared/seo.service';
import { ShellComponent } from '../shared/shell.component';
import { BreakDialogComponent } from './break-dialog.component';
import { LayerPostComponent } from './layer-post.component';
import { VISIBLE_LAYERS, findLayer } from './layers';

/**
Pagina de cualquier capa: /layers/<slug>
**/
@Component({
  selector: 'app-layer-page',
  imports: [RouterLink, ShellComponent, LayerPostComponent, BreakDialogComponent],
  templateUrl: './layer-page.component.html',
  styleUrl: './layer-page.component.css'
})
export class LayerPageComponent {
  /** Viene de la ruta, que ya comprobo que la capa existe */
  slug = input.required<string>();

  layer = computed(() => findLayer(this.slug())!);
  folder = computed(() => `/assets/images/layers/${this.slug()}/`);
  // Crypt no tiene anterior ni siguiente porque es una capa oculta
  private index = computed(() => VISIBLE_LAYERS.indexOf(this.layer()));
  previous = computed(() => VISIBLE_LAYERS[this.index() - 1]);
  next = computed(() => this.index() < 0 ? undefined : VISIBLE_LAYERS[this.index() + 1]);

  ambienceOn = signal(false);
  private ambience?: HTMLAudioElement;

  constructor() {
    const seo = inject(SeoService);
    const player = inject(PlayerService);

    effect(() => {
      const layer = this.layer();
      seo.update(layer.name, layer.text, this.folder() + 'main.jpg');
    });

    effect(onCleanup => {
      const src = this.layer().ambience;
      if (!src) return;
      const audio = this.ambience = createAudio(src, true);
      untracked(() => {
        player.pause();
        this.startAmbience();
      });
      onCleanup(() => {
        audio.pause();
        this.ambience = undefined;
        this.ambienceOn.set(false);
      });
    });
  }

  toggleAmbience(): void {
    if (this.ambienceOn()) {
      this.ambience?.pause();
      this.ambienceOn.set(false);
    } else {
      this.startAmbience();
    }
  }

  private async startAmbience(): Promise<void> {
    const audio = this.ambience;
    if (!audio) return;
    const started = await playAudio(audio);
    if (audio === this.ambience) this.ambienceOn.set(started);
  }
}
