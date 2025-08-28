// Script to update NestJS versions in all service package.json files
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
  "@nestjs/common": "^10.0.0",
  "@nestjs/core": "^10.0.0",
  "@nestjs/platform-express": "^10.0.0",
  "@nestjs/config": "^3.0.0",
  "@nestjs/typeorm": "^10.0.0",
  "reflect-metadata": "^0.1.13",
  "rxjs": "^7.8.1"
};

const nestjsDevDependencies = {
  "@nestjs/cli": "^10.0.0",
  "@nestjs/schematics": "^10.0.0",
  "@nestjs/testing": "^10.0.0"
};

serviceDirs.forEach(serviceDir => {
  const packageJsonPath = path.join(servicesDir, serviceDir, 'package.json');
  
  if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    
    // Update NestJS dependencies
    Object.keys(nestjsDependencies).forEach(dep => {
      if (packageJson.dependencies[dep]) {
        packageJson.dependencies[dep] = nestjsDependencies[dep];
      }
    });
    
    // Update NestJS dev dependencies
    Object.keys(nestjsDevDependencies).forEach(dep => {
      if (packageJson.devDependencies[dep]) {
        packageJson.devDependencies[dep] = nestjsDevDependencies[dep];
      }
    });
    
    // Write updated package.json
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
    console.log(`Updated NestJS versions in ${packageJsonPath}`);
  }
});

console.log('All service package.json files have been updated with compatible NestJS versions.');