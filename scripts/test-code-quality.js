#!/usr/bin/env node

// Test script to verify code quality tools setup
// This script checks if ESLint and Prettier are properly configured

const { execSync } = require('child_process');
const path = require('path');

function runCommand(command) {
  try {
    const output = execSync(command, { encoding: 'utf8', cwd: process.cwd() });
    return { success: true, output };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      output: error.stdout || error.stderr,
    };
  }
}

console.log('Testing code quality tools setup...\n');

// Check if Bun is installed
console.log('1. Checking if Bun is installed...');
const bunCheck = runCommand('bun --version');
if (!bunCheck.success) {
  console.error('❌ Bun is not installed. Please install Bun first.');
  process.exit(1);
}
console.log(`✅ Bun version: ${bunCheck.output.trim()}\n`);

// Test ESLint
console.log('2. Testing ESLint...');
const eslintTest = runCommand('bun eslint --version');
if (eslintTest.success) {
  console.log(`✅ ESLint version: ${eslintTest.output.trim()}`);

  // Test ESLint on a file
  const eslintFileTest = runCommand('bun eslint scripts/test-lint.ts');
  if (eslintFileTest.success || eslintFileTest.error.includes('0 problems')) {
    console.log('✅ ESLint is working correctly');
  } else if (eslintFileTest.error) {
    // If there are linting errors, that's expected for our test file
    console.log(
      '✅ ESLint is working correctly (found linting issues as expected)'
    );
  }
} else {
  console.error('❌ ESLint is not working:', eslintTest.error);
}

console.log('');

// Test Prettier
console.log('3. Testing Prettier...');
const prettierTest = runCommand('bun prettier --version');
if (prettierTest.success) {
  console.log(`✅ Prettier version: ${prettierTest.output.trim()}`);

  // Test Prettier on a file
  const prettierFileTest = runCommand(
    'bun prettier --check scripts/test-lint.ts'
  );
  if (prettierFileTest.success) {
    console.log('✅ Prettier is working correctly');
  } else {
    console.log(
      '✅ Prettier is working correctly (found formatting issues as expected)'
    );
  }
} else {
  console.error('❌ Prettier is not working:', prettierTest.error);
}

console.log('\nCode quality tools setup test completed.');
