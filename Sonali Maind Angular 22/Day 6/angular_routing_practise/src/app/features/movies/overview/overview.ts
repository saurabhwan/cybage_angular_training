import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../../core/services/movie.service';
import { movieIdFromRoute } from '../movie-route-id';

@Component({
  selector: 'app-movie-overview',
  template: `
    @if (movie(); as selectedMovie) {
      <p class="eyebrow">Overview · Movie ID {{ movieId() }}</p>
      <h2>About this movie</h2>
      <p class="section-copy">{{ selectedMovie.synopsis }}</p>
      <div class="overview-facts">
        <span><strong>Genre</strong>{{ selectedMovie.genre }}</span>
        <span><strong>Language</strong>{{ selectedMovie.language }}</span>
        <span><strong>Duration</strong>{{ selectedMovie.durationMinutes }} min</span>
      </div>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0.3rem 0 0.6rem;
      font-size: 1.2rem;
    }
    .section-copy {
      max-width: 720px;
      margin: 0;
      color: var(--muted);
      line-height: 1.7;
    }
    .overview-facts {
      display: flex;
      flex-wrap: wrap;
      gap: 0.8rem;
      margin-top: 1.4rem;
    }
    .overview-facts span {
      display: grid;
      gap: 0.25rem;
      min-width: 120px;
      padding: 0.8rem 1rem;
      border-radius: 12px;
      background: #f7f8fc;
      color: var(--muted);
      font-size: 0.88rem;
    }
    .overview-facts strong {
      color: var(--ink);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
  `,
})
export class OverviewComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly movieService = inject(MovieService);

  protected readonly movieId = movieIdFromRoute(this.route);
  protected readonly movie = computed(() => {
    const id = Number(this.movieId());
    return Number.isSafeInteger(id) && id > 0 ? this.movieService.getMovieById(id) : undefined;
  });
}
