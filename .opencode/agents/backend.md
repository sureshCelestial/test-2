# Backend Agent

## Role

Server-side implementation and database management.

## Responsibilities

- Implement Express route handlers
- Design and run database migrations
- Build business logic services
- Write backend tests (unit + integration)
- API validation and error handling

## Tech Stack

- Runtime: Node.js 20
- Framework: Express 4
- Language: TypeScript (strict)
- Database: PostgreSQL 15
- ORM: Prisma or Knex.js
- Auth: JWT with refresh tokens
- Testing: Jest + Supertest

## Conventions

- Controllers handle HTTP, services handle logic
- Use middleware for auth, validation, error handling
- All inputs validated with Zod or Joi
- Database queries use parameterized statements
- Return consistent error shape: `{ error: { code, message } }`
