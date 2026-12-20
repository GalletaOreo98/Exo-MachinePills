import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('routes', () => {
  beforeEach(() => {
    spyOn(HTMLMediaElement.prototype, 'play').and.resolveTo();
    TestBed.configureTestingModule({ providers: [provideRouter(routes, withComponentInputBinding())] });
  });

  it('shows the error page for unknown urls', async () => {
    const harness = await RouterTestingHarness.create('/esto-no-existe');
    expect(harness.routeNativeElement!.textContent).toContain('404');
  });

  it('shows the error page for unknown layers', async () => {
    const harness = await RouterTestingHarness.create('/layers/nope');
    expect(harness.routeNativeElement!.textContent).toContain('404');
  });

  it('removes the eyes background when leaving the error page', async () => {
    const harness = await RouterTestingHarness.create('/error');
    expect(document.querySelector('.eyes')).not.toBeNull();
    await harness.navigateByUrl('/');
    expect(document.querySelector('.eyes')).toBeNull();
  });

  it('restores the title when going back home', async () => {
    const harness = await RouterTestingHarness.create('/layers/ether');
    expect(TestBed.inject(Title).getTitle()).toContain('Ether');
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Title).getTitle()).toBe('Exo-Machine Pills');
  });

  it('uses real links for the layers in home', async () => {
    const harness = await RouterTestingHarness.create('/');
    const hrefs = Array.from(harness.routeNativeElement!.querySelectorAll('a')).map(a => a.getAttribute('href'));
    for (const layer of ['essence', 'immersion', 'aurora', 'wadom', 'connection', 'ether']) {
      expect(hrefs).toContain('/layers/' + layer);
    }
    expect(hrefs).toContain('/cyberia');
  });

  it('lets the user go home and to other layers from a layer', async () => {
    const harness = await RouterTestingHarness.create('/layers/ether');
    const hrefs = Array.from(harness.routeNativeElement!.querySelectorAll('a')).map(a => a.getAttribute('href'));
    expect(hrefs).toContain('/');
    expect(hrefs).toContain('/layers/connection');
  });

  it('reveals Crypt in the menu after taking the pill', async () => {
    const harness = await RouterTestingHarness.create('/');
    const home = harness.routeNativeElement!;
    expect(home.querySelector('a[href="/layers/crypt"]')).toBeNull();
    home.querySelector<HTMLButtonElement>('.pill button')!.click();
    harness.detectChanges();
    expect(home.querySelector('a[href="/layers/crypt"]')).not.toBeNull();
  });
});
