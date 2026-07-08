# Resume Execution

## Continuing Previous Work

### 1. Restore Context
- Check git log for recent commits
- Review any open PRs
- Read Jira ticket comments
- Check TODO/FIXME in code

### 2. Assess State
- What was completed?
- What was in progress?
- Are there failing tests?
- Any uncommitted changes?

### 3. Continue
- Pick up where you left off
- Complete any half-done work
- Fix any issues from last session
- Update ticket status

## Quick Checks

```bash
# See recent changes
git log --oneline -10

# Check working tree
git status

# See uncommitted changes
git diff

# Check test results
npm test

# Check for lint issues
npm run lint
```

## State Recovery
- If branch exists, continue on it
- If PR is open, address feedback
- If ticket is blocked, check comments
