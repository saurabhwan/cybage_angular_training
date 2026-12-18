# CineScope — Online Movie Booking

A standalone Angular 22 application demonstrating Angular Router through a small movie catalogue. The app uses local mock data and covers the routes and behaviours in the **Angular Routing Hands-on Assessment**.

## Features

- Shared responsive navigation with active route states.
- Six sample movies served by `MovieService`.
- Movie detail pages with Overview, Cast, Reviews, and Show Timings child routes.
- Movie deletion through a dedicated confirmation page; movies remain until deletion is confirmed.
- Genre, language, and sort filters reflected in URL query parameters.
- Invalid movie and unknown page states.
- Browser titles configured for catalogue, movie sections, About, Contact, and not-found routes.

## Routes

| URL                   | Page                               | Browser title          |
| --------------------- | ---------------------------------- | ---------------------- |
| `/`                   | Redirects to `/movies`             | Movie Catalogue        |
| `/movies`             | Movie catalogue and filters        | Movie Catalogue        |
| `/movies/:id/delete`  | Confirm removal of a movie         | Confirm Movie Deletion |
| `/movies/:id`         | Movie details, Overview by default | Movie Details          |
| `/movies/:id/cast`    | Cast                               | Movie Cast             |
| `/movies/:id/reviews` | Reviews                            | Movie Reviews          |
| `/movies/:id/shows`   | Show timings                       | Show Timings           |
| `/about`              | About CineScope                    | About Us               |
| `/contact`            | Contact information                | Contact Us             |
| `**`                  | Page not found                     | Page Not Found         |

Movie IDs in the sample catalogue are `101` through `106`. For example, `/movies/101/cast` opens the cast section for movie 101.

## Filtering the catalogue

Genre, language, and sort criteria are stored in the URL. The controls read and update Angular Router query parameters, so filtered views can be bookmarked or opened directly:

```text
/movies?genre=Action&language=English&sortBy=rating
```

Changing one filter merges it with the other selected criteria. **Clear filters** removes these filter parameters.

## Project structure

```text
src/app/
├── components/
│   ├── about/
│   ├── contact/
│   ├── navbar/
│   └── page-not-found/
├── core/services/
│   └── movie.service.ts
├── features/movies/
│   ├── cast/
│   ├── delete-confirmation/
│   ├── movie-details/
│   ├── movie-list/
│   ├── overview/
│   ├── reviews/
│   ├── show-timings/
│   └── movie-route-id.ts
├── models/
│   └── movie.model.ts
├── app.config.ts
├── app.routes.ts
└── app.ts
```

`MovieDetailsComponent` owns the nested outlet and section navigation. Its route parameter is observed rather than read only from a snapshot, so the movie ID updates when navigating between IDs while staying on the same child route.

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm start
```

Open `http://localhost:4200/`. Direct navigation and refresh are supported by the Angular development server.

Build the production app:

```bash
npm run build
```

Run unit tests:

```bash
npm test
```

## Assessment routing notes

- The root redirect uses `pathMatch: 'full'`.
- Static `/movies` is registered before `/movies/:id`; About and Contact are explicit routes before the wildcard.
- `RouterLinkActive` highlights the Movies item after `/` redirects to `/movies`.
- Movie detail sections are children of `/movies/:id`; the empty child path displays Overview.
- `/movies/:id/delete` is a separate confirmation page registered before the general movie detail route. The movie service removes a movie only after the user confirms; cancel returns to the catalogue without changing the list.
- Each child reads the current ID from its parent route's `paramMap`, which also handles navigation such as `/movies/101/cast` to `/movies/102/cast`.
- Query parameters are read reactively and updated with `Router.navigate` and `queryParamsHandling: 'merge'`.
- Deletions update the in-memory mock catalogue and reset to the sample data after a full browser reload; no persistence backend is configured.
