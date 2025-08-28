#!/usr/bin/env bun

/**
 * Test script to verify ESLint and Prettier setup
 * Version: 1.0.0
 * Created: 2025-08-28
 * Updated: 2025-08-28
 * Author: Kim Hsiao
 */

// This is a test file with intentional style issues to verify ESLint and Prettier work correctly

const testFunction = (param: string) => {
  console.log(param); // Extra spaces - Prettier should fix this
  return param.length;
};

// Intentionally unused variable to test ESLint
const unusedVariable = 'test';

// Intentionally using console.log to test ESLint warning
console.log(testFunction('Hello, world!'));

export default testFunction;
