import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Players } from './players/players';

@Component({
  imports: [RouterOutlet, Players],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('cricket_player_management');
}
