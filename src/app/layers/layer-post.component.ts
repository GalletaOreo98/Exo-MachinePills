import { Component, OnDestroy, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { createAudio, playAudio } from '../shared/audio';
import { GLITCH_TIME, GlitchTransitionComponent } from './glitch-transition.component';
import { Layer, LayerPost } from './layer.model';
import { toIsoDate } from './layers';

/**
Un post de una capa: imagen y/o texto, con efectos al pulsar la imagen
**/
@Component({
  selector: 'app-layer-post',
  host: { '[style.--ink]': 'layer().ink' },
  imports: [RouterLink, GlitchTransitionComponent],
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
  imageSrc = computed(() => this.folder() + (this.swapped() ? this.post().swapFile : this.post().image?.file));
  /** La otra imagen del efecto 'swap' */
  otherSrc = computed(() => this.folder() + (this.swapped() ? this.post().image?.file : this.post().swapFile));

  private folder = computed(() => `/assets/images/layers/${this.layer().slug}/`);
  private audio?: HTMLAudioElement;
  private timeouts: ReturnType<typeof setTimeout>[] = [];
  private isSwapping = false;
  private isDestroyed = false;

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
        await this.swapImage();
        break;
    }
  }

  ngOnDestroy(): void {
    this.isDestroyed = true;
    this.audio?.pause();
    this.timeouts.forEach(clearTimeout);
  }

  private playSound(src: string): void {
    this.audio ??= createAudio(src);
    playAudio(this.audio, true);
  }

  private async swapImage(): Promise<void> {
    if (this.isSwapping) return;
    this.isSwapping = true;
    // El efecto mezcla las dos imagenes, asi que la otra tiene que estar cargada
    const other = new Image();
    other.src = this.otherSrc();
    const isLoaded = await other.decode().then(() => true, () => false);
    if (!isLoaded || this.isDestroyed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (isLoaded) this.swapped.update(value => !value);
      this.isSwapping = false;
      return;
    }
    this.glitching.set(true);
    this.timeouts = [
      setTimeout(() => this.swapped.update(value => !value), GLITCH_TIME / 2),
      setTimeout(() => {
        this.glitching.set(false);
        this.isSwapping = false;
      }, GLITCH_TIME)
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
