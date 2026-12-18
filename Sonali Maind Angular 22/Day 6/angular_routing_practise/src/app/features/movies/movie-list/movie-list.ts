import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MovieService } from '../../../core/services/movie.service';

type SortBy = '' | 'rating' | 'name';
type FilterKey = 'genre' | 'language' | 'sortBy';

@Component({
  selector: 'app-movie-list',
  imports: [RouterLink],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieListComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly movieService = inject(MovieService);
  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });
  protected readonly currentQueryParams = toSignal(this.route.queryParams, {
    initialValue: this.route.snapshot.queryParams,
  });

  protected readonly movies = this.movieService.movies;
  protected readonly genres = computed(() =>
    [...new Set(this.movies().map((movie) => movie.genre))].sort(),
  );
  protected readonly languages = computed(() =>
    [...new Set(this.movies().map((movie) => movie.language))].sort(),
  );

  protected readonly filters = computed(() => {
    const params = this.queryParams();
    const sortBy = params.get('sortBy');

    return {
      genre: params.get('genre') ?? '',
      language: params.get('language') ?? '',
      sortBy: sortBy === 'rating' || sortBy === 'name' ? sortBy : '',
    };
  });

  protected readonly visibleMovies = computed(() => {
    const { genre, language, sortBy } = this.filters();
    const filtered = this.movies().filter(
      (movie) => (!genre || movie.genre === genre) && (!language || movie.language === language),
    );

    if (sortBy === 'rating') {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === 'name') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  });

  protected readonly criteriaText = computed(() => {
    const { genre, language, sortBy } = this.filters();
    const criteria: string[] = [];

    if (genre) criteria.push(`Genre: ${genre}`);
    if (language) criteria.push(`Language: ${language}`);
    if (sortBy) criteria.push(`Sorted by: ${sortBy === 'rating' ? 'Rating' : 'Movie name'}`);

    return criteria.length ? criteria.join(' · ') : 'Showing all movies';
  });

  protected updateFilter(filter: FilterKey, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { [filter]: value || null },
      queryParamsHandling: 'merge',
    });
  }

  protected clearFilters(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { genre: null, language: null, sortBy: null },
      queryParamsHandling: 'merge',
    });
  }
}
