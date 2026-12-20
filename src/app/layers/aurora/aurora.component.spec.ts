import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuroraComponent } from './aurora.component';

describe('AuroraComponent', () => {
  it('meows after the christmas song was played', () => {
    const played: string[] = [];
    spyOn(HTMLMediaElement.prototype, 'play').and.callFake(function (this: HTMLMediaElement) {
      played.push(this.src.split('/').pop()!);
      return Promise.resolve();
    });
    TestBed.configureTestingModule({ imports: [AuroraComponent], providers: [provideRouter([])] });
    TestBed.overrideComponent(AuroraComponent, { set: { template: '', imports: [] } });
    const component = TestBed.createComponent(AuroraComponent).componentInstance;
    spyOn(component, 'printConfetti');

    component.handleImageXmasClick();
    component.handleImageCatClick();

    expect(played).toEqual(['short-8bits-xmas-song.mp3', 'meow-cat.mp3']);
  });
});
