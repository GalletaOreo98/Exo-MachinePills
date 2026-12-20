import { Component } from '@angular/core';
import { BannerArtComponent } from './banner-art.component';

/**
El banner de Home: titulo sobre bandas moradas a la izquierda y retrato con corte diagonal a la derecha
**/
@Component({
  selector: 'app-banner',
  imports: [BannerArtComponent],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.css'
})
export class BannerComponent { }
