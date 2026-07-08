# Personal Habit Tracker

Single-user web application for creating, managing, and tracking daily habits with streaks, statistics, and a motivating dashboard.

## Tech Stack

- **Frontend:** React 18, TypeScript, Material UI v5, React Query, React Router v6, Vite
- **Backend:** Node.js 20, Express 4, TypeScript, Zod
- **Database:** PostgreSQL 15, Prisma ORM
- **Testing:** Vitest + RTL (FE), Jest + Supertest (BE)
- **Infra:** Docker, docker-compose

## Quick Start

```bash
# Clone and start
git clone <repo-url>
cd openhouse-demo4
docker-compose up -d

# Frontend: http://localhost:5173
# Backend: http://localhost:3001
# Database: localhost:5432
```

## Development

```bash
# Backend
cd server && npm install && npm run dev

# Frontend
cd client && npm install && npm run dev

# Database migrations
cd server && npx prisma migrate dev
cd server && npx prisma db seed
```

## Testing

```bash
# Frontend tests
cd client && npm test

# Backend tests
cd server && npm test
```

## Project Structure

```
├── client/               # React frontend
│   └── src/
│       ├── pages/        # Route components
│       ├── components/   # Reusable UI
│       ├── services/     # API calls
│       ├── hooks/        # Custom hooks
│       └── types/        # TypeScript types
├── server/               # Express backend
│   └── src/
│       ├── routes/       # Route definitions
│       ├── controllers/  # HTTP handlers
│       ├── services/     # Business logic
│       ├── models/       # Database queries
│       └── middleware/   # Validation, errors, logging
├── db/                   # Prisma schema + migrations
├── docker-compose.yml
└── .github/workflows/    # CI/CD
```

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/habits | List habits |
| GET | /api/habits/:id | Habit details |
| POST | /api/habits | Create habit |
| PUT | /api/habits/:id | Update habit |
| DELETE | /api/habits/:id | Delete habit |
| POST | /api/habits/:id/complete | Mark complete |
| DELETE | /api/habits/:id/complete | Undo complete |
| GET | /api/dashboard | Dashboard stats |

## License

MIT
