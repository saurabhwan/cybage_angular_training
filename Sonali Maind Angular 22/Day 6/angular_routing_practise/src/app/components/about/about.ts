import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section class="about surface">
      <p class="eyebrow">About CineScope</p>
      <h1 class="page-heading">Stories are better on the big screen.</h1>
      <p>
        CineScope makes it easy to discover films, compare show information, and find the story you
        want to spend an evening with. Browse our curated catalogue and explore each movie's
        overview, cast, reviews, and available show timings.
      </p>
      <p>
        This demo uses local sample data to demonstrate Angular routing and navigation. No account
        or booking is required.
      </p>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .about {
      max-width: 760px;
      margin: 1.5rem auto;
      padding: clamp(1.5rem, 5vw, 3.5rem);
    }
    .about > p:not(.eyebrow) {
      max-width: 650px;
      color: var(--muted);
      font-size: 1.05rem;
      line-height: 1.8;
    }
    .about > p:last-child {
      margin-bottom: 0;
    }
  `,
})
export class AboutComponent {}
