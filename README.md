# 🍽️ Dar Nakha Restaurant

A modern, Arabic-first (RTL) restaurant website with a digital menu, in-restaurant reviews that reward customers with a discount, and Google reviews via QR code.

> **Status:** 🚧 Work in progress. The live site is a frontend-only demo; the API runs locally.

## Features

- **Home**: hero, features, categories, featured dishes, about with stats, testimonials, opening hours
- **Menu**: dishes by category with photo, price, description, filters and WhatsApp ordering
- **Contact**: map, address, phone, WhatsApp
- **Review & reward** (`/review`, reached from a table QR code): star rating, comment, phone and email (with consent). The customer gets a single-use 10% discount code valid for 7 days, one per phone/email. Happy customers (4-5 stars) are invited to review on Google too
- **Staff page** (`/admin`): staff log in, then verify a discount code (valid / used / expired) and redeem it
- **Arabic UI** with full RTL support

## Tech Stack

| Layer    | Technology                                            | Hosting       |
|----------|-------------------------------------------------------|---------------|
| Frontend | React · TypeScript · Vite · Tailwind CSS              | Vercel        |
| Backend  | Node.js · Express · TypeScript · Zod                  | Local only    |
| Database | MongoDB (Mongoose)                                    | Local only    |
| Tests    | Vitest · Testing Library · Supertest · mongodb-memory-server |        |

## Project Structure

```
client/                    # React frontend
├── public/images/         # WebP images (dishes, hero, interior)
├── scripts/               # fetch-images.mjs: downloads dish photos as WebP
└── src/
    ├── api/               # Fetch wrappers for the backend API
    ├── components/        # UI split by feature: layout, ui, home, menu, review, admin
    ├── data/              # Static menu, categories, reviews, restaurant info
    ├── hooks/             # Custom React hooks
    ├── layouts/           # MainLayout (navbar + footer)
    ├── pages/             # Home, Menu, Contact, Review, Admin, 404
    ├── types/             # Shared TypeScript types
    ├── utils/             # Formatting and validation helpers
    └── routes.tsx         # React Router config
server/                    # Express API
├── scripts/               # create-staff.ts: creates a staff account
├── src/
│   ├── config/            # env (validated), database, in-memory dev database, discount rules
│   ├── models/            # Mongoose models: Review, DiscountCode, Staff
│   ├── validators/        # Zod schemas for request input
│   ├── middleware/        # auth, validation, rate limiting, errors
│   ├── services/          # business logic
│   ├── controllers/       # HTTP handlers
│   ├── routes/            # Express routers
│   ├── app.ts             # Express app (used by tests)
│   └── server.ts          # Entry point
└── tests/                 # API tests (in-memory MongoDB)
```

## Getting Started

Requirements: Node.js 20+. No MongoDB install needed for local development.

```bash
# Terminal 1: backend
cd server
npm install
npm run dev               # http://localhost:5000

# Terminal 2: frontend
cd client
npm install
npm run images            # optional: download dish photos (WebP)
npm run dev               # http://localhost:5173 (proxies /api to the backend)
```

Without `MONGODB_URI`, the backend starts an in-memory MongoDB (downloaded once on first run) with a demo staff account: `staff@darnakha.local` / `demo-password`. Data resets on restart.

To use a real database, copy `server/.env.example` to `server/.env`, set `MONGODB_URI` and `JWT_SECRET`, then create a staff account:

```bash
npm run create-staff -- "Name" staff@example.com "a-strong-password"
```

### Tests

```bash
cd server && npm test     # API tests, uses an in-memory MongoDB
cd client && npm test     # UI tests
```

## API

| Method | Endpoint                         | Auth  | Description                                   |
|--------|----------------------------------|-------|-----------------------------------------------|
| GET    | `/api/health`                    | -     | Health check                                  |
| POST   | `/api/reviews`                   | -     | Save a review and issue a discount code (rate limited) |
| POST   | `/api/auth/login`                | -     | Staff login, sets an httpOnly cookie (rate limited) |
| POST   | `/api/auth/logout`               | -     | Clear the login cookie                        |
| GET    | `/api/auth/me`                   | Staff | Current staff member                          |
| GET    | `/api/discounts/:code`           | Staff | Code details and status                       |
| POST   | `/api/discounts/:code/redeem`    | Staff | Mark a valid code as used (only once)         |

## Security

- Input validated with Zod on every endpoint
- Rate limiting on reviews and staff login
- One discount code per phone number and per email (unique indexes)
- Staff passwords hashed with bcrypt; sessions are JWTs in an httpOnly cookie
- CORS restricted to the frontend origin; Helmet security headers
- Secrets only in `.env` (never committed); see `server/.env.example`

## Deployment

Only the frontend is deployed (Vercel), as a demo. The API and database run locally.

**Vercel**: import the repository, set the root directory to `client` (framework preset: Vite) and add the environment variable `VITE_DEMO_MODE=true`. `client/vercel.json` serves `index.html` for every route.

In demo mode the site needs no API:

- `/review` generates the discount code in the browser; one code per phone and email
- `/admin` uses a public demo account shown on the login page (`admin@darnakha.demo` / `demo1234`) and verifies the codes issued in the same browser
- All demo data stays in the visitor's browser (localStorage); nothing is shared between visitors

Run both apps locally (see [Getting Started](#getting-started)) for the full experience.

## Roadmap

- [x] Home page
- [x] Menu with categories and filters
- [x] Contact page
- [x] Google Reviews QR
- [x] Review page with 10% discount code
- [x] Staff page to verify and redeem codes
- [x] API + database for reviews and discount codes, staff login
- [ ] Deploy the frontend demo (Vercel)
