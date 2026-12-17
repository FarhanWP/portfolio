# Farhan — Full Stack Developer Portfolio & Custom CMS

A kinetic React 19 + GSAP ScrollTrigger portfolio backed by a clean Express REST CMS backend.

## Structure
- `backend/`: Express API, JWT authentication, Multer image upload, atomic JSON database (`src/data/db.json`) auto-seeded on first start.
- `frontend/`: React + Vite + GSAP ScrollTrigger UI + full CMS Admin Studio (`/admin`).

## Quick Start

1. Copy `backend/.env.example` to `backend/.env`.
2. Set a unique admin email and password, and a `JWT_SECRET` of at least 32 characters.
3. Install dependencies and start the app:

```bash
npm run install:all
npm run dev
```

- Portfolio Frontend: `http://localhost:5173`
- CMS Admin Studio: `http://localhost:5173/admin`
- Backend API Health: `http://localhost:5000/api/health`

The backend has no default admin credentials. On first startup, it seeds the CMS account from `backend/.env`. The local database at `backend/src/data/db.json` is runtime data and should not be committed.
