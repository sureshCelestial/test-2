# Docker Skill

## When to Use

Containerizing services, fixing Docker issues, or managing local dev environment.

## Services

| Service | Port | Purpose |
|---------|------|---------|
| app | 5173, 3001 | Frontend + Backend dev |
| db | 5432 | PostgreSQL |
| redis | 6379 | Caching (optional) |

## Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop and remove
docker-compose down -v

# Rebuild after changes
docker-compose build --no-cache app

# Database shell
docker-compose exec db psql -U postgres -d habit_tracker
```

## Dockerfile Pattern (Backend)

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
EXPOSE 3001
CMD ["node", "dist/index.js"]
```

## Guidelines

- Use `.dockerignore` to exclude node_modules, .git
- Multi-stage builds for smaller images
- Non-root user in production
- Health checks in docker-compose
