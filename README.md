# Simple Auth System (Fullstack)

A modern, simple, and clean authentication system built with **Bun**, **Next.js**, **Hono**, **Prisma**, and **Shadcn UI**.

---

## ✨ Features

- **Fullstack Integration**: Seamless connection between Next.js frontend and Hono backend.
- **Modern UI**: Built with Tailwind CSS and Shadcn UI components.
- **User Management**: Registration, Login, and a Dashboard displaying all users.
- **Secure Auth**: Password hashing using Argon2 and JWT-based authentication.
- **Validation**: Strict schema validation using Zod on both frontend and backend.
- **Type Safety**: End-to-end TypeScript implementation.
- **Persistent Sessions**: Secure token storage using HTTP cookies.

---

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 15+ (App Router)
- **Styling:** Tailwind CSS 4
- **Components:** Shadcn UI
- **Form Handling:** React Hook Form + Zod
- **State Management:** React Context API

### Backend
- **Runtime:** Bun
- **Framework:** Hono
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Security:** Argon2 + JWT

---

## 📂 Project Structure

```text
LoginSystem-SimpleAuth/
├── backend/                # Hono Backend
│   ├── src/
│   │   ├── controllers/    # Request logic
│   │   ├── routes/         # API endpoints
│   │   ├── middlewares/    # Auth middleware
│   │   └── index.ts        # Entry point (Port 4000)
│   ├── prisma/             # Database schema
│   └── .env                # Backend secrets
└── frontend/               # Next.js Frontend
    ├── app/                # Pages (Login, Register, Dashboard)
    ├── components/         # Shadcn UI components
    ├── context/            # AuthContext provider
    ├── lib/                # API/Axios configuration
    └── package.json        # Frontend scripts
```

---

## 🚀 Getting Started

### 1️⃣ Backend Setup
```bash
cd backend
bun install
# Configure your .env (DATABASE_URL, JWT_SECRET)
bunx prisma generate
bunx prisma migrate dev
bun run dev
```
Backend runs at: `http://localhost:4000`

### 2️⃣ Frontend Setup
```bash
cd frontend
bun install
bun run dev
```
Frontend runs at: `http://localhost:3000` (or `3001` if 3000 is occupied)

---

## 🔐 Environment Variables

### Backend (`backend/.env`)
```env
DATABASE_URL="postgresql://user:pass@localhost:5432/db"
JWT_SECRET="your_secure_secret"
NODE_ENV="development"
```

### Frontend
The frontend is configured to point to `http://localhost:4000` by default via `lib/api.ts`.

---

## Images

![login](screenshots/login.png)
![register](screenshots/regester.png)
![adminpage](screenshots/adminpage.png)


## 👤 Author

**Aswin**
