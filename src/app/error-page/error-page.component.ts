import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-page',
  imports: [RouterLink],
  template: `
    <main class="sky eyes">
      <div class="box">
        <h1>Error 404</h1>
        <p>Aquí no hay nada, pero alguien te observa.</p>
        <a class="btn main" routerLink="/">Volver a Home</a>
      </div>
    </main>
  `,
  styles: `
    main { display: grid; place-items: center; padding: 20px; }
    .box { display: grid; justify-items: center; gap: 14px; padding: 32px; text-align: center; }
    h1 { color: #ff4d5a; font-size: clamp(48px, 12vw, 88px); line-height: 1; }
  `
})
export default class ErrorPageComponent { }
