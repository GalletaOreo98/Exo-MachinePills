import { Component, OnDestroy, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { createAudio, playAudio } from '../shared/audio';
import { Layer, LayerPost } from './layer.model';
import { toIsoDate } from './layers';

/**
Un post de una capa: imagen y/o texto, con efectos al pulsar la imagen
**/
@Component({
  selector: 'app-layer-post',
  host: { '[style.--ink]': 'layer().ink' },
  imports: [RouterLink],
  templateUrl: './layer-post.component.html',
  styleUrl: './layer-post.component.css'
})
export class LayerPostComponent implements OnDestroy {
  layer = input.required<Layer>();
  post = input.required<LayerPost>();
  /** Muestra de que capa viene el post */
  showLayer = input(false);

  isoDate = computed(() => toIsoDate(this.post().date));
  isShort = computed(() => (this.post().text?.length ?? 0) < 70);
  /** El texto va al lado de las imagenes verticales, salvo que sea mucho mas largo que la imagen */
  isSide = computed(() => {
    const { image, text } = this.post();
    if (!image || !text) return false;
    const ratio = image.width / image.height;
    return ratio < 1.15 && text.length < 350 / ratio;
  });

  swapped = signal(false);
  glitching = signal(false);
  imageSrc = computed(() => {
    const { image, swapFile } = this.post();
    return this.folder() + (this.swapped() ? swapFile : image?.file);
  });

  private folder = computed(() => `/assets/images/layers/${this.layer().slug}/`);
  private audio?: HTMLAudioElement;
  private timeouts: ReturnType<typeof setTimeout>[] = [];

  async runEffect(): Promise<void> {
    switch (this.post().effect) {
      case 'meow':
        this.playSound('/assets/audio/meow-cat.mp3');
        break;
      case 'xmas':
        this.playSound('/assets/audio/short-8bits-xmas-song.mp3');
        await this.throwConfetti();
        break;
      case 'hearts':
        await this.throwConfetti('❤️');
        break;
      case 'swap':
        this.swapImage();
        break;
    }
  }

  ngOnDestroy(): void {
    this.audio?.pause();
    this.timeouts.forEach(clearTimeout);
  }

  private playSound(src: string): void {
    this.audio ??= createAudio(src);
    playAudio(this.audio, true);
  }

  private swapImage(): void {
    if (this.glitching()) return;
    this.glitching.set(true);
    // La imagen cambia a mitad del efecto
    this.timeouts = [
      setTimeout(() => this.swapped.update(value => !value), 300),
      setTimeout(() => this.glitching.set(false), 800)
    ];
  }

  private async throwConfetti(emoji?: string): Promise<void> {
    const { default: confetti } = await import('canvas-confetti');
    confetti({
      particleCount: 60,
      spread: 160,
      origin: { y: 0.6 },
      disableForReducedMotion: true,
      ...(emoji && { shapes: [confetti.shapeFromText({ text: emoji })], flat: true })
    });
  }
}
