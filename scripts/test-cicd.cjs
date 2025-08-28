#!/usr/bin/env node

// Test script to verify CI/CD setup
// This script checks if GitHub Actions workflow files are properly configured

const fs = require('fs');
const path = require('path');

console.log('Testing CI/CD setup...\n');

// Check if .github/workflows directory exists
const workflowsDir = path.join(process.cwd(), '.github', 'workflows');
if (!fs.existsSync(workflowsDir)) {
  console.error('❌ .github/workflows directory does not exist');
  process.exit(1);
}

console.log('✅ .github/workflows directory exists');

// Check if CI workflow file exists
const ciWorkflowFile = path.join(workflowsDir, 'ci.yml');
if (!fs.existsSync(ciWorkflowFile)) {
  console.error(
    '❌ CI workflow file (.github/workflows/ci.yml) does not exist'
  );
  process.exit(1);
}

console.log('✅ CI workflow file exists');

// Check if CD workflow file exists
const cdWorkflowFile = path.join(workflowsDir, 'cd.yml');
if (!fs.existsSync(cdWorkflowFile)) {
  console.error(
    '❌ CD workflow file (.github/workflows/cd.yml) does not exist'
  );
  process.exit(1);
}

console.log('✅ CD workflow file exists');

// Check if workflow files have proper YAML structure
try {
  const ciWorkflowContent = fs.readFileSync(ciWorkflowFile, 'utf8');
  const cdWorkflowContent = fs.readFileSync(cdWorkflowFile, 'utf8');

  // Basic check for YAML structure
  if (
    !ciWorkflowContent.includes('name:') ||
    !ciWorkflowContent.includes('on:')
  ) {
    console.error('❌ CI workflow file does not have proper YAML structure');
    process.exit(1);
  }

  if (
    !cdWorkflowContent.includes('name:') ||
    !cdWorkflowContent.includes('on:')
  ) {
    console.error('❌ CD workflow file does not have proper YAML structure');
    process.exit(1);
  }

  console.log('✅ Workflow files have proper YAML structure');
} catch (error) {
  console.error('❌ Error reading workflow files:', error.message);
  process.exit(1);
}

console.log('\nCI/CD setup test completed successfully!');
console.log('\nNext steps:');
console.log('1. Commit and push these changes to your repository');
console.log('2. Go to your GitHub repository settings');
console.log(
  '3. Add the required secrets (DOCKERHUB_USERNAME, DOCKERHUB_TOKEN) under Settings > Secrets and variables > Actions'
);
console.log('4. Push a change to trigger the CI/CD pipeline');
