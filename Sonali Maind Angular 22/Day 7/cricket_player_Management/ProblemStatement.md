# Cricket Player Management System

**Angular 22 Practical Assessment**

*Signal Forms • Signals • Services*

## 1. Problem Statement

Develop a Cricket Player Management System using Angular 22. The application should allow users to register cricket players, view all registered players, and remove players from the system.

Implement the player registration form using Angular Signal Forms and manage the player collection using Angular Signals in a dedicated service.

## 2. Player Entity

Create a `Player` model/interface with the following properties:

| Property | Data Type | Description |
|---|---|---|
| `playerId` | `number` | Unique player ID |
| `playerName` | `string` | Name of the player |
| `country` | `string` | Country represented |
| `role` | `string` | Player's role (Batter, Bowler, All-rounder, Wicketkeeper) |
| `battingStyle` | `string` | Right-hand or Left-hand |
| `totalRuns` | `number` | Total career runs |
| `totalWickets` | `number` | Total career wickets |
| `jerseyNumber` | `number` | Jersey number |

## 3. Functional Requirements

### Module 1: Player Registration

Create a player registration form using Angular Signal Forms. The form should accept:

- Player Name
- Country
- Player Role
- Batting Style
- Total Runs
- Total Wickets
- Jersey Number

**Validation and submission requirements:**

- All fields must be mandatory.
- Player name must contain at least 3 characters.
- Total runs and total wickets must not be negative.
- Jersey number must be between 1 and 99.
- Display appropriate validation messages.
- On successful submission, add the player to the player collection through the service.

### Module 2: Display All Players

Display all registered players in an HTML table containing:

- Player ID
- Player Name
- Country
- Role
- Batting Style
- Total Runs
- Total Wickets
- Jersey Number
- Action

**Display requirements:**

- Fetch player information from the service.
- Display the latest player collection.
- Automatically update the table whenever a player is added.
- Display an appropriate message when no players are registered.

### Module 3: Delete Player

Provide a Delete button against every player.

- On clicking Delete, remove the selected player.
- Delete the player based on player ID.
- Update the displayed player list automatically.
- Do not reload the browser to reflect changes.

## 4. Technical Requirements

| Angular Concept | Expected Implementation |
|---|---|
| Model | Create a `Player` interface/model |
| Service | Create `PlayerService` |
| `WritableSignal` | Maintain the player collection privately |
| `Signal` | Expose a readonly player collection |
| `asReadonly()` | Prevent external modification of the signal |
| `update()` | Add and delete players by updating the signal |
| Signal Forms | Create and validate the player registration form |
| Dependency Injection | Inject `PlayerService` into the component |
| Signals in template | Display reactive player data |

## 5. Expected Service Structure

Create a `PlayerService` with the following structure. Complete the method implementations:

```typescript
import { Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Player } from '../models/player.model';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  private _players: WritableSignal<Player[]> = signal([]);

  public players: Signal<Player[]> = this._players.asReadonly();

  addPlayer(player: Player) {
    // Add player to the collection
  }

  getAllPlayers() {
    // Return all players
  }

  deletePlayerById(playerId: number) {
    // Remove player based on ID
  }
}
```

## 6. Expected Application Behaviour

- A player registration form is displayed.
- Registered players are displayed in a table.
- Each player has an option to delete that record.
- The UI updates automatically whenever the underlying signal changes.

## 7. Additional Challenges (Optional)

- Prevent duplicate jersey numbers.
- Add a search option to search players by name.
- Add a filter to display players by country.
- Display the total number of registered players.
- Display the combined total runs scored by all registered players.
