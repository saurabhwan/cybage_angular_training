import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the dashboard heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Movie Booking & Revenue',
    );
  });

  it('should update booked and available seats after a booking', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const firstRow = fixture.nativeElement.querySelector(
      'tbody tr',
    ) as HTMLTableRowElement;
    const bookButton = firstRow.querySelector(
      '.book-button',
    ) as HTMLButtonElement;
    bookButton.click();
    fixture.detectChanges();

    const cells = firstRow.querySelectorAll('td');
    expect(cells[4].textContent).toContain('69');
    expect(cells[5].textContent).toContain('31');
  });
});
