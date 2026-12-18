import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { MovieService } from '../../../core/services/movie.service';
import { routes } from '../../../app.routes';

describe('movie deletion confirmation', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('keeps the movie until confirmation, then removes it and returns to the filtered catalogue', async () => {
    const harness = await RouterTestingHarness.create();
    const movieService = TestBed.inject(MovieService);
    const router = TestBed.inject(Router);

    await harness.navigateByUrl('/movies/101/delete?genre=Sci-Fi');
    expect(harness.routeNativeElement?.textContent).toContain('The Last Signal');
    expect(movieService.getMovieById(101)).toBeDefined();

    const confirmButton = harness.routeNativeElement?.querySelector('.confirm-button');
    if (!(confirmButton instanceof HTMLButtonElement)) {
      throw new Error('Expected the confirmation button to be rendered');
    }

    confirmButton.click();
    await harness.fixture.whenStable();

    expect(movieService.getMovieById(101)).toBeUndefined();
    expect(router.url).toBe('/movies?genre=Sci-Fi');
  });

  it('cancels without removing the movie', async () => {
    const harness = await RouterTestingHarness.create();
    const movieService = TestBed.inject(MovieService);
    const router = TestBed.inject(Router);

    await harness.navigateByUrl('/movies/101/delete');
    const cancelLink =
      harness.routeNativeElement?.querySelector<HTMLAnchorElement>('.cancel-button');
    if (!cancelLink) {
      throw new Error('Expected the cancel link to be rendered');
    }

    cancelLink.click();
    await harness.fixture.whenStable();

    expect(movieService.getMovieById(101)).toBeDefined();
    expect(router.url).toBe('/movies');
  });
});
