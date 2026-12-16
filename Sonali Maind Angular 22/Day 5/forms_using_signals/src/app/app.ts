import { Component, signal } from '@angular/core';
import { FormField, form, max, min, minLength, required, validate } from '@angular/forms/signals';
import { createEmptyMovie, Movie, MovieModel } from './models/movie.model';

@Component({
  imports: [FormField],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly genres = ['Action', 'Adventure', 'Animation', 'Comedy', 'Documentary', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Science Fiction', 'Thriller'];
  readonly languages = ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Bengali', 'Spanish', 'French', 'Japanese', 'Other'];

  readonly movieModel = signal<MovieModel>(createEmptyMovie());

  readonly movieForm = form(this.movieModel, (movie) => {
    required(movie.movieName, { message: 'Movie name is required.' });
    minLength(movie.movieName, 3, { message: 'Movie name must be at least 3 characters.' });
    required(movie.directorName, { message: 'Director name is required.' });
    required(movie.genre, { message: 'Genre is required.' });
    required(movie.language, { message: 'Language is required.' });
    required(movie.releaseYear, { message: 'Release year is required.' });
    min(movie.releaseYear, 1900, { message: 'Release year must be 1900 or later.' });
    max(movie.releaseYear, 2026, { message: 'Release year must be 2026 or earlier.' });
    required(movie.rating, { message: 'Rating is required.' });
    min(movie.rating, 1, { message: 'Rating must be at least 1.' });
    max(movie.rating, 10, { message: 'Rating must be 10 or less.' });
    required(movie.ticketPrice, { message: 'Ticket price is required.' });
    validate(movie.ticketPrice, ({ value }) => {
      const price = value();
      return price === null || price > 0
        ? undefined
        : { kind: 'positive', message: 'Ticket price must be greater than 0.' };
    });
    required(movie.duration, { message: 'Duration is required.' });
    min(movie.duration, 30, { message: 'Duration must be at least 30 minutes.' });
    max(movie.duration, 300, { message: 'Duration must be 300 minutes or less.' });
    required(movie.availableSeats, { message: 'Available seats is required.' });
    min(movie.availableSeats, 1, { message: 'Available seats must be at least 1.' });
  });

  readonly attemptedSubmit = signal(false);
  readonly movies = signal<Movie[]>([]);
  readonly lastAddedId = signal<number | null>(null);

  private nextMovieId = 1;

  saveMovie(event: Event): void {
    console.log('Saving movie:', this.movieModel());

    event.preventDefault();
    this.attemptedSubmit.set(true);
    this.lastAddedId.set(null);

    if (this.movieForm().invalid()) {
      console.log('Form is invalid. Cannot save movie.');
      console.log('Form errors:', this.movieForm().errorSummary());
      return;
    }

    const movieId = this.nextMovieId++;
    this.movies.update((movies) => [...movies, { ...this.movieModel(), movieId }]);
    this.lastAddedId.set(movieId);
    this.movieForm().reset(createEmptyMovie());
    this.attemptedSubmit.set(false);
  }
}
