import { TestBed, fakeAsync, tick, flush } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import CyberiaComponent from './cyberia.component';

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
    const component = fixture.componentInstance;
    const noop = () => {};
    component.ctx = { clearRect: noop, drawImage: noop, fillText: noop } as unknown as CanvasRenderingContext2D;
    component.canvas = { nativeElement: document.createElement('canvas') } as any;
    component.hasEnoughScreenSize = true;
    component.canvasObjectsReady = true;
    return { fixture, component };
  }

  it('plays the music when the character reaches the speakers', fakeAsync(() => {
    const { fixture, component } = createReadyComponent();
    component.play('MOV_DERECHA');
    tick(85 * 61);
    expect(play).toHaveBeenCalledTimes(1);
    fixture.destroy();
    flush();
  }));

  it('does not start the music if the user leaves while the character is walking', fakeAsync(() => {
    const { fixture, component } = createReadyComponent();
    component.play('MOV_DERECHA');
    tick(500);
    fixture.destroy();
    tick(85 * 61);
    expect(play).not.toHaveBeenCalled();
    (component as any).character.isDoingSomething = '';
    flush();
  }));

  it('stops dancing when the user leaves', fakeAsync(() => {
    const { fixture, component } = createReadyComponent();
    component.play('MOV_DERECHA');
    tick(85 * 61);
    fixture.destroy();
    tick(1000);
    const clear = spyOn(component.ctx!, 'clearRect');
    tick(2000);
    expect(clear).not.toHaveBeenCalled();
    (component as any).character.isDoingSomething = '';
    flush();
  }));
});
