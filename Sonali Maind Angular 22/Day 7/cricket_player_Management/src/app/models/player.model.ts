export interface Player {
  playerId: number;
  playerName: string;
  country: string;
  role: string;
  battingStyle: string;
  totalRuns: number;
  totalWickets: number;
  jerseyNumber: number;
}

export type NewPlayer = Omit<Player, 'playerId'>;
