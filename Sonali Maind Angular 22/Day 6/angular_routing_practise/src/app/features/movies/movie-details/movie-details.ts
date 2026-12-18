import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MovieService } from '../../../core/services/movie.service';
import { movieIdFromRoute } from '../movie-route-id';

@Component({
  selector: 'app-movie-details',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly movieService = inject(MovieService);

  protected readonly movieId = movieIdFromRoute(this.route);
  protected readonly movie = computed(() => {
    const id = Number(this.movieId());
    return Number.isSafeInteger(id) && id > 0 ? this.movieService.getMovieById(id) : undefined;
  });
}
