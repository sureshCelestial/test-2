# Technical Design — Personal Habit Tracker

## 1. Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Frontend | React | 18.x | UI framework |
| Frontend | TypeScript | 5.x | Type safety |
| Frontend | Material UI | 5.x | Component library |
| Frontend | React Query | 5.x | Server state management |
| Frontend | React Router | 6.x | Client routing |
| Frontend | Vite | 5.x | Build tool |
| Backend | Node.js | 20.x | Runtime |
| Backend | Express | 4.x | HTTP framework |
| Backend | TypeScript | 5.x | Type safety |
| Backend | Zod | 3.x | Input validation |
| Database | PostgreSQL | 15.x | Relational DB |
| ORM | Prisma | 5.x | DB access |
| Security | Helmet | 7.x | HTTP headers |
| Security | CORS | — | Cross-origin config |
| Testing | Vitest | 1.x | FE unit tests |
| Testing | Jest | 29.x | BE unit/integration tests |
| Testing | Supertest | 6.x | HTTP assertion |
| Testing | RTL | 14.x | FE component tests |
| Infra | Docker | 24.x | Containerization |
| CI/CD | GitHub Actions | — | Pipeline |

---

## 2. High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT (Browser)                     │
│  React 18 + TypeScript + Material UI + React Query       │
│  Vite dev server (:5173)                                 │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP (REST)
                       ▼
┌─────────────────────────────────────────────────────────┐
│                   API LAYER (Express)                    │
│  Routes → Controllers → Services → Models (Prisma)      │
│  Middleware: Validation, Error Handling, Logging, CORS   │
│  Port :3001                                              │
└──────────────────────┬──────────────────────────────────┘
                       │ Prisma Client
                       ▼
┌─────────────────────────────────────────────────────────┐
│                   DATA LAYER (PostgreSQL)                │
│  Tables: habits, habit_completions                       │
│  Port :5432                                              │
└─────────────────────────────────────────────────────────┘
```

---

## 3. Mermaid Architecture Diagram

```mermaid
graph TB
    subgraph Client["Frontend - React + TypeScript + MUI"]
        A[Dashboard Page] --> B[Habit Service]
        C[Add/Edit Habit Page] --> B
        D[Habit Details Page] --> B
        E[Habit Card Component] --> B
        F[Search/Filter Component] --> B
    end

    subgraph API["Backend - Express + TypeScript"]
        G[Routes] --> H[Controllers]
        H --> I[Services]
        I --> J[Prisma Models]
        K[Middleware: Zod Validation] --> H
        L[Middleware: Error Handler] --> H
        M[Middleware: Logger] --> H
    end

    subgraph DB["Database - PostgreSQL"]
        N[(habits)]
        O[(habit_completions)]
    end

    B -->|"REST API"| G
    J --> N
    J --> O

    style Client fill:#e3f2fd,stroke:#1565c0
    style API fill:#fff3e0,stroke:#ef6c00
    style DB fill:#e8f5e9,stroke:#2e7d32
