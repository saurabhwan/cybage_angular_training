import { Component, computed, inject, linkedSignal, OnInit, WritableSignal } from '@angular/core';
import { Player } from '../models/Player';
import { PlayerManagement } from '../services/player-management';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-players',
  styleUrls: ['./players.css'],
  templateUrl: './players.html'
})
export class Players implements OnInit {
  playerManagementService = inject(PlayerManagement);  
  readonly selectedPlayer: WritableSignal<Player | null> = linkedSignal({
    source: () => this.playerManagementService.getPlayers()(),
    computation: (players, previous) => {
      const selected = previous?.value;

      if (selected && players.includes(selected)) {
        return selected;
      }

      return players[0] ?? null;
    }
  });

  readonly totalRuns = linkedSignal(() => this.selectedPlayer()?.runs ?? 0);
  readonly runs = linkedSignal(() => this.selectedPlayer()?.runs ?? 0);
  readonly ballsFaced = linkedSignal(() => this.selectedPlayer()?.ballsFaced ?? 0);

  readonly performanceCategory = computed(() => {
    const runs = this.totalRuns();

    if (runs < 500) {
      return 'Beginner';
    }

    if (runs <= 1000) {
      return 'Average';
    }

    if (runs <= 3000) {
      return 'Good';
    }

    return 'Excellent';
  });

  readonly strikeRate = computed(() => {
    const ballsFaced = this.ballsFaced();

    return ballsFaced > 0 ? (this.runs() / ballsFaced) * 100 : 0;
  });
  
  newPlayerForm = new FormGroup({
    name: new FormControl('',[
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(50)
    ]),
    country: new FormControl('',[
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50)
    ]),
    role: new FormControl('Batsman',[
      Validators.required,
      Validators.pattern(/^(Batsman|Bowler|All-rounder|Wicketkeeper)$/)
    ]),
    matches: new FormControl(0,[
      Validators.required,
      Validators.min(0)
    ]),
    runs: new FormControl(0,[
      Validators.required,
      Validators.min(0)
    ]),
    wickets: new FormControl(0,[
      Validators.required,
      Validators.min(0)
    ]),
    ballsFaced: new FormControl(0,[
      Validators.required,
      Validators.min(0)
    ])
  }) 

  
  ngOnInit() {
        console.log('Players:', this.playerManagementService.getPlayers()());
  }

  deletePlayer(player: Player): void {
    this.playerManagementService.deletePlayer(player);
  }
  
  togglePlayerSelection(player: Player): void {
    this.selectedPlayer.set(player);
  }

  addNewPlayer(): void {
    if (this.newPlayerForm.valid) {
      const newPlayer: Player = {
        name: this.newPlayerForm.value.name!,
        country: this.newPlayerForm.value.country!,
        role: this.newPlayerForm.value.role as 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicketkeeper',
        matches: this.newPlayerForm.value.matches!,
        runs: this.newPlayerForm.value.runs!,
        wickets: this.newPlayerForm.value.wickets!,
        ballsFaced: this.newPlayerForm.value.ballsFaced!
      };
      this.playerManagementService.addPlayer(newPlayer);
    }
  }
}
