# Practo-mini (Full) — Next.js + SQLite (Prisma) + JWT auth + Bookings

This repository is ready to push to GitHub and deploy to Vercel.

## Quick start (local)
1. Install dependencies: `npm install`
2. Generate Prisma client: `npx prisma generate`
3. Create SQLite DB & run migrations (recommended): `npx prisma migrate dev --name init`
4. Seed demo data: `npm run seed`
5. Run dev server: `npm run dev`

## Env
Copy `.env.example` to `.env` and set `JWT_SECRET`.

## Deployment (Vercel)
1. Push repo to GitHub.
2. Import project in Vercel.
3. Set environment variables in Vercel (JWT_SECRET).
4. Vercel will run `npm install` and `npm run build` automatically.

## Notes
- JWTs are stored in an HTTP-only cookie (`token`).
- SQLite file `dev.db` will be created in project root after migration.
