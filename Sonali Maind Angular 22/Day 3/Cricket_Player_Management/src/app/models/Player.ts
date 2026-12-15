export interface Player {
  name: string;
  country: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicketkeeper';
  matches: number;
  runs: number;
  wickets: number;
  ballsFaced: number;
}