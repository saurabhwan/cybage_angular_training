import { Component, computed, inject, signal } from '@angular/core';
import { FormField, form, max, min, minLength, required, validate } from '@angular/forms/signals';
import { NewPlayer, Player } from './models/player.model';
import { PlayerService } from './services/player.service';

@Component({
  imports: [FormField],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly playerService = inject(PlayerService);

  readonly players = this.playerService.getAllPlayers();
  readonly searchQuery = signal('');
  readonly selectedCountry = signal('');
  readonly submitted = signal(false);
  readonly countries = computed(() =>
    [...new Set(this.players().map((player) => player.country))].sort(),
  );
  readonly filteredPlayers = computed(() => {
    const search = this.searchQuery().trim().toLowerCase();
    const country = this.selectedCountry();

    return this.players().filter(
      (player) =>
        player.playerName.toLowerCase().includes(search) &&
        (!country || player.country === country),
    );
  });
  readonly totalPlayers = computed(() => this.players().length);
  readonly combinedRuns = computed(() =>
    this.players().reduce((total, player) => total + player.totalRuns, 0),
  );

  readonly formModel = signal<{
    playerName: string;
    country: string;
    role: string;
    battingStyle: string;
    totalRuns: number | null;
    totalWickets: number | null;
    jerseyNumber: number | null;
  }>({
    playerName: '',
    country: '',
    role: '',
    battingStyle: '',
    totalRuns: null,
    totalWickets: null,
    jerseyNumber: null,
  });

  readonly playerForm = form(this.formModel, (path) => {
    required(path.playerName, { message: 'Player name is required.' });
    minLength(path.playerName, 3, { message: 'Name must have at least 3 characters.' });
    validate(path.playerName, ({ value }) =>
      value().trim().length < 3
        ? { kind: 'min-trimmed-length', message: 'Name must have at least 3 characters.' }
        : undefined,
    );
    required(path.country, { message: 'Country is required.' });
    validate(path.country, ({ value }) =>
      value().trim().length === 0
        ? { kind: 'blank-country', message: 'Country is required.' }
        : undefined,
    );
    required(path.role, { message: 'Please select a role.' });
    required(path.battingStyle, { message: 'Please select a batting style.' });
    required(path.totalRuns, { message: 'Total runs are required.' });
    min(path.totalRuns, 0, { message: 'Runs cannot be negative.' });
    required(path.totalWickets, { message: 'Total wickets are required.' });
    min(path.totalWickets, 0, { message: 'Wickets cannot be negative.' });
    required(path.jerseyNumber, { message: 'Jersey number is required.' });
    min(path.jerseyNumber, 1, { message: 'Jersey number must be at least 1.' });
    max(path.jerseyNumber, 99, { message: 'Jersey number cannot be more than 99.' });
    validate(path.jerseyNumber, ({ value }) =>
      value() !== null && this.players().some((player) => player.jerseyNumber === value())
        ? { kind: 'duplicate-jersey-number', message: 'This jersey number is already in use.' }
        : undefined,
    );
  });

  updateSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  updateCountryFilter(event: Event): void {
    this.selectedCountry.set((event.target as HTMLSelectElement).value);
  }

  onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    this.submitted.set(true);

    if (this.playerForm().invalid()) {
      return;
    }

    const values = this.formModel();
    if (values.totalRuns === null || values.totalWickets === null || values.jerseyNumber === null) {
      return;
    }

    const player: NewPlayer = {
      playerName: values.playerName.trim(),
      country: values.country.trim(),
      role: values.role,
      battingStyle: values.battingStyle,
      totalRuns: values.totalRuns,
      totalWickets: values.totalWickets,
      jerseyNumber: values.jerseyNumber,
    };

    this.playerService.addPlayer(player);
    this.formModel.set({
      playerName: '',
      country: '',
      role: '',
      battingStyle: '',
      totalRuns: null,
      totalWickets: null,
      jerseyNumber: null,
    });
    this.playerForm().reset();
    this.submitted.set(false);
  }

  deletePlayer(playerId: Player['playerId']): void {
    this.playerService.deletePlayerById(playerId);
  }
}
