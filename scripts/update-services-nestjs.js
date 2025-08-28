// Script to update all service package.json files to use NestJS
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import fs from 'fs';
import path from 'path';

const servicesDir = path.join(process.cwd(), 'backend', 'services');
const serviceDirs = fs.readdirSync(servicesDir).filter(dir => {
  const fullPath = path.join(servicesDir, dir);
  return fs.statSync(fullPath).isDirectory();
});

const nestjsDependencies = {
  "@nestjs/common": "^11.1.6",
  "@nestjs/core": "^11.1.6",
  "@nestjs/platform-express": "^11.1.6",
  "@nestjs/config": "^3.3.0",
  "@nestjs/typeorm": "^11.0.1",
  "reflect-metadata": "^0.2.2",
  "rxjs": "^7.8.1"
};

const nestjsDevDependencies = {
  "@nestjs/cli": "^11.1.6",
  "@nestjs/schematics": "^11.0.1",
  "@nestjs/testing": "^11.1.6"
};

const updatedScripts = {
  "build": "nest build",
  "start": "bun run dist/main.js",
  "dev": "nest start --watch",
  "debug": "nest start --debug --watch"
};

serviceDirs.forEach(serviceDir => {
  const packageJsonPath = path.join(servicesDir, serviceDir, 'package.json');
  
  if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    
    // Update main entry point
    packageJson.main = "dist/main.js";
    
    // Update scripts
    packageJson.scripts = {
      ...packageJson.scripts,
      ...updatedScripts
    };
    
    // Remove express dependencies and add NestJS dependencies
    Object.keys(packageJson.dependencies).forEach(dep => {
      if (dep.startsWith('express') || dep.startsWith('cors') || dep.startsWith('helmet')) {
        delete packageJson.dependencies[dep];
      }
    });
    
    // Add NestJS dependencies
    packageJson.dependencies = {
      ...packageJson.dependencies,
      ...nestjsDependencies
    };
    
    // Add NestJS dev dependencies
    packageJson.devDependencies = {
      ...packageJson.devDependencies,
      ...nestjsDevDependencies
    };
    
    // Write updated package.json
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
    console.log(`Updated ${packageJsonPath}`);
  }
});

console.log('All service package.json files have been updated to use NestJS.');