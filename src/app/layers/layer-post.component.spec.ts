import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LayerPostComponent } from './layer-post.component';
import { GLITCH_TIME } from './glitch-transition.component';
import { PostEffect } from './layer.model';
import { LAYERS } from './layers';

describe('LayerPostComponent', () => {
  function create(effect: PostEffect) {
    const layer = LAYERS.find(l => l.posts.some(p => p.effect === effect))!;
    TestBed.configureTestingModule({ imports: [LayerPostComponent], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(LayerPostComponent);
    fixture.componentRef.setInput('layer', layer);
    fixture.componentRef.setInput('post', layer.posts.find(p => p.effect === effect));
    fixture.detectChanges();
    return fixture;
  }

  it('meows when clicking the cat', () => {
    let played = '';
    spyOn(HTMLMediaElement.prototype, 'play').and.callFake(function (this: HTMLMediaElement) {
      played = this.src;
      return Promise.resolve();
    });
    create('meow').nativeElement.querySelector('button').click();
    expect(played).toContain('meow-cat.mp3');
  });

  it('swaps the image back and forth', fakeAsync(() => {
    spyOn(HTMLImageElement.prototype, 'decode').and.resolveTo();
    const fixture = create('swap');
    const component = fixture.componentInstance;
    const original = component.imageSrc();
    component.runEffect();
    tick(GLITCH_TIME);
    expect(component.imageSrc()).toContain('12-extra.webp');
    component.runEffect();
    tick(GLITCH_TIME);
    expect(component.imageSrc()).toBe(original);
  }));
});
