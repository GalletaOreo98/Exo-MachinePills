import { Component, ElementRef, OnDestroy, inject, signal, viewChild } from '@angular/core';
import { createAudio, playAudio } from '../shared/audio';
import { PlayerService } from '../shared/player.service';

const TEXT = 'Hola, veo que ha sido un largo viaje, tómate tu tiempo para descansar. Aunque las cosas a veces pueden ponerse difíciles, el mundo es colorido. Toma un descanso, reflexiona y continúa. Mis mejores deseos para ti.';
const TYPING_SPEED = 50;

@Component({
  selector: 'app-break-dialog',
  template: `
    <button type="button" class="btn main" (click)="open()">Toma un descanso</button>

    <dialog #dialog aria-label="Toma un descanso" (close)="stop()">
      <div class="content">
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcset="/assets/images/campfire-still.webp">
          <img src="/assets/images/campfire.webp" alt="Fogata" width="600" height="348" loading="lazy">
        </picture>
        <p class="visually-hidden">{{ text }}</p>
        <p class="typing" aria-hidden="true">{{ typed() }}</p>
        <button type="button" class="btn" (click)="dialog.close()">Continuar</button>
      </div>
    </dialog>
  `,
  styles: `
    :host { display: block; text-align: center; }
    dialog { width: 100%; height: 100%; max-width: none; max-height: none; border: 0; background: #100c20; color: var(--ink); }
    .content { display: grid; justify-items: center; align-content: center; gap: 24px; min-height: 100%; max-width: 600px; margin: 0 auto; }
    .typing { min-height: 9em; font-size: 18px; text-align: left; }
  `
})
export class BreakDialogComponent implements OnDestroy {
  text = TEXT;
  typed = signal('');

  private player = inject(PlayerService);
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private audio = createAudio('/assets/audio/campfire.mp3', true);
  private interval?: ReturnType<typeof setInterval>;

  open(): void {
    this.player.pause();
    this.dialog().nativeElement.showModal();
    playAudio(this.audio, true);
    this.type();
  }

  stop(): void {
    this.audio.pause();
    clearInterval(this.interval);
  }

  ngOnDestroy(): void {
    this.stop();
  }

  private type(): void {
    clearInterval(this.interval);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.typed.set(TEXT);
      return;
    }
    this.typed.set('');
    this.interval = setInterval(() => {
      this.typed.set(TEXT.slice(0, this.typed().length + 1));
      if (this.typed().length === TEXT.length) clearInterval(this.interval);
    }, TYPING_SPEED);
  }
}
