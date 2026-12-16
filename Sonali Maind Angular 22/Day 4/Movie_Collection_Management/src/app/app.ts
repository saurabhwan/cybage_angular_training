import { Component } from '@angular/core';
import { AddMovieComponent } from './components/add-movie/add-movie';
import { MovieListComponent } from './components/movie-list/movie-list';

@Component({
  imports: [AddMovieComponent, MovieListComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
