# Backlog — Personal Habit Tracker

## Epic 1: BE — Backend Infrastructure & API

### BE-01: Backend Project Scaffolding
**Priority:** High | **Points:** 3 | **MVP:** Yes

**Summary:** Set up Node.js + Express + TypeScript project with basic server configuration.

**Description:**
Initialize the backend project with Express, TypeScript, and essential middleware. Configure tsconfig, ESLint, and create the entry point.

**Acceptance Criteria:**
- [ ] Express server starts on port 3001
- [ ] TypeScript compiles without errors
- [ ] Health check endpoint returns 200
- [ ] ESLint passes with zero errors
- [ ] Environment variables loaded via dotenv

**Definition of Ready:**
- [ ] Tech stack agreed (Express + TypeScript)
- [ ] Port and env config defined

**Definition of Done:**
- [ ] Code compiles and runs
- [ ] Health endpoint responds
- [ ] Lint passes
- [ ] PR merged to main

**Dependencies:** None

---

### BE-02: Database Setup & Schema
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Set up Prisma ORM with PostgreSQL, create Habit and HabitCompletion schema.

**Description:**
Configure Prisma with PostgreSQL. Define the database schema with Habit and HabitCompletion models. Run initial migration. Create seed data.

**Acceptance Criteria:**
- [ ] Prisma schema defines Habit and HabitCompletion models
- [ ] Migration runs successfully
- [ ] Prisma Client generates correctly
- [ ] Seed script creates sample habits
- [ ] Database connection works via environment variable

**Definition of Ready:**
- [ ] Schema design finalized in TECHNICAL_DESIGN.md
- [ ] PostgreSQL accessible

**Definition of Done:**
- [ ] Migration applied
- [ ] Seed data works
- [ ] PR merged to main

**Dependencies:** BE-01

---

### BE-03: Habit CRUD API
**Priority:** High | **Points:** 8 | **MVP:** Yes

**Summary:** Implement GET, POST, PUT, DELETE endpoints for habits with Zod validation.

**Description:**
Create routes, controllers, and services for full CRUD operations on habits. Include input validation with Zod, proper error responses, and Prisma queries.

**Acceptance Criteria:**
- [ ] GET /api/habits returns list of habits with streak stats
- [ ] GET /api/habits/:id returns single habit with full stats
- [ ] POST /api/habits creates habit, returns 201
- [ ] PUT /api/habits/:id updates habit, returns 200
- [ ] DELETE /api/habits/:id deletes habit and completions, returns 200
- [ ] All endpoints validate input with Zod
- [ ] Invalid input returns 400 with error details
- [ ] Non-existent habit returns 404

**Definition of Ready:**
- [ ] BE-02 complete
- [ ] API design finalized in TECHNICAL_DESIGN.md

**Definition of Done:**
- [ ] All endpoints work
- [ ] Validation works
- [ ] Unit tests for service layer
- [ ] Integration tests for endpoints
- [ ] PR merged to main

**Dependencies:** BE-01, BE-02

---

### BE-04: Streak Calculation Logic
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Implement streak calculation: current streak, longest streak, total completions, completion percentage.

**Description:**
Create a utility module that calculates streaks based on habit frequency and completion history. Handle edge cases for different frequency types.

**Acceptance Criteria:**
- [ ] Current streak counts consecutive completed days (respecting frequency)
- [ ] Longest streak preserved across time
- [ ] Total completions counted
- [ ] Completion percentage calculated (completed / scheduled days)
- [ ] Handles daily, weekdays, weekends, weekly, custom frequencies
- [ ] Missing a scheduled day resets current streak

**Definition of Ready:**
- [ ] Streak rules documented
- [ ] Edge cases identified

**Definition of Done:**
- [ ] Unit tests cover all frequency types
- [ ] Edge cases tested (no completions, single day, gaps)
- [ ] PR merged to main

**Dependencies:** BE-02

---

### BE-05: Habit Completion API
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Implement POST /api/habits/:id/complete and DELETE endpoints for marking/undoing completions.

**Description:**
Create endpoints to mark a habit as completed for today and to undo that completion. Prevent duplicate completions for the same day.

**Acceptance Criteria:**
- [ ] POST /api/habits/:id/complete creates completion for today
- [ ] Duplicate completion returns 409 Conflict
- [ ] DELETE /api/habits/:id/complete removes today's completion
- [ ] Deleting a habit cascades to completions
- [ ] Completion updates streak data

