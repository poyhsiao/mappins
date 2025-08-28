#!/usr/bin/env node

// Test script to verify Bun workspace setup
// This script checks if all workspace packages are properly linked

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

console.log('Testing Bun workspace setup...\n');

// Check if Bun is installed
console.log('1. Checking if Bun is installed...');
const bunCheck = runCommand('bun --version');
if (!bunCheck.success) {
  console.error('❌ Bun is not installed. Please install Bun first.');
  process.exit(1);
}
console.log(`✅ Bun version: ${bunCheck.output.trim()}\n`);

// List workspace packages
console.log('2. Listing workspace packages...');
const listPackages = runCommand('bun pm ls');
if (listPackages.success) {
  console.log('✅ Workspace packages:');
  console.log(listPackages.output);
} else {
  console.error('❌ Failed to list workspace packages:', listPackages.error);
}

console.log('Workspace setup test completed.');
