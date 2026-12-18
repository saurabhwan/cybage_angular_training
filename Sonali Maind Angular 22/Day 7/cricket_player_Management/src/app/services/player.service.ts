import { Injectable, Signal, WritableSignal, signal } from '@angular/core';
import { NewPlayer, Player } from '../models/player.model';

@Injectable({
  providedIn: 'root',
})
export class PlayerService {
  private readonly _players: WritableSignal<Player[]> = signal([]);
  private nextPlayerId = 1;

  readonly players: Signal<Player[]> = this._players.asReadonly();

  addPlayer(player: NewPlayer): void {
    const newPlayer: Player = {
      ...player,
      playerId: this.nextPlayerId++,
    };

    this._players.update((players) => [...players, newPlayer]);
  }

  getAllPlayers(): Signal<Player[]> {
    return this.players;
  }

  deletePlayerById(playerId: number): void {
    this._players.update((players) => players.filter((player) => player.playerId !== playerId));
  }
}
