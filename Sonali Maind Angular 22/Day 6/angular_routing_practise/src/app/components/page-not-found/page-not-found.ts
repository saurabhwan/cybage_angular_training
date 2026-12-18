import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-not-found',
  imports: [RouterLink],
  template: `
    <section class="not-found surface">
      <p class="error-code">404</p>
      <p class="eyebrow">Page not found</p>
      <h1 class="page-heading">This page is off the screen.</h1>
      <p>The address may be incorrect, or the page may have moved.</p>
      <a class="button-link" routerLink="/movies">Return to the movie catalogue</a>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .not-found {
      max-width: 700px;
      margin: 2rem auto;
      padding: clamp(1.5rem, 5vw, 3.5rem);
      text-align: center;
    }
    .error-code {
      margin: 0;
      color: var(--brand-soft);
      font-family: Manrope, 'Segoe UI', sans-serif;
      font-size: clamp(5rem, 18vw, 9rem);
      font-weight: 800;
      letter-spacing: -0.1em;
      line-height: 0.9;
    }
    .not-found .eyebrow {
      margin-top: 1rem;
    }
    .not-found > p:not(.eyebrow):not(.error-code) {
      margin: 1rem 0 1.5rem;
      color: var(--muted);
    }
  `,
})
export class PageNotFoundComponent {}
