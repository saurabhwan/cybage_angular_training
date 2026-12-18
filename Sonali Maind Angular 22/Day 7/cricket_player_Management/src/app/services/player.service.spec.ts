import { TestBed } from '@angular/core/testing';
import { PlayerService } from './player.service';

describe('PlayerService', () => {
  let service: PlayerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlayerService);
  });

  it('should add players with unique IDs to the readonly player list', () => {
    const players = service.getAllPlayers();

    service.addPlayer({
      playerName: 'Asha Patel',
      country: 'India',
      role: 'Batter',
      battingStyle: 'Right-hand',
      totalRuns: 1200,
      totalWickets: 4,
      jerseyNumber: 18,
    });
    service.addPlayer({
      playerName: 'Mia Jones',
      country: 'Australia',
      role: 'Bowler',
      battingStyle: 'Left-hand',
      totalRuns: 250,
      totalWickets: 42,
      jerseyNumber: 7,
    });

    expect(players().map((player) => player.playerId)).toEqual([1, 2]);
  });

  it('should delete only the player with the given ID', () => {
    service.addPlayer({
      playerName: 'Asha Patel',
      country: 'India',
      role: 'Batter',
      battingStyle: 'Right-hand',
      totalRuns: 1200,
      totalWickets: 4,
      jerseyNumber: 18,
    });
    service.addPlayer({
      playerName: 'Mia Jones',
      country: 'Australia',
      role: 'Bowler',
      battingStyle: 'Left-hand',
      totalRuns: 250,
      totalWickets: 42,
      jerseyNumber: 7,
    });

    service.deletePlayerById(1);

    expect(service.players().map((player) => player.playerName)).toEqual(['Mia Jones']);
  });
});
