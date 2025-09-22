# Prisma with Node.js Backend

A simple Node.js backend using Express + Prisma + PostgreSQL.

## Prerequisites

- Node.js
- PostgreSQL local or External link
- npm or yarn

## Installation

**Clone the repository:**
```bash
git clone https://github.com/Cyb3R0xSASA/Prisma-with-nodejs
cd Prisma-with-nodejs
```

**Install dependencies:**
```bash
npm i
```

## Environment Variables

**Create a .env file in the root folder and add your PostgreSQL connection string:**
```env
PORT=<PORT>
HOST=<HOST>
CLIENT=<HOST:PORT>
DATABASE_URL=<postgres://<username>:<password>@<host>:<port>/<database>>
```
- *You can copy from .env.example and fill in your values.*

## Database Setup

**1. Run migrations to create the database schema:**
```bash
npx prisma migrate dev
```
- *For production: npx prisma migrate deploy*

**2. Generate Prisma client:**
```bash
npx prisma generate
```

## Run the Server
- **Development mode (with auto-reload):**
```bash
npm run start:dev
```

- **Production mode:**
```bash
npm start
```

### Useful Commands
```bash
npx prisma studio    # Open Prisma Studio (GUI for DB)
npx prisma migrate dev --name init   # Create migration
```