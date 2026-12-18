import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../../core/services/movie.service';
import { movieIdFromRoute } from '../movie-route-id';

@Component({
  selector: 'app-movie-cast',
  template: `
    <p class="eyebrow">Cast · Movie ID {{ movieId() }}</p>
    <h2>Meet the cast</h2>
    @if (cast().length) {
      <ul class="cast-list">
        @for (person of cast(); track person) {
          <li>
            <span class="cast-avatar">{{ person.charAt(0) }}</span>{{ person }}
          </li>
        }
      </ul>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0.3rem 0 1rem;
      font-size: 1.2rem;
    }
    .cast-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 0.7rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .cast-list li {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      padding: 0.7rem;
      border-radius: 12px;
      background: #f7f8fc;
      font-weight: 600;
    }
    .cast-avatar {
      display: grid;
      width: 36px;
      height: 36px;
      place-items: center;
      border-radius: 50%;
      background: var(--brand-soft);
      color: var(--brand-dark);
      font-weight: 800;
    }
  `,
})
export class CastComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly movieService = inject(MovieService);

  protected readonly movieId = movieIdFromRoute(this.route);
  protected readonly cast = computed(() => {
    const id = Number(this.movieId());
    return Number.isSafeInteger(id) && id > 0
      ? (this.movieService.getMovieById(id)?.cast ?? [])
      : [];
  });
}
