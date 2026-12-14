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
| Frontend | React · TypeScript · Vite · Tailwind CSS | Vercel        |
| Backend  | Node.js · Express              | Render        |
| Database | MongoDB                        | MongoDB Atlas |

## Project Structure

```
client/                    # React frontend (Vite + TypeScript + Tailwind)
├── public/images/         # WebP images (dishes, hero, interior)
├── scripts/               # fetch-images.mjs: downloads free photos as WebP
└── src/
    ├── components/        # UI split by feature: layout, ui, home, menu, reservation
    ├── data/              # Static menu, categories, reviews, restaurant info
    ├── hooks/             # Custom React hooks
    ├── layouts/           # MainLayout (navbar + footer)
    ├── pages/             # Home, Menu, Contact, Reservation, 404
    ├── types/             # Shared TypeScript types
    ├── utils/             # Formatting and form validation
    └── routes.tsx         # React Router config
server/                    # Express API (coming soon)
```

## Getting Started

```bash
# Frontend
cd client && npm install
npm run images   # optional: download dish/hero photos (WebP)
npm run dev      # http://localhost:5173
npm test         # unit tests (Vitest + Testing Library)

# Backend
cd server && npm install && npm run dev
```

Create `server/.env`:

```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

## Roadmap

- [x] Home page
- [x] Menu with categories and filters
- [x] Reservation form (frontend)
- [ ] Reservation API
- [x] Contact page
- [x] Google Reviews QR
- [ ] Deploy (Vercel + Render)
