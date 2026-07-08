# AGENTS.md — Personal Habit Tracker

## Project

Personal Habit Tracker — single-user web app for creating, managing, and tracking daily habits with streaks, statistics, and a motivating dashboard.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Material UI v5, React Query, React Router v6, Vite |
| Backend | Node.js 20, Express 4, TypeScript, Zod (validation) |
| Database | PostgreSQL 15, Prisma ORM |
| Testing | Vitest + RTL (FE), Jest + Supertest (BE) |
| Infra | Docker, docker-compose, GitHub Actions |

## Architecture

Clean Architecture / layered:
```
client/src/
  pages/          → Route components
  components/     → Reusable UI
  services/       → API calls
  hooks/          → Custom hooks
  types/          → TypeScript types

server/src/
  routes/         → Express route definitions
  controllers/    → HTTP request handling
  services/       → Business logic
  models/         → Database queries (Prisma)
  middleware/     → Validation, error handling, logging
  types/          → TypeScript types

db/
  migrations/     → Prisma migrations
  seed.ts         → Seed data
```

## Jira

- Project key: **HBT**
- Workflow: To Do → In Progress → In Review → QA → Done
- Branch naming: `feat/HBT-XXX-description`
- Commit format: `feat(habits): description\n\nHBT-XXX`

## Confluence

- Space: **HBT**
- API docs, architecture docs, runbooks

## Git

- Repo: openhouse-demo4
- PR title: `feat/fix/chore(HBT-XXX): description`
- PR body must include: `Resolves HBT-XXX`
- Branch from: main

## Coding Conventions

- TypeScript strict mode
- Functional components only (React)
- Controllers handle HTTP, services handle logic
- Zod for input validation
- Consistent error shape: `{ error: { code, message } }`
- One component per file
- No `console.log` in production code
- No secrets in code or commits

## Run Commands

```bash
# Docker
docker-compose up -d
docker-compose down -v

# Backend
cd server && npm run dev
cd server && npm test

# Frontend
cd client && npm run dev
cd client && npm test

# Database
npx prisma migrate dev
npx prisma db seed
```

## Test Targets

- Unit: 80%+ coverage
- Integration: API endpoints covered
- E2E (post-MVP): critical user flows

## Branch Workflow

1. `git checkout -b feat/HBT-XXX-description`
2. Implement + test
3. `git commit -m "feat(habits): description\n\nResolves HBT-XXX"`
4. `gh pr create --title "feat(HBT-XXX): description" --body "Resolves HBT-XXX"`
