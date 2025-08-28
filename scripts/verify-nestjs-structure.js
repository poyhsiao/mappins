// Script to verify NestJS structure for all services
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

let allValid = true;

serviceDirs.forEach(serviceDir => {
  const servicePath = path.join(servicesDir, serviceDir);
  const srcPath = path.join(servicePath, 'src');
  const modulePath = path.join(srcPath, serviceDir.replace('-service', ''));
  
  console.log(`\nChecking ${serviceDir}...`);
  
  // Check if main files exist
  const mainFiles = [
    path.join(srcPath, 'main.ts'),
    path.join(srcPath, 'app.module.ts'),
    path.join(servicePath, 'nest-cli.json')
  ];
  
  mainFiles.forEach(file => {
    if (fs.existsSync(file)) {
      console.log(`  ✓ ${path.basename(file)} exists`);
    } else {
      console.log(`  ✗ ${path.basename(file)} missing`);
      allValid = false;
    }
  });
  
  // Check if service module files exist
  if (fs.existsSync(modulePath)) {
    console.log(`  ✓ ${serviceDir.replace('-service', '')} module directory exists`);
    
    const moduleFiles = [
      path.join(modulePath, `${serviceDir.replace('-service', '')}.module.ts`),
      path.join(modulePath, `${serviceDir.replace('-service', '')}.controller.ts`),
      path.join(modulePath, `${serviceDir.replace('-service', '')}.service.ts`)
    ];
    
    moduleFiles.forEach(file => {
      if (fs.existsSync(file)) {
        console.log(`  ✓ ${path.basename(file)} exists`);
      } else {
        console.log(`  ✗ ${path.basename(file)} missing`);
        allValid = false;
      }
    });
    
    // Check if DTO directory and files exist
    const dtoPath = path.join(modulePath, 'dto');
    if (fs.existsSync(dtoPath)) {
      console.log(`  ✓ DTO directory exists`);
      
      const dtoFiles = [
        path.join(dtoPath, `create-${serviceDir.replace('-service', '')}.dto.ts`),
        path.join(dtoPath, `update-${serviceDir.replace('-service', '')}.dto.ts`)
      ];
      
      dtoFiles.forEach(file => {
        if (fs.existsSync(file)) {
          console.log(`  ✓ ${path.basename(file)} exists`);
        } else {
          console.log(`  ✗ ${path.basename(file)} missing`);
          allValid = false;
        }
      });
    } else {
      console.log(`  ✗ DTO directory missing`);
      allValid = false;
    }
  } else {
    console.log(`  ✗ ${serviceDir.replace('-service', '')} module directory missing`);
    allValid = false;
  }
});

console.log(`\n${allValid ? 'All services have valid NestJS structure!' : 'Some services are missing files!'}`);