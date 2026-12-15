# 🏏 Cricket Player Management System  
### Angular Signals, Computed Signals & Linked Signals

A cricket academy wants to develop a **Cricket Player Management System** using **Angular Signals**.  
The system should maintain a list of cricket players, allow selection, deletion, addition, and compute performance metrics dynamically.

---

## 📌 Player Properties

Each player record should contain:

- **Player Name**
- **Country**
- **Role** (Batsman, Bowler, All-rounder, Wicketkeeper)
- **Matches Played**
- **Total Runs**
- **Total Wickets**
- **Balls Faced**

---

## ✅ Functional Requirements

---

## 1. Display Cricket Players

- Create a component that displays a list of cricket players in an **HTML table**.
- Maintain **at least 5 initial player records**.
- Show all player details in the table.

---

## 2. Add New Player

- Provide an **Add Player** button.
- Use a **service method** to insert a new player.
- On clicking the button, the new player should be added to the existing list.
- The player list should update automatically.

---

## 3. Select Player

- When the coach clicks on any player row, that player becomes the **selected player**.
- Display the selected player's complete information **below the table**.
- Prevent row-click selection when the **Delete** button is clicked.

---

## 4. Delete Player

- Provide a **Delete** button for each player.
- On clicking Delete:
  - Remove the player from the list.
  - Ensure the deleted player no longer appears in the table.
  - If the deleted player was selected, automatically select another available player.

---

## 5. Player Performance – Computed Signal

### Signals Required:
- `totalRuns` — maintains total runs scored by the selected player.
- `performanceCategory` — computed signal based on total runs.

### Performance Categories:

| Total Runs      | Performance Category |
|-----------------|----------------------|
| Below 500       | Beginner             |
| 500–1000        | Average              |
| 1001–3000       | Good                 |
| Above 3000      | Excellent            |

- Whenever `totalRuns` changes, `performanceCategory` should update automatically.

---

## 6. Strike Rate – Computed Signal

### Signals Required:
- `runs`
- `ballsFaced`

### Computed Signal:
- `strikeRate`

### Formula:

\[
Strike\ Rate = \frac{Runs}{Balls\ Faced} \times 100
\]

- Whenever **runs** or **balls faced** change, the strike rate should recalculate automatically.

---

## 7. Selected Player – Linked Signal

Implement a **linkedSignal** to maintain the selected player.

### Requirements:

- Initially, select the **first player** from the list.
- If no players are available, handle empty selection gracefully.
- If the selected player is deleted:
  - Automatically select another available player.
- When the player list changes:
  - Ensure the selected player remains valid.
- When another player is clicked:
  - Update the selected player.

---

## 📁 Example Initial Player Data (Optional)

```ts
export const players = signal([
  {
    name: 'Virat Kohli',
    country: 'India',
    role: 'Batsman',
    matches: 280,
    runs: 12800,
    wickets: 4,
    ballsFaced: 14000
  },
  {
    name: 'Joe Root',
    country: 'England',
    role: 'Batsman',
    matches: 240,
    runs: 11000,
    wickets: 20,
    ballsFaced: 12500
  },
  {
    name: 'Pat Cummins',
    country: 'Australia',
    role: 'Bowler',
    matches: 120,
    runs: 900,
    wickets: 250,
    ballsFaced: 800
  },
  {
    name: 'Shakib Al Hasan',
    country: 'Bangladesh',
    role: 'All-rounder',
    matches: 200,
    runs: 7500,
    wickets: 300,
    ballsFaced: 9000
  },
  {
    name: 'MS Dhoni',
    country: 'India',
    role: 'Wicketkeeper',
    matches: 350,
    runs: 10500,
    wickets: 1,
    ballsFaced: 12000
  }
]);