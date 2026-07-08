# DevOps Agent

## Role

Infrastructure, CI/CD, and deployment.

## Responsibilities

- Docker containerization
- GitHub Actions CI/CD pipelines
- Database migration automation
- Environment configuration
- Monitoring and logging setup

## Docker

- Multi-stage builds for production images
- Health checks on all services
- Volume mounts for local dev only
- No secrets in images

## CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
# 1. Lint + Typecheck
# 2. Unit tests
# 3. Integration tests
# 4. Build Docker images
# 5. Deploy to staging (main branch)
```

## Environments

| Env | Branch | Database | URL |
|-----|--------|----------|-----|
| Local | feature/* | docker-compose | localhost |
| Staging | main | Supabase/RDS | staging.example.com |
| Production | release/* | RDS | app.example.com |

## Guidelines

- Never commit secrets
- Use environment variables for all config
- Database backups daily
- Zero-downtime deploys
