# Testing Skill

## When to Use

Writing tests, fixing test failures, or improving test coverage.

## Test Types

| Type | Location | Tool | Run |
|------|----------|------|-----|
| Unit | `*.test.ts` | Vitest/Jest | `npm run test:unit` |
| Integration | `*.integration.test.ts` | Jest + Supertest | `npm run test:integration` |
| E2E | `e2e/*.test.ts` | Playwright | `npm run test:e2e` |

## Unit Test Structure

```typescript
describe('HabitService', () => {
  describe('calculateStreak', () => {
    it('should return 0 for no logs', () => { ... });
    it('should return 1 for single day log', () => { ... });
    it('should return streak for consecutive days', () => { ... });
    it('should reset streak on missed day', () => { ... });
  });
});
```

## Integration Test Structure

```typescript
describe('POST /api/habits/:id/log', () => {
  it('should log habit completion', async () => {
    const res = await request(app)
      .post('/api/habits/123/log')
      .set('Authorization', `Bearer ${token}`)
      .send({ date: '2024-01-15' });
    expect(res.status).toBe(201);
  });

  it('should return 401 without auth', async () => {
    const res = await request(app)
      .post('/api/habits/123/log')
      .send({ date: '2024-01-15' });
    expect(res.status).toBe(401);
  });
});
```

## Coverage Targets

- Statements: 80%+
- Branches: 75%+
- Functions: 80%+
- Lines: 80%+
