# Contributing to Mappins

Version: 1.0.0
Created: 2025-08-28
Updated: 2025-08-28
Author: Kim Hsiao

Thank you for your interest in contributing to Mappins! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Please treat all contributors and users with respect and kindness.

## Getting Started

1. Fork the repository
2. Clone your forked repository
3. Create a new branch for your feature or bug fix
4. Make your changes
5. Write tests if applicable
6. Commit your changes
7. Push to your forked repository
8. Create a pull request

## Development Setup

### Prerequisites

- Bun 1.x (runtime environment and package manager)
- Docker 25.x
- Docker Compose 2.x

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd mappins

# Install dependencies for each service
bun install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Start the development environment
docker-compose up -d
```

## Project Structure

The project is organized into several main directories:

- `frontend/` - Contains all frontend applications
  - `web/` - Web application (React + TypeScript + Vite)
  - `mobile/` - Mobile application (React Native + Expo)
  - `desktop/` - Desktop application (Electron)
- `backend/` - Contains all backend services
  - `services/` - Individual microservices
  - `packages/` - Shared packages
- `docs/` - Documentation
- `scripts/` - Utility scripts

## Coding Standards

### Language

All code and documentation should be written in English.

### Comments

All code files should include appropriate and effective comments written in English.

### Code Style

- Use 2 spaces for indentation
- Follow the existing code style in the project
- Use meaningful variable and function names
- Write clear and concise comments

### Commit Messages

Follow the conventional commit format:

- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for code style changes
- `refactor:` for code refactoring
- `test:` for adding or updating tests
- `chore:` for maintenance tasks

Example:

```
feat: add user authentication service

- Implement user registration
- Implement user login
- Add JWT token generation
```

## Pull Request Process

1. Ensure your code follows the coding standards
2. Write clear and descriptive pull request titles
3. Include a detailed description of the changes
4. Reference any related issues
5. Ensure all tests pass
6. Request review from maintainers

## Testing

- Write unit tests for new features
- Ensure existing tests pass before submitting a pull request
- Use appropriate testing frameworks for each service

## Reporting Issues

If you find a bug or have a feature request, please create an issue on GitHub with:

1. A clear and descriptive title
2. A detailed description of the issue
3. Steps to reproduce (for bugs)
4. Expected and actual behavior
5. Screenshots or code examples (if applicable)

## License

By contributing to Mappins, you agree that your contributions will be licensed under the MIT License.
