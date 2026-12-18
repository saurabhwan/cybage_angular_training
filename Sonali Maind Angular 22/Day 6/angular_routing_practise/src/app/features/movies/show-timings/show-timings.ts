import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../../core/services/movie.service';
import { movieIdFromRoute } from '../movie-route-id';

@Component({
  selector: 'app-show-timings',
  template: `
    <p class="eyebrow">Show timings · Movie ID {{ movieId() }}</p>
    <h2>Choose a show</h2>
    <p class="show-date">Today · Select a time to plan your visit</p>
    <div class="show-times">
      @for (time of showTimes(); track time) {
        <span>{{ time }}</span>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0.3rem 0 0.3rem;
      font-size: 1.2rem;
    }
    .show-date {
      margin: 0 0 1rem;
      color: var(--muted);
      font-size: 0.9rem;
    }
    .show-times {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
    }
    .show-times span {
      padding: 0.65rem 0.9rem;
      border: 1px solid #dcd9ff;
      border-radius: 9px;
      background: #f7f6ff;
      color: var(--brand-dark);
      font-size: 0.88rem;
      font-weight: 700;
    }
  `,
})
export class ShowTimingsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly movieService = inject(MovieService);

  protected readonly movieId = movieIdFromRoute(this.route);
  protected readonly showTimes = computed(() => {
    const id = Number(this.movieId());
    return Number.isSafeInteger(id) && id > 0
      ? (this.movieService.getMovieById(id)?.showTimes ?? [])
      : [];
  });
}
