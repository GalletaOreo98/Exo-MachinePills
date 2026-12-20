import { AfterViewInit, Component, ElementRef, OnDestroy, effect, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlayerService } from '../../../shared/player.service';
import { SeoService } from '../../../shared/seo.service';
import { productBodyData } from './cyberia-minigame-data';

const IMAGES = '/assets/images/cyberia/';
const GROUND_Y = 472; // Suelo segun el background
const START_X = 180;
const STEPS = 60; // Pasos hasta los parlantes
const STEP_SIZE = 3;
const STEP_TIME = 85;
const DANCE_TIME = 185;

type Sprite = 'background' | 'tv' | 'lain_right_1' | 'lain_right_2' | 'lain_left_1' | 'lain_left_2';
type Direction = 'right' | 'left';

/**
Lain camina hasta los parlantes, enciende la musica y baila hasta que se detiene
**/
@Component({
  selector: 'app-cyberia',
  imports: [RouterLink],
  templateUrl: './cyberia.component.html',
  styleUrl: './cyberia.component.css'
})
export default class CyberiaComponent implements AfterViewInit, OnDestroy {
  player = inject(PlayerService);
  games = productBodyData;
  ready = signal(false);
  state = signal<'idle' | 'walking' | 'dancing'>('idle');

  private canvas = viewChild<ElementRef<HTMLCanvasElement>>('gameCanvas');
  private sprites = {} as Record<Sprite, HTMLImageElement>;
  private ctx: CanvasRenderingContext2D | null = null;
  private x = START_X;
  private sprite: Sprite = 'lain_right_1';
  private isDestroyed = false;

  constructor() {
    inject(SeoService).update('Cyberia', 'Welcome to Cyberia, we have cyberpunk ambiance. Enjoy your coffee!', IMAGES + 'background.png');
    // Entrar a Cyberia en silencio: la musica empieza cuando Lain llega a los parlantes
    this.player.pause();
    // El nombre de la cancion esta dibujado en la escena
    effect(() => {
      this.player.track();
      if (this.ready()) this.draw();
    });
  }

  async ngAfterViewInit(): Promise<void> {
    this.ctx = this.canvas()?.nativeElement.getContext('2d') ?? null;
    const names: Sprite[] = ['background', 'tv', 'lain_right_1', 'lain_right_2', 'lain_left_1', 'lain_left_2'];
    await Promise.all(names.map(name => this.loadSprite(name)));
    if (!this.isDestroyed) this.ready.set(true);
  }

  ngOnDestroy(): void {
    // Detiene los bucles para que no sigan ni enciendan la musica en otra pagina
    this.isDestroyed = true;
    this.player.pause();
  }

  async play(): Promise<void> {
    if (!this.ready() || this.state() !== 'idle') return;
    await this.walk('right');
    if (this.isDestroyed) return;
    this.player.play();
    await this.dance();
  }

  async stop(): Promise<void> {
    if (this.state() !== 'dancing') return;
    this.player.pause();
    await this.walk('left');
    this.state.set('idle');
  }

  private async walk(direction: Direction): Promise<void> {
    this.state.set('walking');
    await this.wait(DANCE_TIME); // Deja terminar el paso de baile
    for (let step = 0; step < STEPS && !this.isDestroyed; step++) {
      this.x += direction === 'right' ? STEP_SIZE : -STEP_SIZE;
      // Cada 8 pasos: 5 con la pierna levantada y 3 de pie
      this.show(direction, step % 8 < 5);
      await this.wait(STEP_TIME);
    }
    this.show(direction, false);
  }

  private async dance(): Promise<void> {
    this.state.set('dancing');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let direction: Direction = 'left';
    while (this.state() === 'dancing' && !this.isDestroyed) {
      this.show(direction, true);
      await this.wait(DANCE_TIME);
      if (this.state() !== 'dancing') return;
      this.show(direction, false);
      await this.wait(DANCE_TIME);
      direction = direction === 'left' ? 'right' : 'left';
    }
  }

  private show(direction: Direction, isStepping: boolean): void {
    this.sprite = `lain_${direction}_${isStepping ? 2 : 1}`;
    this.draw();
  }

  private draw(): void {
    if (!this.ctx || this.isDestroyed) return;
    this.ctx.drawImage(this.sprites.background, 0, 0, 800, 600);
    this.ctx.fillStyle = 'white';
    this.ctx.font = 'bold 15px Courier New';
    // La pantalla de la tv es semitransparente, por eso va encima del texto
    this.ctx.fillText(`Sewerslvt - Cyberia lyr${this.player.track()}`, 200, 250);
    this.ctx.drawImage(this.sprites.tv, 110, 200);
    this.ctx.drawImage(this.sprites[this.sprite], this.x, GROUND_Y);
  }

  private loadSprite(name: Sprite): Promise<void> {
    const image = this.sprites[name] = new Image();
    return new Promise((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = reject;
      image.src = `${IMAGES}${name}.png`;
    });
  }

  private wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
