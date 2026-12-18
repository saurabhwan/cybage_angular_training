import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../app.routes';

describe('movie detail routing', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('updates the movie ID when navigating between IDs on the same child route', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/movies/101/cast');
    expect(harness.routeNativeElement?.textContent).toContain('Movie ID 101');

    await harness.navigateByUrl('/movies/102/cast');
    expect(harness.routeNativeElement?.textContent).toContain('Movie ID 102');
  });

  it('renders a nested route on direct navigation and handles an unknown movie ID', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/movies/101/reviews');
    expect(harness.routeNativeElement?.textContent).toContain('Reviews');

    await harness.navigateByUrl('/movies/999');
    expect(harness.routeNativeElement?.textContent).toContain("We couldn't find that title");
  });

  it('updates the browser title for a nested movie route', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/movies/101/shows');
    expect(TestBed.inject(Title).getTitle()).toBe('Show Timings');
  });
});
