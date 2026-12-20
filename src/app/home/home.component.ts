import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LayerPostComponent } from '../layers/layer-post.component';
import { NEWEST_POSTS } from '../layers/layers';
import { PillService } from '../shared/pill.service';
import { SeoService } from '../shared/seo.service';
import { ShellComponent } from '../shared/shell.component';
import { BannerComponent } from './banner.component';
import { PillImageComponent } from './pill-image.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ShellComponent, BannerComponent, LayerPostComponent, PillImageComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  pill = inject(PillService);
  posts = NEWEST_POSTS.slice(0, 5);

  constructor() {
    inject(SeoService).update('Exo-Machine Pills', "Don't forget to take your pills! Welcome to Cyberia", '/assets/images/og-meta-pill-img.jpg');
  }
}
