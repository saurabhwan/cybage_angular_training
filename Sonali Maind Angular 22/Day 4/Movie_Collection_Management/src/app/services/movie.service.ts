import { Injectable, signal } from '@angular/core';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private readonly movieCollection = signal<Movie[]>([
    {
      movieId: 1,
      movieName: 'The Shawshank Redemption',
      director: 'Frank Darabont',
      genre: 'Drama',
      releaseYear: 1994,
      rating: 9.3,
      available: true,
    },
    {
      movieId: 2,
      movieName: 'Inception',
      director: 'Christopher Nolan',
      genre: 'Science Fiction',
      releaseYear: 2010,
      rating: 8.8,
      available: true,
    },
    {
      movieId: 3,
      movieName: 'The Grand Budapest Hotel',
      director: 'Wes Anderson',
      genre: 'Comedy',
      releaseYear: 2014,
      rating: 8.1,
      available: false,
    },
  ]);

  readonly movies = this.movieCollection.asReadonly();

  addMovie(movie: Movie): void {
    this.movieCollection.update((movies) => [...movies, movie]);
  }

  removeMovie(movieId: number): void {
    this.movieCollection.update((movies) =>
      movies.filter((movie) => movie.movieId !== movieId),
    );
  }

  getMoviesByGenre(genre: string): Movie[] {
    const normalizedGenre = genre.trim().toLowerCase();
    return this.movieCollection().filter(
      (movie) => movie.genre.toLowerCase() === normalizedGenre,
    );
  }
}