```

---

## 4. Folder Structure

```
openhouse-demo4/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── HabitForm.tsx
│   │   │   └── HabitDetails.tsx
│   │   ├── components/
│   │   │   ├── Layout.tsx
│   │   │   ├── HabitCard.tsx
│   │   │   ├── SummaryCards.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── SearchFilter.tsx
│   │   │   ├── MotivationSection.tsx
│   │   │   └── ProgressSection.tsx
│   │   ├── services/
│   │   │   └── habit.service.ts
│   │   ├── hooks/
│   │   │   └── useHabits.ts
│   │   ├── types/
│   │   │   └── habit.types.ts
│   │   ├── theme.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── habit.routes.ts
│   │   │   └── dashboard.routes.ts
│   │   ├── controllers/
│   │   │   ├── habit.controller.ts
│   │   │   └── dashboard.controller.ts
│   │   ├── services/
│   │   │   ├── habit.service.ts
│   │   │   └── dashboard.service.ts
│   │   ├── models/
│   │   │   └── prisma.ts
│   │   ├── middleware/
│   │   │   ├── validate.ts
│   │   │   ├── errorHandler.ts
│   │   │   └── logger.ts
│   │   ├── types/
│   │   │   └── habit.types.ts
│   │   ├── utils/
│   │   │   └── streak.ts
│   │   └── index.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── jest.config.js
├── db/
│   └── migrations/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docker-compose.yml
├── .gitignore
├── AGENTS.md
├── PRD_ANALYSIS.md
├── TECHNICAL_DESIGN.md
├── BACKLOG.md
└── README.md
```

---

## 5. Database Design

### ER Diagram

```mermaid
erDiagram
    HABITS {
        uuid id PK
        varchar name "NOT NULL, max 100"
        text description "NULLABLE"
        varchar category "NOT NULL"
        varchar frequency "NOT NULL"
        int[] custom_days "NULLABLE, for custom freq"
        time reminder_time "NOT NULL"
        date start_date "NOT NULL"
        timestamp created_at "DEFAULT NOW()"
        timestamp updated_at "DEFAULT NOW()"
    }

    HABIT_COMPLETIONS {
        uuid id PK
        uuid habit_id FK "ON DELETE CASCADE"
        date completion_date "NOT NULL"
        timestamp created_at "DEFAULT NOW()"
    }

    HABITS ||--o{ HABIT_COMPLETIONS : "has completions"
```

### Schema (Prisma)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Habit {
  id            String    @id @default(uuid())
  name          String    @db.VarChar(100)
  description   String?
  category      String    @db.VarChar(50)
  frequency     String    @db.VarChar(20)
  customDays    Int[]     @map("custom_days")
  reminderTime  String    @map("reminder_time") @db.VarChar(5)
  startDate     DateTime  @map("start_date") @db.Date
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
  completions   HabitCompletion[]

  @@map("habits")
}

model HabitCompletion {
  id              String   @id @default(uuid())
  habitId         String   @map("habit_id")
  completionDate  DateTime @map("completion_date") @db.Date
  createdAt       DateTime @default(now()) @map("created_at")
  habit           Habit    @relation(fields: [habitId], references: [id], onDelete: Cascade)

  @@unique([habitId, completionDate])
  @@map("habit_completions")
}
```

---

## 6. API Design

### Base URL: `http://localhost:3001/api`

### Endpoints

| # | Method | Endpoint | Request | Response | Status |
|---|--------|----------|---------|----------|--------|
| 1 | GET | /api/habits | Query: q, category, frequency, sort | `{ habits: Habit[] }` | 200 |
| 2 | GET | /api/habits/:id | — | `{ habit: HabitWithStats }` | 200 |
| 3 | POST | /api/habits | Body: CreateHabitInput | `{ habit: Habit }` | 201 |
| 4 | PUT | /api/habits/:id | Body: UpdateHabitInput | `{ habit: Habit }` | 200 |
| 5 | DELETE | /api/habits/:id | — | `{ success: true }` | 200 |
| 6 | POST | /api/habits/:id/complete | — | `{ completion: Completion }` | 201 |
| 7 | DELETE | /api/habits/:id/complete | Query: date | `{ success: true }` | 200 |
| 8 | GET | /api/dashboard | — | `{ stats: DashboardStats }` | 200 |

### Request/Response Schemas

**Habit**
```typescript
interface Habit {
  id: string;
  name: string;
  description: string | null;
  category: string;
  frequency: 'daily' | 'weekdays' | 'weekends' | 'weekly' | 'custom';
  customDays: number[] | null;
  reminderTime: string;
  startDate: string;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionPercentage: number;
  completedToday: boolean;
  createdAt: string;
  updatedAt: string;
}
```

**DashboardStats**
```typescript
interface DashboardStats {
  totalHabits: number;
  activeHabits: number;
  completedToday: number;
  pendingHabits: number;
  overallCompletionPercentage: number;
  currentHighestStreak: number;
  longestLifetimeStreak: number;
  weeklyCompletionPercentage: number;
  monthlyCompletionPercentage: number;
}
```

### Zod Validation Schemas

```typescript
// Create Habit
const CreateHabitSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  category: z.enum(['health', 'fitness', 'reading', 'learning', 'meditation', 'productivity', 'finance', 'personal']),
  frequency: z.enum(['daily', 'weekdays', 'weekends', 'weekly', 'custom']),
  customDays: z.array(z.number().min(0).max(6)).optional(),
  reminderTime: z.string().regex(/^\d{2}:\d{2}$/),
  startDate: z.string().datetime(),
});

// Update Habit (partial)
const UpdateHabitSchema = CreateHabitSchema.partial();

// Query Params
const HabitQuerySchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  frequency: z.string().optional(),
  sort: z.enum(['name', 'streak', 'completion', 'recent']).optional(),
});
```

### Error Response Shape
```typescript
interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}
```

---

## 7. Validations

### Security

| Check | Implementation |
|-------|----------------|
| HTTP Headers | Helmet middleware |
| CORS | Configurable origin via env |
| Input Validation | Zod schemas on all endpoints |
| SQL Injection | Prisma parameterized queries |
| Error Exposure | Centralized error handler, no stack traces |
| Secrets | Environment variables only |

### Scalability

| Aspect | Approach |
|--------|----------|
| Horizontal Scaling | Stateless Express, any instance handles any request |
| Database | Connection pooling via Prisma |
| Caching (post-MVP) | Redis for dashboard stats |
| Load Balancing | Docker + reverse proxy |

### Maintainability

| Aspect | Approach |
|--------|----------|
| Code Organization | Layered architecture (routes → controllers → services → models) |
| Type Safety | TypeScript strict mode everywhere |
| Testing | Unit + integration test coverage 80%+ |
| Documentation | AGENTS.md, Confluence API docs |
| Consistency | Zod validation, consistent error shape |

### Performance

| Aspect | Approach |
|--------|----------|
| Frontend | Vite fast builds, React Query caching |
| Backend | Minimal middleware chain |
| Database | Indexed columns (habit_id, completion_date), Prisma lazy loading |
| Network | REST with proper HTTP caching headers |

---

## 8. Decision Log

| # | Decision | Rationale | Trade-off |
|---|----------|-----------|-----------|
| D-01 | **Prisma over Knex/raw SQL** | Type-safe, auto-generated client, migration management, faster development | Slight runtime overhead, vendor lock-in |
| D-02 | **Zod over Joi** | TypeScript-first, co-locate validation with types, smaller bundle | Less mature ecosystem than Joi |
| D-03 | **React Query over Redux** | Server state is the core concern, built-in caching/refetching/optimistic updates | Learning curve for团队 |
| D-04 | **Vite over CRA** | 10x faster dev server, native ESM, modern tooling | Smaller ecosystem than CRA (mostly irrelevant now) |
| D-05 | **No auth in MVP** | Single-user requirement, faster demo delivery | Cannot add multi-user later without migration |
| D-06 | **Docker-compose for dev** | Consistent environment, one-command setup | Slightly heavier than local Node + Postgres |
| D-07 | **UUID over auto-increment IDs** | No ID guessing, safe for future multi-user, distributed-friendly | Slightly larger storage, less readable |
| D-08 | **Time as string (HH:MM) over DateTime** | Reminder time is time-of-day only, no timezone complexity | Cannot do timezone-aware reminders without extra logic |
