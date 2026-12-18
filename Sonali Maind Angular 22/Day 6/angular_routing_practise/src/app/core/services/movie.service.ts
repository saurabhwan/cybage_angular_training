import { Injectable, signal } from '@angular/core';
import { Movie } from '../../models/movie.model';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private readonly movieData = signal<readonly Movie[]>([
    {
      id: 101,
      name: 'The Last Signal',
      genre: 'Sci-Fi',
      language: 'English',
      durationMinutes: 136,
      rating: 8.7,
      synopsis:
        'A radio astronomer discovers a repeating signal that may be humanity’s only warning about an approaching cosmic event.',
      cast: ['Maya Brooks', 'Daniel Cho', 'Ravi Patel'],
      showTimes: ['10:15 AM', '1:30 PM', '5:45 PM', '9:00 PM'],
    },
    {
      id: 102,
      name: 'Monsoon Letters',
      genre: 'Drama',
      language: 'Hindi',
      durationMinutes: 128,
      rating: 8.3,
      synopsis:
        'Two strangers begin exchanging letters during a monsoon and slowly uncover the story that connects their families.',
      cast: ['Aarav Mehta', 'Nisha Rao', 'Kabir Anand'],
      showTimes: ['11:00 AM', '2:20 PM', '6:10 PM', '9:25 PM'],
    },
    {
      id: 103,
      name: 'Midnight Runway',
      genre: 'Action',
      language: 'English',
      durationMinutes: 114,
      rating: 7.9,
      synopsis:
        'An airport security team has one night to stop a carefully planned heist before the final flight takes off.',
      cast: ['Jordan Lee', 'Elena Cruz', 'Marcus Reed'],
      showTimes: ['9:45 AM', '12:50 PM', '4:15 PM', '8:30 PM'],
    },
    {
      id: 104,
      name: 'Paper Kingdom',
      genre: 'Animation',
      language: 'Japanese',
      durationMinutes: 102,
      rating: 8.5,
      synopsis:
        'A curious young cartographer enters a hand-drawn world and must restore its missing colours to find her way home.',
      cast: ['Yui Tanaka', 'Haruto Sato', 'Mei Watanabe'],
      showTimes: ['10:30 AM', '1:00 PM', '3:40 PM', '7:15 PM'],
    },
    {
      id: 105,
      name: 'The Quiet Witness',
      genre: 'Thriller',
      language: 'English',
      durationMinutes: 121,
      rating: 8.1,
      synopsis:
        'A photojournalist becomes the sole witness to a crime and must decide whom to trust with the evidence.',
      cast: ['Amara King', 'Noah Bennett', 'Sofia Grant'],
      showTimes: ['10:00 AM', '1:10 PM', '5:20 PM', '8:50 PM'],
    },
    {
      id: 106,
      name: 'Coastal Kitchen',
      genre: 'Comedy',
      language: 'Tamil',
      durationMinutes: 109,
      rating: 7.8,
      synopsis:
        'Three siblings return to their seaside hometown to save the family restaurant and rediscover what brought them together.',
      cast: ['Ananya Iyer', 'Karthik Dev', 'Vikram Selvan'],
      showTimes: ['9:30 AM', '12:40 PM', '4:00 PM', '7:30 PM'],
    },
  ]);
  readonly movies = this.movieData.asReadonly();

  getMovies(): readonly Movie[] {
    return this.movies();
  }

  getMovieById(id: number): Movie | undefined {
    return this.movies().find((movie) => movie.id === id);
  }

  deleteMovie(id: number): boolean {
    const movies = this.movies();
    if (!movies.some((movie) => movie.id === id)) {
      return false;
    }

    this.movieData.set(movies.filter((movie) => movie.id !== id));
    return true;
  }
}
