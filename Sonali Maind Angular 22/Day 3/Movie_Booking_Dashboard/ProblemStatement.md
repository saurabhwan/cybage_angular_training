# 🎬 Movie Booking and Revenue Dashboard

A cinema management company wants to build a dashboard to manage movies, ticket prices, bookings, and revenue.

---

## 📌 Movie Properties

Each movie should contain:

- **Title**
- **Genre**
- **Rating**
- **Ticket Price**
- **Total Seats**
- **Booked Seats**

---

## ✅ Requirements

### 1. Create a signal containing an array of at least **5 movies**

Store movie objects in a signal (e.g., Angular signal, React state, etc.).

### 2. Display all movies in a **table**

Render the movie list in a tabular format.

### 3. Create computed signals to calculate:

- **Average movie rating**
- **Total revenue** generated from ticket bookings
- **Total booked seats**
- **Total available seats** across all movies
- **Total number of movies**

### 4. Identify movies with **rating greater than 8**

### 5. Identify movies with **more than 50 booked seats**

### 6. Find the movie with the **highest ticket price**

---

## 📊 Example Movie Data (Optional)

```ts
export const movies = signal([
  { title: 'Inception', genre: 'Sci-Fi', rating: 8.8, ticketPrice: 12, totalSeats: 120, bookedSeats: 80 },
  { title: 'Interstellar', genre: 'Sci-Fi', rating: 8.6, ticketPrice: 15, totalSeats: 150, bookedSeats: 95 },
  { title: 'The Dark Knight', genre: 'Action', rating: 9.0, ticketPrice: 14, totalSeats: 200, bookedSeats: 150 },
  { title: 'Avatar', genre: 'Fantasy', rating: 7.9, ticketPrice: 10, totalSeats: 180, bookedSeats: 60 },
  { title: 'Joker', genre: 'Drama', rating: 8.5, ticketPrice: 11, totalSeats: 130, bookedSeats: 70 }
]);