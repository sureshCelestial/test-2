# Confluence Skill

## When to Use

Creating or updating documentation, API specs, or architecture docs.

## Space: HBT

## Page Types

| Page | Content |
|------|---------|
| API Reference | Endpoint docs with request/response examples |
| Architecture | System design, diagrams, ADRs |
| Runbook | Operational procedures |
| Meeting Notes | Sprint ceremonies |

## Commands

- Create page: Use `atlassian_createConfluencePage`
- Update page: Use `atlassian_updateConfluencePage`
- Get page: Use `atlassian_getConfluencePage`
- Search: Use `atlassian_searchConfluenceUsingCql`
- Comments: Use `atlassian_createConfluenceFooterComment`

## API Documentation Format

```markdown
# Endpoint Name

## POST /api/habits

### Request
- **Headers:** Authorization: Bearer <token>
- **Body:** `{ name: string, frequency: "daily" | "weekly" }`

### Response (201)
- **Body:** `{ id: string, name: string, createdAt: string }`

### Errors
- 400: Invalid input
- 401: Unauthorized
```
