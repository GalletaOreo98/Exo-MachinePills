import { Injectable, signal } from '@angular/core';
import { createAudio, playAudio } from './audio';

export const TRACK_COUNT = 3;

/** Musica de Cyberia. Es un servicio para que siga sonando al cambiar de pagina */
@Injectable({ providedIn: 'root' })
export class PlayerService {
  readonly track = signal(1);
  readonly playing = signal(false);
  private audio = createAudio(this.source(1));

  constructor() {
    this.audio.addEventListener('ended', () => this.next());
    this.audio.addEventListener('pause', () => this.playing.set(false));
  }

  async play(): Promise<void> {
    this.playing.set(true);
    if (!await playAudio(this.audio)) this.playing.set(!this.audio.paused);
  }

  pause(): void {
    this.audio.pause();
    this.playing.set(false);
  }

  next(): void {
    this.change(1);
  }

  previous(): void {
    this.change(-1);
  }

  private change(step: number): void {
    this.track.update(track => (track - 1 + step + TRACK_COUNT) % TRACK_COUNT + 1);
    this.audio.src = this.source(this.track());
    this.play();
  }

  private source(track: number): string {
    return `/assets/audio/cyberia/lyr${track}.mp3`;
  }
}
