# SimpleAuth Backend

A robust and lightweight authentication system built with **Hono**, **Prisma**, and **Bun**.

## Features

- **User Registration**: Secure sign-up with password hashing using Argon2.
- **User Login**: JWT-based authentication for secure session management.
- **Protected Routes**: Middleware for JWT verification.
- **Validation**: Strict schema validation using Zod.

## Tech Stack

- **Runtime**: [Bun](https://bun.sh)
- **Framework**: [Hono](https://hono.dev)
- **Database**: PostgreSQL
- **ORM**: [Prisma](https://www.prisma.io)
- **Authentication**: JWT & Argon2

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed
- PostgreSQL database

### Installation

1. Install dependencies:
   ```bash
   bun install
   ```

2. Configure environment variables in `.env`:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/database"
   JWT_SECRET="your_super_secret_key"
   ```

3. Initialize the database:
   ```bash
   bunx prisma generate
   ```

### Running the App

- **Development**: `bun dev`
- **Production**: `bun start`

## API Endpoints

### Auth
- `POST /auth/register`: Register a new account.
- `POST /auth/login`: Authenticate and get a JWT token.

### Users
- `GET /users`: Retrieve all users (Protected by JWT).
