import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  template: `
    <section class="contact surface">
      <p class="eyebrow">Contact us</p>
      <h1 class="page-heading">We'd love to hear from you.</h1>
      <p class="contact-intro">
        Questions about a movie or one of its show times? Get in touch with the CineScope team.
      </p>
      <div class="contact-card">
        <span class="contact-icon" aria-hidden="true">@</span>
        <div>
          <strong>Email</strong>
          <a href="mailto:hello@cinescope.example">hello&#64;cinescope.example</a>
        </div>
      </div>
      <p class="contact-note">Our local demo does not process ticket bookings or payments.</p>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .contact {
      max-width: 760px;
      margin: 1.5rem auto;
      padding: clamp(1.5rem, 5vw, 3.5rem);
    }
    .contact-intro {
      max-width: 570px;
      color: var(--muted);
      font-size: 1.05rem;
      line-height: 1.7;
    }
    .contact-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      max-width: 360px;
      margin-top: 1.8rem;
      padding: 1rem;
      border: 1px solid var(--border);
      border-radius: 14px;
    }
    .contact-icon {
      display: grid;
      width: 42px;
      height: 42px;
      place-items: center;
      border-radius: 13px;
      background: var(--brand-soft);
      color: var(--brand-dark);
      font-size: 1.2rem;
      font-weight: 800;
    }
    .contact-card div {
      display: grid;
      gap: 0.25rem;
    }
    .contact-card strong {
      font-size: 0.8rem;
    }
    .contact-card a {
      color: var(--brand-dark);
      font-size: 0.92rem;
      font-weight: 600;
      text-decoration: none;
    }
    .contact-card a:hover {
      text-decoration: underline;
    }
    .contact-note {
      margin: 1.5rem 0 0;
      color: var(--muted);
      font-size: 0.86rem;
    }
  `,
})
export class ContactComponent {}
