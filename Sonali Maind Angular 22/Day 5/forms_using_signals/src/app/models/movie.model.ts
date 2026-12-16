export interface MovieModel {
  movieName: string;
  directorName: string;
  genre: string;
  language: string;
  releaseYear: number | null;
  rating: number | null;
  ticketPrice: number | null;
  duration: number | null;
  availableSeats: number | null;
}

export interface Movie extends MovieModel {
  movieId: number;
}

export function createEmptyMovie(): MovieModel {
  return {
    movieName: '',
    directorName: '',
    genre: '',
    language: '',
    releaseYear: null,
    rating: null,
    ticketPrice: null,
    duration: null,
    availableSeats: null,
  };
}
