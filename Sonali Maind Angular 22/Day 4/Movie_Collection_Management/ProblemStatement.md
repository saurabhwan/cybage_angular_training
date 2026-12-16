# Movie Collection Management System

Develop an Angular application called **Movie Collection Management
System** that allows users to add movies to a collection and view the
available movies.

The application must use **Angular Signals** for state management and
**Reactive Forms** for accepting movie details.

## Part A: Create the Movie Model

Create a `Movie` interface with the following properties:

  Property        Data type
  --------------- -----------
  `movieId`       `number`
  `movieName`     `string`
  `director`      `string`
  `genre`         `string`
  `releaseYear`   `number`
  `rating`        `number`
  `available`     `boolean`

## Part B: Implement Movie Service Using Signals

Create a `MovieService` that manages the movie collection.

### Requirements

-   Maintain the movie collection using a **Writable Signal**.
-   Initialize the signal with at least three sample movies.
-   Expose only a **Readonly Signal** to consumer components.
-   Do not expose the Writable Signal directly to components.
-   Components must not directly modify the movie collection. All
    modifications must happen through service methods.
-   Implement an `addMovie()` method to add new movies.
-   Implement a `removeMovie()` method to remove movies based on movie
    ID.
-   Implement a `getMoviesByGenre()` method to retrieve movies belonging
    to a particular genre.

## Part C: Create Movie Registration Component

Create a component called `AddMovieComponent`.

Use **Angular Reactive Forms** to accept the following information:

-   Movie Name
-   Director
-   Genre
-   Release Year
-   Rating
-   Availability

### Form Validation Requirements

  Field          Validation
  -------------- --------------------------------
  Movie Name     Required, minimum 3 characters
  Director       Required
  Genre          Required
  Release Year   Required, valid year
  Rating         Required, between 1 and 10
  Availability   Required boolean selection

### On Clicking the Submit Button

1.  Validate the form.
2.  If the form is valid, create a `Movie` object.
3.  Call the `addMovie()` method of `MovieService`.
4.  Reset the form after successful submission.
5.  The movie collection should automatically update.

## Part D: Create Movie List Component

Create another component called `MovieListComponent`.

### Requirements

-   Inject `MovieService`.
-   Access the readonly movie collection signal.
-   Display all movies in a table.
-   Display the following movie details:
    -   Movie name
    -   Director
    -   Genre
    -   Release year
    -   Rating
-   Provide a **Delete** button for each movie.
-   On clicking **Delete**, call the service's `removeMovie()` method.

## Part E: Additional Logical Requirements

Ask learners to implement these additional functionalities.

These are excellent opportunities to introduce `computed()` signals.

-   Display the number of available movies.
-   Filter movies based on genre.
-   Display the average movie rating.
-   Display the total number of movies.

The UI should automatically reflect changes without manually refreshing
the page.
