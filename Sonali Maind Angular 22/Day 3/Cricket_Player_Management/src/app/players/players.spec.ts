import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Players } from './players';

describe('Players', () => {
  let component: Players;
  let fixture: ComponentFixture<Players>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Players],
    }).compileComponents();

    fixture = TestBed.createComponent(Players);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates performance category for all run thresholds', () => {
    component.totalRuns.set(499);
    expect(component.performanceCategory()).toBe('Beginner');

    component.totalRuns.set(500);
    expect(component.performanceCategory()).toBe('Average');

    component.totalRuns.set(1000);
    expect(component.performanceCategory()).toBe('Average');

    component.totalRuns.set(1001);
    expect(component.performanceCategory()).toBe('Good');

    component.totalRuns.set(3000);
    expect(component.performanceCategory()).toBe('Good');

    component.totalRuns.set(3001);
    expect(component.performanceCategory()).toBe('Excellent');
  });

  it('calculates strike rate from runs and balls faced', () => {
    component.runs.set(100);
    component.ballsFaced.set(50);
    expect(component.strikeRate()).toBe(200);

    component.ballsFaced.set(0);
    expect(component.strikeRate()).toBe(0);
  });

  it('selects another player when the selected player is deleted', () => {
    const players = component.playerManagementService.getPlayers()();
    const selected = component.selectedPlayer();

    expect(selected).toBe(players[0]);

    component.playerManagementService.deletePlayer(players[0]);

    expect(component.selectedPlayer()).toBe(players[1]);
  });

  it('handles an empty player list gracefully', () => {
    const players = [...component.playerManagementService.getPlayers()()];

    players.forEach(player => component.playerManagementService.deletePlayer(player));

    expect(component.selectedPlayer()).toBeNull();
  });

  it('selects a player when its row is clicked', () => {
    const players = component.playerManagementService.getPlayers()();
    const rows = fixture.nativeElement.querySelectorAll('tbody tr') as NodeListOf<HTMLTableRowElement>;

    rows[1].click();

    expect(component.selectedPlayer()).toBe(players[1]);
  });

  it('does not select a row when its delete button is clicked', () => {
    const players = component.playerManagementService.getPlayers()();
    const rows = fixture.nativeElement.querySelectorAll('tbody tr') as NodeListOf<HTMLTableRowElement>;
    const deleteButton = rows[1].querySelector('button') as HTMLButtonElement;

    deleteButton.click();

    expect(component.selectedPlayer()).toBe(players[0]);
    expect(component.playerManagementService.getPlayers()()).not.toContain(players[1]);
  });
});
