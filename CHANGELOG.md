# Changelog

Version: 1.0.0
Created: 2025-08-28
Updated: 2025-08-28
Author: Kim Hsiao

## [1.0.0] - 2025-08-28

### Added

- Initial project structure
- README.md with project overview and setup instructions
- CHANGELOG.md for tracking changes
- .gitignore file
- .editorconfig for consistent coding styles
- .env.example for environment variables
- Docker Compose configuration
- Basic directory structure for frontend, backend, docs, and scripts
- Bun runtime environment configuration
- Bun workspace setup for frontend and backend
- ESLint and Prettier code quality tools
- GitHub Actions CI/CD pipeline configuration
- Unit tests for frontend stores (mapStore and locationStore)
- Unit tests for shared utilities
- Test scripts for all packages
- Basic test files for mobile and desktop applications
- NestJS framework migration for all backend services
- DTOs and entities for user service
- NestJS modules structure for all services
- Comprehensive test suites for all services
- Scripts for automated NestJS structure generation
- Validation and verification scripts for NestJS structure

### Updated

- Replaced pnpm with Bun as the package manager and runtime environment
- Updated all package.json files to use Bun scripts
- Created Dockerfiles for all services using Bun
- Updated README.md to reflect Bun usage
- Updated documentation files (requirements.md, design.md, prd.md, tasks.md) to reflect Bun usage
- Updated CI/CD pipeline configuration to use Bun
- Updated test scripts to use Bun
- Fixed ESLint configuration for proper Node.js and browser environment handling
- Fixed code formatting issues with Prettier
- Completed Task 1.1 - Environment Setup in tasks.md
- Enhanced test configuration and added test files for verification
- Migrated all backend services from Express to NestJS framework
- Updated documentation to reflect NestJS usage instead of Express
- Updated package.json dependencies for all services to use NestJS
- Updated all service module structures to follow NestJS conventions
- Enhanced TypeScript configuration to support NestJS decorators and metadata

### Fixed

- Fixed GitHub Actions CI/CD pipeline errors (#17295270152, #17295270153)
- Enabled Docker image push in CD pipeline
- Removed non-existent frontend/admin service reference from docker-compose.yml
- Updated Bun setup action version in CI pipeline
- Fixed workspace configuration in package.json
- Added specific test scripts for all workspace packages
- Fixed GitHub Actions CI/CD pipeline errors (#17295486741, #17295486746)
- Corrected package name filters in test scripts
- Added missing test files for mobile and desktop applications
- Fixed glob patterns in lint-staged configuration
- Added missing source code files for all backend services
- Updated shared-utils package.json with build script
- Resolved dependency issues with NestJS packages
- Fixed module resolution issues in TypeScript configuration