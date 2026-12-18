import { Routes } from '@angular/router';
import { AboutComponent } from './components/about/about';
import { ContactComponent } from './components/contact/contact';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found';
import { CastComponent } from './features/movies/cast/cast';
import { DeleteConfirmationComponent } from './features/movies/delete-confirmation/delete-confirmation';
import { MovieDetailsComponent } from './features/movies/movie-details/movie-details';
import { MovieListComponent } from './features/movies/movie-list/movie-list';
import { OverviewComponent } from './features/movies/overview/overview';
import { ReviewsComponent } from './features/movies/reviews/reviews';
import { ShowTimingsComponent } from './features/movies/show-timings/show-timings';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'movies' },
  { path: 'movies', component: MovieListComponent, title: 'Movie Catalogue' },
  {
    path: 'movies/:id/delete',
    component: DeleteConfirmationComponent,
    title: 'Confirm Movie Deletion',
  },
  {
    path: 'movies/:id',
    component: MovieDetailsComponent,
    title: 'Movie Details',
    children: [
      { path: '', component: OverviewComponent, title: 'Movie Details' },
      { path: 'cast', component: CastComponent, title: 'Movie Cast' },
      { path: 'reviews', component: ReviewsComponent, title: 'Movie Reviews' },
      { path: 'shows', component: ShowTimingsComponent, title: 'Show Timings' },
    ],
  },
  { path: 'about', component: AboutComponent, title: 'About Us' },
  { path: 'contact', component: ContactComponent, title: 'Contact Us' },
  { path: '**', component: PageNotFoundComponent, title: 'Page Not Found' },
];
