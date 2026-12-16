import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

function validYear(control: AbstractControl): ValidationErrors | null {
  const value = control.value as number | null;
  if (value === null || value === undefined) {
    return null;
  }

  const currentYear = new Date().getFullYear();
  return Number.isInteger(value) && value >= 1888 && value <= currentYear
    ? null
    : { validYear: true };
}

@Component({
  selector: 'app-add-movie',
  imports: [ReactiveFormsModule],
  templateUrl: './add-movie.html',
  styleUrl: './add-movie.css',
})
export class AddMovieComponent {
  private readonly movieService = inject(MovieService);
  readonly currentYear = new Date().getFullYear();

  readonly movieForm = new FormGroup({
    movieName: new FormControl<string | null>(null, [
      Validators.required,
      Validators.minLength(3),
    ]),
    director: new FormControl<string | null>(null, Validators.required),
    genre: new FormControl<string | null>(null, Validators.required),
    releaseYear: new FormControl<number | null>(null, [
      Validators.required,
      validYear,
    ]),
    rating: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(10),
    ]),
    available: new FormControl<boolean | null>(null, Validators.required),
  });

  submitted = false;

  onSubmit(): void {
    this.submitted = true;
    this.movieForm.markAllAsTouched();

    if (this.movieForm.invalid) {
      return;
    }

    const formValue = this.movieForm.getRawValue();
    const {
      movieName,
      director,
      genre,
      releaseYear,
      rating,
      available,
    } = formValue;

    if (
      movieName === null ||
      director === null ||
      genre === null ||
      releaseYear === null ||
      rating === null ||
      available === null
    ) {
      return;
    }

    const movie: Movie = {
      movieId: Date.now(),
      movieName,
      director,
      genre,
      releaseYear,
      rating,
      available,
    };

    this.movieService.addMovie(movie);
    this.movieForm.reset();
    this.submitted = false;
  }

  isInvalid(controlName: keyof typeof this.movieForm.controls): boolean {
    const control = this.movieForm.controls[controlName];
    return control.invalid && (control.touched || this.submitted);
  }
}
