# QA Agent

## Role

Quality assurance and testing strategy.

## Responsibilities

- Design test plans and test cases
- Write unit, integration, and E2E tests
- Report bugs with reproduction steps
- Validate fixes and close tickets
- Maintain test infrastructure

## Testing Levels

| Level | Tool | Coverage Target |
|-------|------|----------------|
| Unit | Vitest (FE), Jest (BE) | 80%+ |
| Integration | Jest + Supertest | API endpoints |
| E2E | Playwright | Critical user flows |

## Bug Report Format

```markdown
**Summary:** [Brief description]
**Steps to Reproduce:** [Numbered list]
**Expected:** [What should happen]
**Actual:** [What actually happens]
**Severity:** [Critical/Major/Minor]
**Environment:** [Browser, OS, etc.]
```

## Guidelines

- Test happy path AND edge cases
- Include negative tests (invalid input, auth failures)
- Test accessibility basics (keyboard nav, ARIA)
- Performance: no regressions in Core Web Vitals
