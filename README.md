# 🍽️ Restaurant Menu

A modern, Arabic-first (RTL) restaurant website with a digital menu, table reservations, and Google reviews via QR code.

> **Status:** 🚧 Work in progress

## Features

- **Home**: hero image, about, featured dishes, opening hours, customer reviews
- **Menu**: dishes by category with photo, price, description, and filters
- **Reservations**: book a table (name, phone, date, time, guests)
- **Contact**: map, address, phone, WhatsApp
- **Google Reviews QR**: scan to leave a review
- **Arabic UI** with full RTL support

## Tech Stack

| Layer    | Technology                     | Hosting       |
|----------|--------------------------------|---------------|
| Frontend | React · Vite · Tailwind CSS    | Vercel        |
| Backend  | Node.js · Express              | Render        |
| Database | MongoDB                        | MongoDB Atlas |

## Project Structure

```
client/   # React frontend
server/   # Express API
```

## Getting Started

```bash
# Frontend
cd client && npm install && npm run dev

# Backend
cd server && npm install && npm run dev
```

Create `server/.env`:

```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

## Roadmap

- [ ] Home page
- [ ] Menu with categories and filters
- [ ] Reservation form + API
- [ ] Contact page
- [ ] Google Reviews QR
- [ ] Deploy (Vercel + Render)