**Definition of Ready:**
- [ ] BE-03 complete
- [ ] BE-04 complete

**Definition of Done:**
- [ ] Endpoints work
- [ ] Duplicate prevention works
- [ ] Cascade delete works
- [ ] Integration tests pass
- [ ] PR merged to main

**Dependencies:** BE-03, BE-04

---

### BE-06: Dashboard Stats API
**Priority:** High | **Points:** 3 | **MVP:** Yes

**Summary:** Implement GET /api/dashboard returning aggregate statistics.

**Description:**
Create endpoint that calculates and returns dashboard statistics: total habits, completed today, overall streak, completion percentages.

**Acceptance Criteria:**
- [ ] GET /api/dashboard returns DashboardStats object
- [ ] Stats include: totalHabits, completedToday, currentHighestStreak, overallCompletionPercentage
- [ ] Weekly and monthly completion percentages calculated
- [ ] Response matches TypeScript interface

**Definition of Ready:**
- [ ] BE-03, BE-04, BE-05 complete

**Definition of Done:**
- [ ] Endpoint returns correct stats
- [ ] Integration tests pass
- [ ] PR merged to main

**Dependencies:** BE-03, BE-04, BE-05

---

### BE-07: Search & Filter API
**Priority:** Medium | **Points:** 3 | **MVP:** Yes

**Summary:** Add query parameters to GET /api/habits for search, filter, and sort.

**Description:**
Extend the habits list endpoint to support search by name, filter by category/frequency, and sort by name/streak/completion/recent.

**Acceptance Criteria:**
- [ ] ?q=searchterm filters by name (case-insensitive)
- [ ] ?category=health filters by category
- [ ] ?frequency=daily filters by frequency
- [ ] ?sort=streak sorts by current streak
- [ ] Query params are optional and combinable

**Definition of Ready:**
- [ ] BE-03 complete

**Definition of Done:**
- [ ] All query params work
- [ ] Combinations work
- [ ] Unit tests for query building
- [ ] PR merged to main

**Dependencies:** BE-03

---

### BE-08: Middleware (Validation, Errors, Logging, Security)
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Implement middleware for Zod validation, centralized error handling, request logging, Helmet, and CORS.

**Description:**
Create reusable middleware for input validation, error handling with consistent error responses, request logging (method, endpoint, status, time), Helmet security headers, and CORS configuration.

**Acceptance Criteria:**
- [ ] Zod validation middleware validates request bodies and params
- [ ] Error handler catches all errors, returns consistent { error: { code, message } } shape
- [ ] No stack traces in production responses
- [ ] Logger logs method, endpoint, status code, response time
- [ ] Helmet adds security headers
- [ ] CORS configurable via environment variable

**Definition of Ready:**
- [ ] Error shape defined in TECHNICAL_DESIGN.md

**Definition of Done:**
- [ ] All middleware functional
- [ ] Error responses consistent
- [ ] Logging outputs to console
- [ ] PR merged to main

**Dependencies:** BE-01

---

### BE-09: Backend Tests
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Write unit tests for services and integration tests for all API endpoints.

**Description:**
Create comprehensive test suite using Jest + Supertest. Unit test the streak calculation logic and service layer. Integration test all API endpoints.

**Acceptance Criteria:**
- [ ] Unit tests for streak calculation (all frequency types)
- [ ] Unit tests for service methods
- [ ] Integration tests for all 8 API endpoints
- [ ] Tests cover happy path + error cases
- [ ] Coverage ≥ 80% statements

**Definition of Ready:**
- [ ] BE-03 through BE-08 complete

**Definition of Done:**
- [ ] All tests pass
- [ ] Coverage meets target
- [ ] CI pipeline runs tests
- [ ] PR merged to main

**Dependencies:** BE-03, BE-04, BE-05, BE-06, BE-07, BE-08

---

## Epic 2: FE — Frontend UI & Integration

### FE-01: Frontend Project Scaffolding
**Priority:** High | **Points:** 3 | **MVP:** Yes

**Summary:** Set up React + TypeScript + Vite project with Material UI and React Query.

**Description:**
Initialize the frontend project with Vite, React 18, TypeScript, Material UI, React Query, and React Router. Configure routing and base theme.

**Acceptance Criteria:**
- [ ] Vite dev server starts on port 5173
- [ ] React app renders without errors
- [ ] Material UI theme configured
- [ ] React Router configured with routes
- [ ] TypeScript compiles cleanly

