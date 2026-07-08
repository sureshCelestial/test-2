# PRD Analysis — Personal Habit Tracker

## Executive Summary

Single-user web application for creating, managing, and tracking personal habits. No authentication required. Premium, minimalistic, responsive UI built with React/TypeScript/Material UI + Node.js/Express/TypeScript + PostgreSQL. Docker-deployed.

---

## Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-01 | Create habits with name, description, category, frequency, reminder time, start date |
| FR-02 | Edit existing habits |
| FR-03 | Delete habits |
| FR-04 | Mark habits as completed (once per day, no duplicates) |
| FR-05 | Auto-calculate current streak, longest streak, total completions |
| FR-06 | Dashboard: summary cards (total, completed today, streak, completion %) |
| FR-07 | Dashboard: habit cards with streak display and complete/edit/delete actions |
| FR-08 | Dashboard: weekly and monthly completion percentages |
| FR-09 | Motivation section with streak messages |
| FR-10 | Empty state with welcome message and "Create Your First Habit" CTA |
| FR-11 | Search habits by name |
| FR-12 | Filter by category and frequency |
| FR-13 | Sort by name, streak, completion %, recently added |
| FR-14 | Habit details page with full info and stats |
| FR-15 | Frequency options: Daily, Weekdays, Weekends, Weekly, Custom Days |
| FR-16 | Extensible categories (Health, Fitness, Reading, Learning, Meditation, Productivity, Finance, Personal) |

---

## Non-functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-01 | Responsive design (desktop, tablet, mobile) |
| NFR-02 | Accessibility: keyboard nav, ARIA, semantic HTML, color contrast, focus indicators |
| NFR-03 | Security: Helmet, CORS, request validation, parameterized queries, error handling |
| NFR-04 | Logging: startup, requests (method, endpoint, status, time), errors, configurable levels |
| NFR-05 | Error handling: user-friendly messages, no stack trace exposure |
| NFR-06 | Unit + integration tests |
| NFR-07 | Modern UI: soft shadows, rounded corners, smooth transitions, professional typography |
| NFR-08 | Environment-based configuration |

---

## User Roles

| Role | Description |
|------|-------------|
| Primary User | Single individual building healthy habits. No multi-user support. No auth in V1. |

---

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Streak calculation edge cases (weekends, custom days, frequency changes) | High | Define clear streak rules upfront, thorough unit tests |
| No auth = no data isolation if deployed multi-user later | Medium | Design schema with user_id column for future migration |
| Reminder time feature needs notification mechanism | Low | MVP: store time only, no actual push notifications |
| Single-user assumption breaks if reused | Medium | Document clearly, schema supports future user_id |

---

## Assumptions

1. Single user deployment only — no auth required
2. Reminder time stored but no actual browser notifications in MVP
3. Categories are hardcoded initially, extensible later
4. Data persists in PostgreSQL
5. No data export/backup in MVP
6. No offline support in MVP

---

## Missing Requirements (Clarifications Needed)

1. When habit frequency changes mid-streak, how to handle existing streak data?
2. Can users backfill completions for past dates, or only mark today?
3. What happens to streaks on days where habit wasn't scheduled (e.g., weekend habit on Monday)?
4. Maximum number of habits per user?
5. Notification implementation — browser push, email, or just UI reminder?

**MVP Decision:** Only allow marking today's completion. Frequency change does not affect existing streak data. No backfill. Max 50 habits. No notifications — UI only.

---

## Database Entities

### Habit
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK, default gen_random_uuid() |
| name | VARCHAR(100) | NOT NULL |
| description | TEXT | NULLABLE |
| category | VARCHAR(50) | NOT NULL |
| frequency | VARCHAR(20) | NOT NULL (daily/weekdays/weekends/weekly/custom) |
| custom_days | INTEGER[] | NULLABLE (for frequency=custom, 0=Sun..6=Sat) |
| reminder_time | TIME | NOT NULL |
| start_date | DATE | NOT NULL |
| created_at | TIMESTAMP | DEFAULT NOW() |
| updated_at | TIMESTAMP | DEFAULT NOW() |

### HabitCompletion
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK, default gen_random_uuid() |
| habit_id | UUID | FK → habits.id ON DELETE CASCADE |
| completion_date | DATE | NOT NULL |
| created_at | TIMESTAMP | DEFAULT NOW() |
| UNIQUE | (habit_id, completion_date) | — |

---

## API List

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/habits | List all habits (with optional search/filter/sort) |
| GET | /api/habits/:id | Get habit details + stats |
| POST | /api/habits | Create new habit |
| PUT | /api/habits/:id | Update habit |
| DELETE | /api/habits/:id | Delete habit (cascade completions) |
| POST | /api/habits/:id/complete | Mark today's completion |
| DELETE | /api/habits/:id/complete | Undo today's completion |
| GET | /api/dashboard | Get dashboard stats |

---

## MVP Feature List

### Must Have (Demo-Ready)
1. **Habit CRUD** — create, read, update, delete habits
2. **Daily Completion** — mark/undo today's habit completion
3. **Streak Calculation** — current streak, longest streak, total completions
4. **Dashboard** — summary cards, habit cards, completion percentages
5. **Empty State** — welcome message + CTA
6. **Search & Filter** — by name, category, frequency
7. **Sort** — by name, streak, completion %, date added
8. **Responsive UI** — Material UI, works on all screen sizes
9. **Security Basics** — Helmet, CORS, validation
10. **Docker Setup** — docker-compose with app + PostgreSQL

### Nice to Have (Post-MVP)
- Browser push notifications
- Data export (CSV/JSON)
- Dark mode toggle
- Habit history calendar view
- Multi-user with authentication
- Charts and graphs for progress visualization
