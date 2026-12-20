import { Component } from '@angular/core';

/**
El retrato del banner, con corte diagonal y dos franjas de color que siguen el corte
**/
@Component({
  selector: 'app-banner-art',
  template: `
    <picture>
      <!-- En pantallas anchas la diagonal tapa la izquierda: esta version lleva un reflejo del fondo a la izquierda y recorta la derecha para centrar la cara -->
      <source media="(min-width: 761px)" srcset="/assets/images/banner-lain-wide.webp" width="1120" height="950">
      <img src="/assets/images/banner-lain.webp" srcset="/assets/images/banner-lain-720.webp 720w, /assets/images/banner-lain.webp 860w"
        sizes="100vw" alt="Retrato glitch de Lain en rosa y cian" width="860" height="950" fetchpriority="high">
    </picture>
  `,
  styleUrl: './banner-art.component.css'
})
export class BannerArtComponent { }