**Definition of Ready:**
- [ ] Tech stack agreed

**Definition of Done:**
- [ ] App renders
- [ ] Routes work
- [ ] Lint passes
- [ ] PR merged to main

**Dependencies:** None

---

### FE-02: Theme & Layout Component
**Priority:** High | **Points:** 3 | **MVP:** Yes

**Summary:** Create MUI theme (colors, typography, shadows) and responsive Layout wrapper.

**Description:**
Define a premium, minimalistic Material UI theme. Create Layout component with navigation and content area. Ensure responsive behavior.

**Acceptance Criteria:**
- [ ] Theme defines primary/secondary colors, typography, shape
- [ ] Layout component wraps all pages
- [ ] Navigation works (sidebar or top bar)
- [ ] Layout responsive on desktop, tablet, mobile
- [ ] Soft shadows, rounded corners, smooth transitions

**Definition of Ready:**
- [ ] FE-01 complete

**Definition of Done:**
- [ ] Theme applied
- [ ] Layout renders
- [ ] Responsive on all breakpoints
- [ ] PR merged to main

**Dependencies:** FE-01

---

### FE-03: Dashboard Page with Summary Cards
**Priority:** High | **Points:** 8 | **MVP:** Yes

**Summary:** Build dashboard page with summary cards, habit list, progress section, and motivation section.

**Description:**
Create the main dashboard page showing 4 summary cards (total habits, completed today, streak, completion %), list of habit cards, weekly/monthly progress, and motivational text.

**Acceptance Criteria:**
- [ ] 4 summary cards display correct stats
- [ ] Habit cards list all habits
- [ ] Progress section shows weekly/monthly %
- [ ] Motivation section shows streak-based messages
- [ ] Empty state shows when no habits exist
- [ ] Data fetched from API via React Query

**Definition of Ready:**
- [ ] FE-01, FE-02 complete
- [ ] BE-06 complete

**Definition of Done:**
- [ ] Dashboard renders with data
- [ ] Empty state works
- [ ] Responsive
- [ ] PR merged to main

**Dependencies:** FE-01, FE-02, BE-06

---

### FE-04: Habit Card Component
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Create reusable HabitCard component showing habit info, streaks, and action buttons.

**Description:**
Build a card component displaying habit name, category, frequency, reminder time, current streak, longest streak, today's status, and complete/edit/delete buttons.

**Acceptance Criteria:**
- [ ] Displays all habit fields
- [ ] Complete button marks habit done (calls API)
- [ ] Complete button disabled when already completed today
- [ ] Edit button navigates to edit form
- [ ] Delete button confirms then deletes
- [ ] Card responsive

**Definition of Ready:**
- [ ] FE-01 complete
- [ ] BE-03 complete

**Definition of Done:**
- [ ] Component renders correctly
- [ ] All buttons functional
- [ ] Responsive
- [ ] PR merged to main

**Dependencies:** FE-01, BE-03

---

### FE-05: Empty State Component
**Priority:** Medium | **Points:** 2 | **MVP:** Yes

**Summary:** Create welcoming empty state with illustration, message, and "Create Your First Habit" CTA.

**Description:**
Build empty state component shown when no habits exist. Include friendly welcome, description, icon/illustration, and primary CTA button.

**Acceptance Criteria:**
- [ ] Shows welcome message
- [ ] Shows app description
- [ ] Shows icon or illustration
- [ ] CTA button navigates to habit form
- [ ] Feels welcoming, not empty

**Definition of Ready:**
- [ ] FE-01 complete

**Definition of Done:**
- [ ] Component renders
- [ ] CTA navigates correctly
- [ ] PR merged to main

**Dependencies:** FE-01

---

### FE-06: Add/Edit Habit Form
**Priority:** High | **Points:** 8 | **MVP:** Yes

**Summary:** Create form page for creating and editing habits with all fields and validation.

**Description:**
Build a form page with fields: name, description, category (dropdown), frequency (dropdown), custom days (conditional), reminder time (time picker), start date (date picker). Support both create and edit modes.

**Acceptance Criteria:**
- [ ] All fields present and labeled
- [ ] Category dropdown with all 8 categories
- [ ] Frequency dropdown with 5 options
- [ ] Custom days selector appears when frequency=custom
- [ ] Time picker for reminder
- [ ] Date picker for start date
- [ ] Client-side validation (name required, max 100 chars)
- [ ] Submit calls POST (create) or PUT (edit) API
- [ ] Success navigates back to dashboard
- [ ] Errors displayed inline

