import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the movie registration form', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Movie registration');
    expect(compiled.querySelectorAll('input, select')).toHaveLength(9);
  });

  it('should reject an invalid movie and save a valid one with a generated ID', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.saveMovie(new Event('submit'));
    expect(app.movies()).toHaveLength(0);

    app.movieModel.set({
      movieName: 'AB',
      directorName: 'Alex Rivera',
      genre: 'Drama',
      language: 'English',
      releaseYear: 1899,
      rating: 11,
      ticketPrice: 0,
      duration: 29,
      availableSeats: 0,
    });
    app.saveMovie(new Event('submit'));

    expect(app.movieForm.movieName().invalid()).toBe(true);
    expect(app.movieForm.releaseYear().invalid()).toBe(true);
    expect(app.movieForm.rating().invalid()).toBe(true);
    expect(app.movieForm.ticketPrice().invalid()).toBe(true);
    expect(app.movieForm.duration().invalid()).toBe(true);
    expect(app.movieForm.availableSeats().invalid()).toBe(true);
    expect(app.movies()).toHaveLength(0);

    app.movieModel.set({
      movieName: 'Signal City',
      directorName: 'Alex Rivera',
      genre: 'Drama',
      language: 'English',
      releaseYear: 2024,
      rating: 8.5,
      ticketPrice: 12.5,
      duration: 120,
      availableSeats: 150,
    });

    app.saveMovie(new Event('submit'));

    expect(app.movies()).toHaveLength(1);
    expect(app.movies()[0].movieId).toBe(1);
    expect(app.movieModel().movieName).toBe('');
  });
});
