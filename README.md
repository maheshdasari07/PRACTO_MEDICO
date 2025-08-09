# PRACTO_MEDICO

A full-stack demo application for discovering and booking doctors, inspired by Practo. Built with Next.js, SQLite (via Prisma ORM), and JWT authentication.

---

## 🚀 Features

- **Doctor Search**: Find doctors by specialty and location.
- **Doctor Profiles**: View detailed doctor info, clinic, experience, reviews, and fee.
- **Booking System**: Authenticated users can book appointments with doctors.
- **User Authentication**: Secure registration and login with JWT (HTTP-only cookie).
- **User Dashboard**: View your profile and upcoming bookings.
- **Demo Data**: Pre-seeded database with sample doctors and a demo user.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js, React, SWR
- **Backend**: Next.js API routes
- **Database**: SQLite (via Prisma ORM)
- **Authentication**: JWT (stateless, HTTP-only cookie)
- **Styling**: CSS (custom, responsive)

---

## ⚡ Quick Start (Local Development)

1. **Install dependencies**
   ```sh
   npm install
   ```
2. **Generate Prisma client**
   ```sh
   npx prisma generate
   ```
3. **Run database migrations**
   ```sh
   npx prisma migrate dev --name init
   ```
4. **Seed demo data**
   ```sh
   npm run seed
   ```
5. **Start the development server**
   ```sh
   npm run dev
   ```

Visit `http://localhost:3000` to view the app.

---

## 🔑 Environment Setup

- Copy `.env.example` to `.env`
- Set `JWT_SECRET` in your `.env` file

---

## 🚀 Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Set environment variables in Vercel (`JWT_SECRET`).
4. Vercel will handle `npm install` and `npm run build` automatically.

---

## 👤 Demo User

- **Email:** `demo@practo.test`
- **Password:** `Test@1234`

---

## 📝 Notes

- JWT tokens are stored in an HTTP-only cookie named `token`.
- The SQLite file `dev.db` is created in the project root after migration.
- All API endpoints are under `/api/`.

---

## 📁 Project Structure

- `/pages` — Next.js pages (frontend & API routes)
- `/prisma` — Prisma schema and seed scripts
- `/components` — React components
- `/styles` — Global styles

---

## 💡 Example Usage

- **Search Doctors**: Enter a location and specialty to find doctors.
- **View Profile**: Click "View" on a doctor card to see details and book.
- **Book Appointment**: Pick a date and time, and book (must be logged in).
- **Profile**: See your bookings and user info.

---

## 🏗️ Future Improvements

- Add doctor availability slots
- Email notifications for bookings
- Patient reviews and ratings

---

## 📄 License

This project is for demo/educational use only.

---

**Built with ❤️ using Node.js + Next.js + Prisma**