**Definition of Ready:**
- [ ] FE-01 complete
- [ ] BE-03 complete

**Definition of Done:**
- [ ] Create mode works
- [ ] Edit mode pre-fills correctly
- [ ] Validation works
- [ ] Responsive
- [ ] PR merged to main

**Dependencies:** FE-01, BE-03

---

### FE-07: Habit Details Page
**Priority:** Medium | **Points:** 5 | **MVP:** Yes

**Summary:** Create detail page showing full habit info, streaks, completion history, and actions.

**Description:**
Build a page displaying all habit details: name, description, category, frequency, reminder time, start date, current streak, longest streak, total completions, completion %. Include mark complete, edit, delete actions.

**Acceptance Criteria:**
- [ ] Displays all habit fields
- [ ] Shows streak and completion stats
- [ ] Mark Complete button works
- [ ] Edit button navigates to form
- [ ] Delete button confirms then deletes
- [ ] Back navigation to dashboard

**Definition of Ready:**
- [ ] FE-01 complete
- [ ] BE-02 complete

**Definition of Done:**
- [ ] Page renders with correct data
- [ ] Actions work
- [ ] Responsive
- [ ] PR merged to main

**Dependencies:** FE-01, BE-02

---

### FE-08: Search & Filter Component
**Priority:** Medium | **Points:** 5 | **MVP:** Yes

**Summary:** Build search bar, category filter, frequency filter, and sort controls.

**Description:**
Create a search/filter bar with text search input, category dropdown, frequency dropdown, and sort options. Wire to API query parameters.

**Acceptance Criteria:**
- [ ] Search input filters by habit name
- [ ] Category filter dropdown
- [ ] Frequency filter dropdown
- [ ] Sort by: name, streak, completion, recent
- [ ] Filters update URL query params
- [ ] Filters reset button
- [ ] Results update in real-time

**Definition of Ready:**
- [ ] FE-01 complete
- [ ] BE-07 complete

**Definition of Done:**
- [ ] All filters work
- [ ] URL reflects filters
- [ ] Responsive
- [ ] PR merged to main

**Dependencies:** FE-01, BE-07

---

### FE-09: API Service Layer & React Query Hooks
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Create service layer for API calls and React Query hooks for data management.

**Description:**
Create habitService with all API methods. Create useHabits hook with React Query for caching, refetching, and optimistic updates.

**Acceptance Criteria:**
- [ ] habitService has methods for all 8 endpoints
- [ ] useHabits hook provides data, loading, error states
- [ ] Mutations trigger automatic refetch
- [ ] Optimistic updates for complete/uncomplete
- [ ] Error handling in hooks

**Definition of Ready:**
- [ ] FE-01 complete
- [ ] All BE endpoints defined

**Definition of Done:**
- [ ] All API calls work
- [ ] Caching works
- [ ] Optimistic updates work
- [ ] PR merged to main

**Dependencies:** FE-01

---

### FE-10: Responsive Design Polish
**Priority:** Medium | **Points:** 3 | **MVP:** Yes

**Summary:** Final responsive design pass across all pages and components.

**Description:**
Review all pages and components for responsive behavior. Fix layout issues, adjust spacing, ensure touch targets on mobile.

**Acceptance Criteria:**
- [ ] Dashboard works on mobile (320px+)
- [ ] Form works on mobile
- [ ] Navigation adapts (hamburger menu on mobile)
- [ ] Cards stack vertically on small screens
- [ ] Touch targets ≥ 44px on mobile

**Definition of Ready:**
- [ ] FE-03 through FE-08 complete

**Definition of Done:**
- [ ] All pages responsive
- [ ] Tested on mobile viewport
- [ ] PR merged to main

**Dependencies:** FE-03, FE-04, FE-05, FE-06, FE-07, FE-08

---

### FE-11: Frontend Tests
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Write unit tests for components and hooks using Vitest + React Testing Library.

**Description:**
Create test suite for key components and hooks. Test rendering, user interactions, API integration mocking.

**Acceptance Criteria:**
- [ ] HabitCard renders correctly, handles clicks
- [ ] HabitForm validates and submits
- [ ] Dashboard shows stats and empty state
- [ ] useHabits hook works with mocked API
- [ ] Coverage ≥ 80% statements

**Definition of Ready:**
- [ ] FE-03 through FE-09 complete

