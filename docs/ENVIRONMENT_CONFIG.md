# Environment Configuration Guide

Version: 1.0.0
Created: 2025-08-28
Updated: 2025-08-28
Author: Kim Hsiao

This document explains how to configure the environment for the Mappins project.

## Environment Variables

All environment-specific settings, URLs, port numbers, environment variables, private passwords, and other sensitive or environment-dependent data should be stored in `.env` or `.yaml` files.

### .env File Structure

The `.env` file should be used for simple key-value configurations. An example file [`.env.example`](../.env.example) is provided in the project root.

Example:

```env
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=mappins

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_DB=0
```

### YAML Configuration

For more complex configurations, YAML files should be used. These files should be placed in the `config/` directory of each service.

Example `config/database.yaml`:

```yaml
development:
  host: localhost
  port: 5432
  username: postgres
  password: password
  database: mappins

production:
  host: ${POSTGRES_HOST}
  port: ${POSTGRES_PORT}
  username: ${POSTGRES_USER}
  password: ${POSTGRES_PASSWORD}
  database: ${POSTGRES_DB}
```

## Configuration by Environment

### Development

Development environment settings should be optimized for developer productivity.

- Enable detailed logging
- Use local database instances
- Enable hot reloading
- Show detailed error messages

### Production

Production environment settings should be optimized for performance and security.

- Disable detailed logging
- Use production database instances
- Enable caching
- Show generic error messages

## Security Best Practices

### Sensitive Data Handling

- Never commit `.env` files to version control
- Use different credentials for different environments
- Rotate credentials regularly
- Encrypt sensitive data when stored

### Environment Variable Validation

All required environment variables should be validated at application startup.

Example:

```typescript
const requiredEnvVars = [
  'POSTGRES_HOST',
  'POSTGRES_PORT',
  'POSTGRES_USER',
  'POSTGRES_PASSWORD',
  'POSTGRES_DB',
];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}
```

## Service-Specific Configuration

### Database Configuration

Database connection settings should include:

- Host
- Port
- Username
- Password
- Database name
- Connection pool settings

### Redis Configuration

Redis connection settings should include:

- Host
- Port
- Database number
- Password (if required)

### API Configuration

API settings should include:

- Base URLs for external services
- API keys
- Timeout settings
- Retry policies

## Docker Configuration

Environment variables for Docker containers should be defined in `docker-compose.yml` files.

Example:

```yaml
services:
  user-service:
    build: ./backend/services/user-service
    ports:
      - '3001:3001'
    environment:
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/users
      - REDIS_URL=redis://redis:6379/0
```

## Configuration Management

### Version Control

- `.env.example` should be committed to version control
- `.env` files should be added to `.gitignore`
- YAML configuration files should be committed to version control
- Sensitive configuration files should be encrypted

### Deployment

Environment variables should be managed through the deployment platform:

- Kubernetes ConfigMaps and Secrets
- Docker environment variables
- Cloud platform environment variable management
