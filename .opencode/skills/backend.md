# Backend Skill

## When to Use

Implementing API endpoints, database changes, or server-side logic.

## Checklist

- [ ] Define TypeScript interfaces for request/response
- [ ] Add Zod validation schema
- [ ] Create controller method
- [ ] Create service method (business logic)
- [ ] Add route definition
- [ ] Write unit tests for service
- [ ] Write integration tests for endpoint
- [ ] Update API documentation in Confluence

## File Paths

```
server/src/controllers/{resource}.controller.ts
server/src/services/{resource}.service.ts
server/src/routes/{resource}.routes.ts
server/src/middleware/validate.ts
server/src/types/{resource}.types.ts
db/migrations/{timestamp}_{description}.ts
```

## Error Handling

```typescript
// Throw AppError for expected errors
throw new AppError('NOT_FOUND', 'Habit not found');

// Use error middleware for unexpected errors
// Always return: { error: { code: string, message: string } }
```

## Database

- Use Prisma for ORM
- Migrations via `npx prisma migrate dev`
- Seed with `npx prisma db seed`