**Definition of Done:**
- [ ] All tests pass
- [ ] Coverage meets target
- [ ] PR merged to main

**Dependencies:** FE-03, FE-04, FE-05, FE-06, FE-07, FE-08, FE-09

---

## Epic 3: DO — DevOps & Infrastructure

### DO-01: Docker Setup
**Priority:** High | **Points:** 5 | **MVP:** Yes

**Summary:** Create Dockerfile for backend, docker-compose.yml with app + PostgreSQL.

**Description:**
Create multi-stage Dockerfile for the backend. Create docker-compose.yml with services: app (backend), db (PostgreSQL), and client (Vite dev). Include health checks and volume mounts.

**Acceptance Criteria:**
- [ ] docker-compose up starts all services
- [ ] Backend accessible on port 3001
- [ ] Frontend accessible on port 5173
- [ ] PostgreSQL accessible on port 5432
- [ ] Health checks pass
- [ ] Database persists across restarts (volume)

**Definition of Ready:**
- [ ] BE-01, FE-01 complete

**Definition of Done:**
- [ ] All services start
- [ ] Health checks pass
- [ ] README updated
- [ ] PR merged to main

**Dependencies:** BE-01, FE-01

---

### DO-02: GitHub Actions CI Pipeline
**Priority:** Medium | **Points:** 3 | **MVP:** Yes

**Summary:** Create CI workflow: lint, typecheck, test, build on PR.

**Description:**
Create .github/workflows/ci.yml that runs on PR to main. Steps: install deps, lint, typecheck, test, build.

**Acceptance Criteria:**
- [ ] Workflow triggers on PR to main
- [ ] Lint passes
- [ ] Typecheck passes
- [ ] Unit tests run
- [ ] Build succeeds
- [ ] Status checks required for merge

**Definition of Ready:**
- [ ] Repository on GitHub

**Definition of Done:**
- [ ] Pipeline runs on PR
- [ ] All steps pass
- [ ] PR merged to main

**Dependencies:** None

---

### DO-03: Environment Configuration
**Priority:** Medium | **Points:** 2 | **MVP:** Yes

**Summary:** Create .env.example files for backend and frontend with all required variables.

**Description:**
Document all environment variables in .env.example files. Include DATABASE_URL, PORT, LOG_LEVEL, CORS_ORIGIN, VITE_API_URL.

**Acceptance Criteria:**
- [ ] server/.env.example with all BE variables
- [ ] client/.env.example with FE variables
- [ ] README documents all variables
- [ ] No secrets committed

**Definition of Ready:**
- [ ] BE-01, FE-01 complete

**Definition of Done:**
- [ ] .env.example files exist
- [ ] App reads from env vars
- [ ] PR merged to main

**Dependencies:** BE-01, FE-01

---

## MVP Stories Summary

### Backend (MVP)
| Story | Points | Priority |
|-------|--------|----------|
| BE-01: Backend Scaffolding | 3 | High |
| BE-02: Database Setup | 5 | High |
| BE-03: Habit CRUD API | 8 | High |
| BE-04: Streak Logic | 5 | High |
| BE-05: Completion API | 5 | High |
| BE-06: Dashboard API | 3 | High |
| BE-07: Search & Filter | 3 | Medium |
| BE-08: Middleware | 5 | High |
| BE-09: Backend Tests | 5 | High |
| **Total** | **42** | |

### Frontend (MVP)
| Story | Points | Priority |
|-------|--------|----------|
| FE-01: Frontend Scaffolding | 3 | High |
| FE-02: Theme & Layout | 3 | High |
| FE-03: Dashboard Page | 8 | High |
| FE-04: Habit Card | 5 | High |
| FE-05: Empty State | 2 | Medium |
| FE-06: Add/Edit Form | 8 | High |
| FE-07: Habit Details | 5 | Medium |
| FE-08: Search & Filter | 5 | Medium |
| FE-09: API Service Layer | 5 | High |
| FE-10: Responsive Polish | 3 | Medium |
| FE-11: Frontend Tests | 5 | High |
| **Total** | **52** | |

### DevOps (MVP)
| Story | Points | Priority |
|-------|--------|----------|
| DO-01: Docker Setup | 5 | High |
| DO-02: CI Pipeline | 3 | Medium |
| DO-03: Env Configuration | 2 | Medium |
| **Total** | **10** | |

### Grand Total: **104 Story Points**
