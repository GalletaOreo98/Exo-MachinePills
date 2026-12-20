import { Injectable, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

const SITE = 'https://exo-machinepills.com';

/** Descripcion e imagen que se muestran al compartir cada pagina. El titulo lo pone el router */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private meta = inject(Meta);

  update(title: string, description: string, image: string): void {
    const text = description.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
    this.meta.updateTag({ name: 'description', content: text });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: text });
    this.meta.updateTag({ property: 'og:image', content: SITE + image });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: text });
    this.meta.updateTag({ name: 'twitter:image', content: SITE + image });
  }
}
