import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MovieService } from '../../../core/services/movie.service';
import { movieIdFromRoute } from '../movie-route-id';

@Component({
  selector: 'app-delete-confirmation',
  imports: [RouterLink],
  templateUrl: './delete-confirmation.html',
  styleUrl: './delete-confirmation.css',
})
export class DeleteConfirmationComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly movieService = inject(MovieService);
  private readonly queryParams = toSignal(this.route.queryParams, {
    initialValue: this.route.snapshot.queryParams,
  });

  protected readonly movieId = movieIdFromRoute(this.route);
  protected readonly movie = computed(() => {
    const id = Number(this.movieId());
    return Number.isSafeInteger(id) && id > 0 ? this.movieService.getMovieById(id) : undefined;
  });
  protected readonly deleteError = signal('');

  protected confirmDelete(): void {
    const movie = this.movie();
    if (!movie || !this.movieService.deleteMovie(movie.id)) {
      this.deleteError.set('This movie could not be deleted. It may have already been removed.');
      return;
    }

    void this.router.navigate(['/movies'], { queryParams: this.queryParams() });
  }
}
