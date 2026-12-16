import { Component, inject } from '@angular/core';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieListComponent {
  private readonly movieService = inject(MovieService);

  readonly movies = this.movieService.movies;

  removeMovie(movieId: number): void {
    this.movieService.removeMovie(movieId);
  }
}
