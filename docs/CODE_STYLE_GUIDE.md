# Code Style Guide

Version: 1.0.0
Created: 2025-08-28
Updated: 2025-08-28
Author: Kim Hsiao

This document outlines the coding standards and style guidelines for the Mappins project.

## General Principles

1. **Clarity over cleverness** - Write code that is easy to understand
2. **Consistency** - Follow the existing patterns in the codebase
3. **Simplicity** - Keep it simple and avoid unnecessary complexity
4. **Documentation** - Comment your code appropriately

## Language

All code and documentation must be written in English.

## File Structure

### Version Information

All files should include version information at the top:

```javascript
// File Description
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao
```

## Naming Conventions

### Files and Directories

- Use lowercase letters
- Use hyphens to separate words (kebab-case)
- Use descriptive names

Examples:

- `user-service/`
- `map-view.tsx`
- `database-config.ts`

### Variables and Functions

- Use camelCase for variables and functions
- Use descriptive names
- Boolean variables should start with `is`, `has`, or `can`

Examples:

- `userName`
- `getUserById()`
- `isActive`
- `hasPermission`

### Classes and Components

- Use PascalCase for classes and components
- Use nouns for class names
- Use descriptive names

Examples:

- `UserService`
- `MapView`
- `LocationEditor`

### Constants

- Use UPPER_SNAKE_CASE for constants
- Use descriptive names

Examples:

- `MAX_RETRY_ATTEMPTS`
- `DEFAULT_PAGE_SIZE`

## Code Organization

### Imports

- Group imports logically
- Separate external and internal imports with a blank line
- Sort imports alphabetically within each group

Example:

```typescript
// External imports
import express from 'express';
import { v4 as uuidv4 } from 'uuid';

// Internal imports
import { UserService } from '@services/userService';
import { logger } from '@utils/logger';
```

### Function Organization

- Place helper functions below the main function that uses them
- Group related functions together
- Use clear and descriptive function names

## Comments

### General Rules

- Write comments in English
- Keep comments up to date with code changes
- Focus comments on explaining "why" rather than "what"
- Remove commented-out code

### File Headers

All files should include a header with version information:

```typescript
// User Service
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao
```

### Function Comments

Use JSDoc-style comments for functions:

```typescript
/**
 * Creates a new user with the provided data
 * @param userData - The data for the new user
 * @returns The created user object
 */
async function createUser(userData: UserData): Promise<User> {
  // Implementation
}
```

### Inline Comments

Use inline comments sparingly and only when necessary to explain complex logic:

```typescript
// Calculate the haversine distance between two points
const distance = 2 * Math.asin(Math.sqrt(a));
```

## Error Handling

- Always handle errors appropriately
- Use try/catch blocks for asynchronous operations
- Log errors with sufficient context
- Provide meaningful error messages to users

Example:

```typescript
try {
  const user = await userService.getUserById(id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
} catch (error) {
  logger.error('Error fetching user:', error);
  res.status(500).json({ error: 'Internal server error' });
}
```

## Testing

- Write unit tests for all new functionality
- Use descriptive test names
- Test both positive and negative cases
- Keep tests focused and isolated

Example:

```typescript
describe('UserService', () => {
  describe('getUserById', () => {
    it('should return a user when given a valid ID', async () => {
      // Test implementation
    });

    it('should return null when given an invalid ID', async () => {
      // Test implementation
    });
  });
});
```

## Security

- Never commit sensitive information (passwords, API keys, etc.)
- Validate and sanitize all user input
- Use parameterized queries to prevent SQL injection
- Implement proper authentication and authorization

## Performance

- Avoid unnecessary computations
- Use efficient algorithms and data structures
- Minimize database queries
- Cache appropriately
