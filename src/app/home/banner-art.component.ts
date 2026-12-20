import { Component } from '@angular/core';

/**
El retrato del banner, con corte diagonal y dos franjas de color que siguen el corte
**/
@Component({
  selector: 'app-banner-art',
  template: `<img src="/assets/images/layers/aurora/0.webp" alt="Retrato glitch de Lain en rosa y cian" width="736" height="683" fetchpriority="high">`,
  styleUrl: './banner-art.component.css'
})
export class BannerArtComponent { }
