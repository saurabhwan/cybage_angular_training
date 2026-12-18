export interface Movie {
  id: number;
  name: string;
  genre: string;
  language: string;
  durationMinutes: number;
  rating: number;
  synopsis: string;
  cast: readonly string[];
  showTimes: readonly string[];
}
