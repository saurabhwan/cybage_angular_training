import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../app.routes';

describe('movie catalogue query parameters', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('applies filters from a directly opened URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/movies?genre=Action&language=English&sortBy=rating');

    const page = harness.routeNativeElement;
    expect(page?.textContent).toContain('Midnight Runway');
    expect(page?.textContent).toContain('Genre: Action');
    expect(page?.textContent).toContain('Language: English');
    expect(page?.textContent).not.toContain('The Quiet Witness');
  });

  it('preserves other selected filters when one filter changes', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/movies?language=English');

    const genreSelect = harness.routeNativeElement?.querySelector('select');
    expect(genreSelect).not.toBeNull();
    if (!genreSelect) {
      throw new Error('Expected genre filter to be rendered');
    }

    genreSelect.value = 'Action';
    genreSelect.dispatchEvent(new Event('change'));
    await harness.fixture.whenStable();

    const router = TestBed.inject(Router);
    expect(router.parseUrl(router.url).queryParams).toEqual({
      genre: 'Action',
      language: 'English',
    });
  });
});
