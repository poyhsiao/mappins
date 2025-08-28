// Script to update all service package.json files to include missing dependencies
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

const additionalDependencies = {
  "@nestjs/mapped-types": "^2.0.2",
  "class-validator": "^0.14.0",
  "class-transformer": "^0.5.1"
};

serviceDirs.forEach(serviceDir => {
  const packageJsonPath = path.join(servicesDir, serviceDir, 'package.json');
  
  if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    
    // Add additional dependencies
    packageJson.dependencies = {
      ...packageJson.dependencies,
      ...additionalDependencies
    };
    
    // Write updated package.json
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
    console.log(`Updated dependencies in ${packageJsonPath}`);
  }
});

console.log('All service package.json files have been updated with missing dependencies.');