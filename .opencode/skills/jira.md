# Jira Skill

## When to Use

Working with Jira tickets, creating issues, or updating status.

## Project Key: HBT

## Ticket Types

| Type | Use For |
|------|---------|
| Story | User-facing feature |
| Bug | Defect to fix |
| Task | Technical work (refactor, config) |
| Spike | Research/investigation |

## Workflow States

```
To Do → In Progress → In Review → QA → Done
```

## Commands

- Create ticket: Use `atlassian_createJiraIssue` with projectKey=HBT
- Update ticket: Use `atlassian_editJiraIssue`
- Transition: Use `atlassian_transitionJiraIssue`
- Add comment: Use `atlassian_addCommentToJiraIssue`
- Link issues: Use `atlassian_createIssueLink`

## Commit Reference

Always reference ticket in commits:
```
feat(habits): add streak calculation

HBT-123
```

## PR Reference

Link PR to ticket using Jira smart commit:
```
HBT-123 #in-review
```
