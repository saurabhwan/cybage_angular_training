import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { movieIdFromRoute } from '../movie-route-id';

@Component({
  selector: 'app-movie-reviews',
  template: `
    <p class="eyebrow">Reviews · Movie ID {{ movieId() }}</p>
    <h2>Audience notes</h2>
    <div class="review">
      <div class="review-heading">
        <strong>Priya S.</strong>
        <span aria-label="5 out of 5 stars">★★★★★</span>
      </div>
      <p>A memorable story, beautifully brought to life. A great choice for a movie night.</p>
    </div>
    <div class="review">
      <div class="review-heading">
        <strong>Alex M.</strong>
        <span aria-label="4 out of 5 stars">★★★★☆</span>
      </div>
      <p>Strong performances and a lovely pace. I would happily recommend it.</p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0.3rem 0 1rem;
      font-size: 1.2rem;
    }
    .review {
      padding: 1rem 0;
      border-top: 1px solid var(--border);
    }
    .review-heading {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }
    .review-heading span {
      color: #b57609;
      letter-spacing: 0.08em;
    }
    .review p {
      margin: 0.45rem 0 0;
      color: var(--muted);
      line-height: 1.6;
    }
  `,
})
export class ReviewsComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly movieId = movieIdFromRoute(this.route);
}
