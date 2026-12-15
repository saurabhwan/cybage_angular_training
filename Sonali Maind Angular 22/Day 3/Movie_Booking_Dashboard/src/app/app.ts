import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../models/Movie';
import { movieList } from '../Data/Movie_list';


@Component({
  imports: [FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly movies = signal<Movie[]>(movieList);

  protected readonly searchTerm = signal('');
  protected readonly selectedGenre = signal('All');
  protected readonly genres = computed(() =>
    [...new Set(this.movies().map((movie) => movie.genre))].sort(),
  );
  protected readonly visibleMovies = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const genre = this.selectedGenre();

    return this.movies().filter(
      (movie) =>
        (genre === 'All' || movie.genre === genre) &&
        movie.name.toLowerCase().includes(term),
    );
  });
  protected readonly highRatedMovies = computed(() =>
    this.movies().filter((movie) => movie.rating > 8),
  );
  protected readonly popularMovies = computed(() =>
    this.movies().filter((movie) => movie.bookedSeats > 50),
  );
  protected readonly highestTicketPriceMovie = computed(() =>
    this.movies().reduce<Movie | null>(
      (highest, movie) =>
        highest === null || movie.ticketPrice > highest.ticketPrice ? movie : highest,
      null,
    ),
  );
  protected readonly maximumAvailableSeatsMovie = computed(() =>
    this.movies().reduce<Movie | null>(
      (highest, movie) =>
        highest === null || movie.availableSeats > highest.availableSeats ? movie : highest,
      null,
    ),
  );
  protected readonly selectedGenreRevenue = computed(() =>
    this.movies()
      .filter(
        (movie) =>
          this.selectedGenre() === 'All' || movie.genre === this.selectedGenre(),
      )
      .reduce((total, movie) => total + movie.bookedSeats * movie.ticketPrice, 0),
  );

  protected newMovie: Omit<Movie, 'id'> = this.emptyMovie();

  protected updateSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected updateGenre(event: Event): void {
    this.selectedGenre.set((event.target as HTMLSelectElement).value);
  }

  protected bookMovie(id: number): void {
    this.movies.update((movies) =>
      movies.map((movie) =>
        movie.id === id && movie.availableSeats > 0
          ? {
              ...movie,
              bookedSeats: movie.bookedSeats + 1,
              availableSeats: movie.availableSeats - 1,
            }
          : movie,
      ),
    );
  }

  protected addMovie(): void {
    const movie = this.newMovie;
    if (
      !movie.name.trim() ||
      !movie.genre.trim() ||
      movie.rating < 0 ||
      movie.rating > 10 ||
      movie.ticketPrice < 0 ||
      movie.bookedSeats < 0 ||
      movie.availableSeats < 0
    ) {
      return;
    }

    const nextId = Math.max(0, ...this.movies().map((item) => item.id)) + 1;
    this.movies.update((movies) => [
      ...movies,
      {
        ...movie,
        id: nextId,
        name: movie.name.trim(),
        genre: movie.genre.trim(),
      },
    ]);
    this.newMovie = this.emptyMovie();
  }

  protected removeMovie(id: number): void {
    const removedMovie = this.movies().find((movie) => movie.id === id);
    this.movies.update((movies) => movies.filter((movie) => movie.id !== id));

    if (
      removedMovie &&
      this.selectedGenre() === removedMovie.genre &&
      !this.movies().some((movie) => movie.genre === removedMovie.genre)
    ) {
      this.selectedGenre.set('All');
    }
  }

  private emptyMovie(): Omit<Movie, 'id'> {
    return {
      name: '',
      genre: '',
      rating: 0,
      ticketPrice: 0,
      bookedSeats: 0,
      availableSeats: 0,
    };
  }
}
