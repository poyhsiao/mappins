#!/usr/bin/env node

// Test script to verify complete environment setup
// This script checks if all Task 1.1 requirements are met

const { execSync } = require('child_process');
const fs = require('fs');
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

console.log('Testing complete environment setup for Task 1.1...\n');

// 1. Check Docker Compose configuration
console.log('1. Checking Docker Compose configuration...');
const dockerComposeCheck = runCommand('docker-compose config');
if (dockerComposeCheck.success) {
  console.log('✅ Docker Compose configuration is valid');
} else {
  console.error(
    '❌ Docker Compose configuration is invalid:',
    dockerComposeCheck.error
  );
}

console.log('');

// 2. Check Bun runtime environment
console.log('2. Checking Bun runtime environment...');
const bunCheck = runCommand('bun --version');
if (bunCheck.success) {
  console.log(`✅ Bun is installed (version: ${bunCheck.output.trim()})`);
} else {
  console.log('ℹ️  Bun is not installed (this is OK if using pnpm/node)');
}

console.log('');

// 3. Check pnpm workspace setup
console.log('3. Checking pnpm workspace setup...');
const pnpmCheck = runCommand('pnpm --version');
if (!pnpmCheck.success) {
  console.error('❌ pnpm is not installed. Please install pnpm first.');
  process.exit(1);
}
console.log(`✅ pnpm is installed (version: ${pnpmCheck.output.trim()})`);

const pnpmList = runCommand('pnpm list -r --depth 0');
if (pnpmList.success) {
  console.log('✅ pnpm workspace is configured correctly');
  console.log('   Workspace packages:');
  pnpmList.output.split('\n').forEach(line => {
    if (line.trim() !== '') {
      console.log(`     ${line}`);
    }
  });
} else {
  console.error(
    '❌ pnpm workspace is not configured correctly:',
    pnpmList.error
  );
}

console.log('');

// 4. Check code quality tools
console.log('4. Checking code quality tools...');

// Check ESLint
const eslintCheck = runCommand('pnpm eslint --version');
if (eslintCheck.success) {
  console.log(`✅ ESLint is installed (version: ${eslintCheck.output.trim()})`);
} else {
  console.error('❌ ESLint is not installed:', eslintCheck.error);
}

// Check Prettier
const prettierCheck = runCommand('pnpm prettier --version');
if (prettierCheck.success) {
  console.log(
    `✅ Prettier is installed (version: ${prettierCheck.output.trim()})`
  );
} else {
  console.error('❌ Prettier is not installed:', prettierCheck.error);
}

console.log('');

// 5. Check CI/CD pipeline configuration
console.log('5. Checking CI/CD pipeline configuration...');

const workflowsDir = path.join(process.cwd(), '.github', 'workflows');
if (fs.existsSync(workflowsDir)) {
  console.log('✅ .github/workflows directory exists');

  const ciWorkflowFile = path.join(workflowsDir, 'ci.yml');
  const cdWorkflowFile = path.join(workflowsDir, 'cd.yml');

  if (fs.existsSync(ciWorkflowFile)) {
    console.log('✅ CI workflow file exists');
  } else {
    console.error('❌ CI workflow file does not exist');
  }

  if (fs.existsSync(cdWorkflowFile)) {
    console.log('✅ CD workflow file exists');
  } else {
    console.error('❌ CD workflow file does not exist');
  }
} else {
  console.error('❌ .github/workflows directory does not exist');
}

console.log('');

// 6. Check configuration files
console.log('6. Checking configuration files...');

const configFiles = [
  'package.json',
  'pnpm-workspace.yaml',
  'eslint.config.mjs',
  '.prettierrc',
  '.gitignore',
];

configFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.error(`❌ ${file} does not exist`);
  }
});

console.log('');

// Summary
console.log('Environment setup test completed!');
console.log('');
console.log('Next steps:');
console.log('1. If all checks passed, your development environment is ready!');
console.log('2. Run "docker-compose up -d" to start the services');
console.log('3. Run "pnpm dev" to start the development server');
console.log('4. Commit and push changes to trigger CI/CD pipeline');
