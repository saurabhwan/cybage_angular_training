import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Player } from '../models/Player';
import { PlayerList } from '../data/player_list';

@Injectable({
    providedIn: 'root'
})
export class PlayerManagement {

    private playerList: WritableSignal<Player[]> = signal([...PlayerList]);

    getPlayers(): Signal<Player[]> {
        return this.playerList.asReadonly();
    }

    addPlayer(player: Player): void {
        this.playerList.update(players => [...players, player]);
    }

    deletePlayer(player: Player): void {
        this.playerList.update(players => 
            players.filter(p => p !== player)
        );
    }
}