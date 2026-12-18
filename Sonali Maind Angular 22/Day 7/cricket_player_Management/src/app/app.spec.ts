import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PlayerService } from './services/player.service';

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

  it('should render the player management page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Cricket Player Management');
    expect(compiled.querySelector('form')).toBeTruthy();
  });

  it('should show validation messages and not add an empty player', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    root
      .querySelector('form')
      ?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(root.querySelectorAll('tbody tr').length).toBe(0);
    expect(root.textContent).toContain('Player name is required.');
  });

  it('should add a valid player and remove it from the table', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const setValue = (selector: string, value: string): void => {
      const field = root.querySelector(selector) as HTMLInputElement | HTMLSelectElement;
      field.value = value;
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
    };

    setValue('#player-name', 'Alex Smith');
    setValue('#country', 'India');
    setValue('#role', 'Batter');
    setValue('#batting-style', 'Right-hand');
    setValue('#total-runs', '0');
    setValue('#total-wickets', '0');
    setValue('#jersey-number', '18');

    expect(fixture.componentInstance.formModel()).toEqual({
      playerName: 'Alex Smith',
      country: 'India',
      role: 'Batter',
      battingStyle: 'Right-hand',
      totalRuns: 0,
      totalWickets: 0,
      jerseyNumber: 18,
    });

    root
      .querySelector('form')
      ?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(root.querySelector('tbody')?.textContent).toContain('Alex Smith');
    expect(root.querySelectorAll('tbody tr').length).toBe(1);

    (root.querySelector('.delete-button') as HTMLButtonElement).click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(root.querySelector('tbody')).toBeNull();
    expect(root.textContent).toContain('No players have been registered yet.');
  });

  it('should filter by name and country and update the summary totals', async () => {
    const fixture = TestBed.createComponent(App);
    const playerService = TestBed.inject(PlayerService);
    playerService.addPlayer({
      playerName: 'Asha Patel',
      country: 'India',
      role: 'Batter',
      battingStyle: 'Right-hand',
      totalRuns: 100,
      totalWickets: 4,
      jerseyNumber: 18,
    });
    playerService.addPlayer({
      playerName: 'Ravi Singh',
      country: 'India',
      role: 'Bowler',
      battingStyle: 'Left-hand',
      totalRuns: 200,
      totalWickets: 30,
      jerseyNumber: 7,
    });
    playerService.addPlayer({
      playerName: 'Mia Jones',
      country: 'Australia',
      role: 'All-rounder',
      battingStyle: 'Right-hand',
      totalRuns: 300,
      totalWickets: 12,
      jerseyNumber: 5,
    });

    fixture.detectChanges();
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('.summary')?.textContent).toContain('Total players: 3');
    expect(root.querySelector('.summary')?.textContent).toContain('Combined runs: 600');

    const countryFilter = root.querySelector('#country-filter') as HTMLSelectElement;
    countryFilter.value = 'India';
    countryFilter.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(root.querySelectorAll('tbody tr').length).toBe(2);

    const search = root.querySelector('#player-search') as HTMLInputElement;
    search.value = 'asha';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(root.querySelectorAll('tbody tr').length).toBe(1);
    expect(root.querySelector('tbody')?.textContent).toContain('Asha Patel');
  });

  it('should prevent registering a jersey number already in use', async () => {
    const fixture = TestBed.createComponent(App);
    const playerService = TestBed.inject(PlayerService);
    playerService.addPlayer({
      playerName: 'Asha Patel',
      country: 'India',
      role: 'Batter',
      battingStyle: 'Right-hand',
      totalRuns: 100,
      totalWickets: 4,
      jerseyNumber: 18,
    });
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.componentInstance.formModel.set({
      playerName: 'Ravi Singh',
      country: 'India',
      role: 'Bowler',
      battingStyle: 'Left-hand',
      totalRuns: 200,
      totalWickets: 30,
      jerseyNumber: 18,
    });
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(playerService.players().length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('This jersey number is already in use.');
  });
});
