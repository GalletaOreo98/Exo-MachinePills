import { Component, DOCUMENT, OnDestroy, OnInit, Renderer2, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-page',
  imports: [RouterLink],
  template: `
    <div class="d-flex flex-column justify-content-center align-items-center" style="height: 100vh;">
      <h1 class="error-text">Error 404</h1>
      <a class="btn btn-danger" routerLink="/">Home</a>
    </div>
  `,
  styles: `
    .error-text {
      -webkit-text-stroke: 1px rgb(255, 252, 229); /* ancho del borde y color */
      color: red;
      font-size: 5rem;
    }
  `
})
export default class ErrorPageComponent implements OnInit, OnDestroy {
  private renderer = inject(Renderer2);
  private body = inject(DOCUMENT).body;

  ngOnInit(): void {
    this.renderer.addClass(this.body, 'error-page-bg');
  }

  ngOnDestroy(): void {
    this.renderer.removeClass(this.body, 'error-page-bg');
  }
}
