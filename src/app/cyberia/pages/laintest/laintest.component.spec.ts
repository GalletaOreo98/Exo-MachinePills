import { TestBed, fakeAsync, tick, flush } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { LaintestComponent } from './laintest.component';
import { LaintestService } from './laintest.service';

describe('LaintestComponent', () => {
  let component: LaintestComponent;
  let play: jasmine.Spy;

  beforeEach(() => {
    play = spyOn(HTMLMediaElement.prototype, 'play').and.resolveTo();
    TestBed.configureTestingModule({
      imports: [LaintestComponent],
      providers: [provideRouter([]), { provide: LaintestService, useValue: { getQuestions: () => of([]) } }]
    });
    component = TestBed.createComponent(LaintestComponent).componentInstance;
  });

  it('never returns the wildcard as the result', () => {
    Object.assign(component.personalityPoints, { NULL: 6, LG: 4, LB: 3 });
    expect(component.getResult()).toBe('Lain Gato');
    expect(component.testResultImage).toContain('03-lain-gato');
    expect(component.hasExtravagantPersonality).toBeFalse();
  });

  it('unlocks the hidden card on a tie between personalities', () => {
    Object.assign(component.personalityPoints, { LG: 5, LB: 5 });
    component.getResult();
    expect(component.hasExtravagantPersonality).toBeTrue();
  });

  it('stops typing when the dialogue is skipped', fakeAsync(() => {
    component.charIndex = component.fullText.length;
    component.advanceText();
    tick(100);
    component.skipDialogue();
    play.calls.reset();
    tick(5000);
    expect(play).not.toHaveBeenCalled();
    flush();
  }));
});
