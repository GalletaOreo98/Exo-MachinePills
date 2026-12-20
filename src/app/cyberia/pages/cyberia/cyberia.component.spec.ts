import { TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import CyberiaComponent from './cyberia.component';

const WALK_TIME = 185 + 85 * 60;

describe('CyberiaComponent', () => {
  let play: jasmine.Spy;

  beforeEach(() => {
    play = spyOn(HTMLMediaElement.prototype, 'play').and.resolveTo();
    TestBed.configureTestingModule({ imports: [CyberiaComponent], providers: [provideRouter([])] });
    // El canvas y sus imagenes no hacen falta para probar los bucles
    TestBed.overrideComponent(CyberiaComponent, { set: { template: '', imports: [] } });
  });

  function createReadyComponent() {
    const fixture = TestBed.createComponent(CyberiaComponent);
    fixture.componentInstance.ready.set(true);
    return { fixture, component: fixture.componentInstance };
  }

  it('plays the music when the character reaches the speakers and stops it on demand', fakeAsync(() => {
    const { fixture, component } = createReadyComponent();
    component.play();
    tick(WALK_TIME - 100);
    expect(play).not.toHaveBeenCalled();
    tick(100);
    expect(play).toHaveBeenCalledTimes(1);
    expect(component.state()).toBe('dancing');

    component.stop();
    tick(WALK_TIME);
    expect(component.state()).toBe('idle');
    expect(component.player.playing()).toBeFalse();
    fixture.destroy();
    flush();
  }));

  it('does not start the music if the user leaves while the character is walking', fakeAsync(() => {
    const { fixture, component } = createReadyComponent();
    component.play();
    tick(500);
    fixture.destroy();
    tick(WALK_TIME);
    expect(play).not.toHaveBeenCalled();
    flush();
  }));

  it('stops dancing when the user leaves', fakeAsync(() => {
    const { fixture, component } = createReadyComponent();
    component.play();
    tick(WALK_TIME);
    fixture.destroy();
    // flush falla si el bucle de baile sigue activo
    flush();
    expect(component.player.playing()).toBeFalse();
  }));
});
