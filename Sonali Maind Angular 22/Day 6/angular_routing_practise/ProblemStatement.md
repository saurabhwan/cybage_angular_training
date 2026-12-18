# Angular Routing --- Hands-on Assessment

## Problem Statement: Online Movie Booking Application

### 1. Business Scenario

Develop an Angular application for an **Online Movie Booking System**.
The application should allow users to browse movies, view movie details,
check show timings, and explore booking information.

Implement the complete application routing structure using Angular
Router.

------------------------------------------------------------------------

## 2. Functional Requirements

### 2.1 Application Routing

Configure the following routes:

  URL             Component / Behaviour
  --------------- -------------------------
  `/`             Redirect to `/movies`
  `/movies`       `MovieListComponent`
  `/movies/:id`   `MovieDetailsComponent`
  `/about`        `AboutComponent`
  `/contact`      `ContactComponent`
  `**`            `PageNotFoundComponent`

### 2.2 Navigation Menu

Create a navigation menu containing the following items:

-   Home
-   Movies
-   About Us
-   Contact Us

**Requirements:**

-   Use `RouterLink` for navigation.
-   Use `RouterLinkActive` to highlight the active menu item.
-   Handle exact matching appropriately.
-   Ensure that redirect navigation highlights the correct menu item.

### 2.3 Dynamic Routing

Display a list of at least **five movies**. Each movie must contain:

-   Movie ID
-   Movie Name
-   Genre
-   Language
-   Duration
-   Rating

When the user clicks **View Details**, navigate to a URL such as:

-   `/movies/101`
-   `/movies/102`
-   `/movies/103`

**Requirements:**

-   Configure dynamic routing using the `:id` route parameter.
-   Use `ActivatedRoute` to retrieve the movie ID.
-   Display the corresponding movie details.
-   Handle an invalid movie ID appropriately.

### 2.4 Query Parameters

On the Movie List page, provide filtering options for:

-   Genre
-   Language
-   Sort By:
    -   Rating
    -   Movie Name

Example URL:

`/movies?genre=Action&language=English&sortBy=rating`

**Requirements:**

-   Pass query parameters using `queryParams`.
-   Retrieve values using `ActivatedRoute`.
-   Display the selected filter criteria.
-   Support changing filters without manually constructing the URL.
-   Preserve existing query parameters when appropriate.

### 2.5 Child Routing

The Movie Details page must contain the following sections:

-   Overview
-   Cast
-   Reviews
-   Show Timings

Configure the following nested routes:

  URL                     Child section
  ----------------------- ---------------
  `/movies/:id`           Overview
  `/movies/:id/cast`      Cast
  `/movies/:id/reviews`   Reviews
  `/movies/:id/shows`     Show Timings

**Requirements:**

-   Create `MovieDetailsComponent` as the parent component.
-   Configure all four sections as child routes.
-   Add a `router-outlet` inside the parent component.
-   Use `RouterLink` to navigate between the child routes.
-   Highlight the currently selected child menu.
-   Display the selected movie ID in the child components.

### 2.6 Route Titles

Configure appropriate browser titles for every route.

  URL                     Browser Title
  ----------------------- -----------------
  `/movies`               Movie Catalogue
  `/movies/101`           Movie Details
  `/movies/101/cast`      Movie Cast
  `/movies/101/reviews`   Movie Reviews
  `/movies/101/shows`     Show Timings

------------------------------------------------------------------------

## 3. Expected Routing Architecture

The application should follow this routing hierarchy:

``` text
Application
│
├── /                         → Redirect to /movies
│
├── /movies                   → MovieListComponent
│
│   └── /movies/:id           → MovieDetailsComponent (parent)
│       │
│       ├── /                 → OverviewComponent
│       ├── /cast             → CastComponent
│       ├── /reviews          → ReviewsComponent
│       └── /shows            → ShowTimingsComponent
│
├── /about                    → AboutComponent
│
├── /contact                  → ContactComponent
│
└── **                        → PageNotFoundComponent
```

------------------------------------------------------------------------

## 4. Additional Challenge Questions

After implementing the application, consider and be prepared to explain
the following:

1.  When navigating from `/movies/101/cast` to `/movies/102/cast`, how
    can you ensure the selected movie ID is updated?
2.  What is the difference between `route.snapshot.paramMap` and
    subscribing to `route.paramMap`?
3.  What happens if you configure `:id` before a static child route such
    as `featured`?
4.  How can you preserve query parameters while navigating between
    pages?
5.  What happens when the user directly enters `/movies/101/reviews` in
    the browser?

------------------------------------------------------------------------

## 5. Assessment Evaluation Criteria

  Evaluation Area                             Marks
  ---------------------------------------- --------
  Route configuration and redirects               5
  `RouterLink` and `RouterLinkActive`             5
  Dynamic routing and `ActivatedRoute`           10
  Query parameters                               10
  Child routes and nested `RouterOutlet`         10
  Route titles                                    5
  **Total**                                  **45**

------------------------------------------------------------------------

## 6. Completion Expectations

The application is expected to demonstrate the routing concepts listed
above through a working Online Movie Booking interface. All specified
routes, navigation behaviours, dynamic route parameters, query-parameter
filtering, nested child routes, and browser titles should be implemented
and verified.
