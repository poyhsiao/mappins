// Script to generate basic NestJS structure for all remaining services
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

// Services that already have NestJS structure
const completedServices = ['user-service', 'location-service'];

// Services that need NestJS structure
const remainingServices = serviceDirs.filter(service => !completedServices.includes(service));

// Function to create directory if it doesn't exist
function createDirIfNotExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Function to create file if it doesn't exist
function createFileIfNotExists(filePath, content) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content);
  }
}

// Service module template
function getServiceModuleTemplate(serviceName) {
  // Remove "-service" suffix and capitalize first letter
  const moduleName = serviceName.charAt(0).toUpperCase() + serviceName.slice(1, serviceName.indexOf('-'));
  
  return `// ${moduleName} Module
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { Module } from '@nestjs/common';

@Module({
  controllers: [],
  providers: [],
  exports: [],
})
export class ${moduleName}Module {}
`;
}

// Service controller template
function getServiceControllerTemplate(serviceName) {
  // Remove "-service" suffix and capitalize first letter
  const moduleName = serviceName.charAt(0).toUpperCase() + serviceName.slice(1, serviceName.indexOf('-'));
  
  return `// ${moduleName} Controller
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { Controller } from '@nestjs/common';

@Controller('${serviceName.replace('-service', '')}s')
export class ${moduleName}Controller {}
`;
}

// Service service template
function getServiceProviderTemplate(serviceName) {
  // Remove "-service" suffix and capitalize first letter
  const moduleName = serviceName.charAt(0).toUpperCase() + serviceName.slice(1, serviceName.indexOf('-'));
  
  return `// ${moduleName} Service
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { Injectable } from '@nestjs/common';

@Injectable()
export class ${moduleName}Service {}
`;
}

// DTO templates
function getCreateDtoTemplate(serviceName) {
  // Remove "-service" suffix and capitalize first letter
  const moduleName = serviceName.charAt(0).toUpperCase() + serviceName.slice(1, serviceName.indexOf('-'));
  
  return `// Create ${moduleName} DTO
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { IsString } from 'class-validator';

export class Create${moduleName}Dto {
  @IsString()
  name: string;
}
`;
}

function getUpdateDtoTemplate(serviceName) {
  // Remove "-service" suffix and capitalize first letter
  const moduleName = serviceName.charAt(0).toUpperCase() + serviceName.slice(1, serviceName.indexOf('-'));
  
  return `// Update ${moduleName} DTO
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { PartialType } from '@nestjs/mapped-types';
import { Create${moduleName}Dto } from './create-${moduleName.toLowerCase()}.dto';

export class Update${moduleName}Dto extends PartialType(Create${moduleName}Dto) {}
`;
}

// Test templates
function getServiceTestTemplate(serviceName) {
  // Remove "-service" suffix and capitalize first letter
  const moduleName = serviceName.charAt(0).toUpperCase() + serviceName.slice(1, serviceName.indexOf('-'));
  
  return `// ${moduleName} Service Tests
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { Test, TestingModule } from '@nestjs/testing';
import { ${moduleName}Service } from './${moduleName.toLowerCase()}.service';

describe('${moduleName}Service', () => {
  let service: ${moduleName}Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [${moduleName}Service],
    }).compile();

    service = module.get<${moduleName}Service>(${moduleName}Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
`;
}

function getControllerTestTemplate(serviceName) {
  // Remove "-service" suffix and capitalize first letter
  const moduleName = serviceName.charAt(0).toUpperCase() + serviceName.slice(1, serviceName.indexOf('-'));
  
  return `// ${moduleName} Controller Tests
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { ${moduleName}Controller } from './${moduleName.toLowerCase()}.controller';

describe('${moduleName}Controller', () => {
  it('should be defined', () => {
    expect(${moduleName}Controller).toBeDefined();
  });
});
`;
}

remainingServices.forEach(serviceDir => {
  const servicePath = path.join(servicesDir, serviceDir);
  const srcPath = path.join(servicePath, 'src');
  const modulePath = path.join(srcPath, serviceDir.replace('-service', ''));
  
  // Create service directory structure
  createDirIfNotExists(modulePath);
  createDirIfNotExists(path.join(modulePath, 'dto'));
  
  // Create module files
  const moduleFile = path.join(modulePath, `${serviceDir.replace('-service', '')}.module.ts`);
  createFileIfNotExists(moduleFile, getServiceModuleTemplate(serviceDir));
  
  const controllerFile = path.join(modulePath, `${serviceDir.replace('-service', '')}.controller.ts`);
  createFileIfNotExists(controllerFile, getServiceControllerTemplate(serviceDir));
  
  const serviceFile = path.join(modulePath, `${serviceDir.replace('-service', '')}.service.ts`);
  createFileIfNotExists(serviceFile, getServiceProviderTemplate(serviceDir));
  
  // Create DTO files
  const createDtoFile = path.join(modulePath, 'dto', `create-${serviceDir.replace('-service', '')}.dto.ts`);
  createFileIfNotExists(createDtoFile, getCreateDtoTemplate(serviceDir));
  
  const updateDtoFile = path.join(modulePath, 'dto', `update-${serviceDir.replace('-service', '')}.dto.ts`);
  createFileIfNotExists(updateDtoFile, getUpdateDtoTemplate(serviceDir));
  
  // Create test files
  const serviceTestFile = path.join(modulePath, `${serviceDir.replace('-service', '')}.service.spec.ts`);
  createFileIfNotExists(serviceTestFile, getServiceTestTemplate(serviceDir));
  
  const controllerTestFile = path.join(modulePath, `${serviceDir.replace('-service', '')}.controller.spec.ts`);
  createFileIfNotExists(controllerTestFile, getControllerTestTemplate(serviceDir));
  
  // Update app.module.ts to import the service module
  const appModulePath = path.join(srcPath, 'app.module.ts');
  if (fs.existsSync(appModulePath)) {
    const moduleName = serviceDir.charAt(0).toUpperCase() + serviceDir.slice(1, serviceDir.indexOf('-'));
    const importStatement = `import { ${moduleName}Module } from './${serviceDir.replace('-service', '')}/${serviceDir.replace('-service', '')}.module';\n`;
    const moduleImport = `  imports: [${moduleName}Module],\n`;
    
    // Read the existing app.module.ts
    let appModuleContent = fs.readFileSync(appModulePath, 'utf8');
    
    // Add import statement if not already present
    if (!appModuleContent.includes(importStatement.trim())) {
      // Insert import statement after the first comment lines
      const lines = appModuleContent.split('\n');
      let insertIndex = 0;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim() === '' || lines[i].startsWith('//')) {
          insertIndex = i + 1;
        } else {
          break;
        }
      }
      lines.splice(insertIndex, 0, importStatement.trim());
      appModuleContent = lines.join('\n');
    }
    
    // Add module to imports array if not already present
    if (!appModuleContent.includes(moduleImport.trim().replace(',', ''))) {
      appModuleContent = appModuleContent.replace(
        'imports: [',
        `imports: [${moduleName}Module, `
      );
    }
    
    fs.writeFileSync(appModulePath, appModuleContent);
  }
  
  console.log(`Created basic NestJS structure for ${serviceDir}`);
});

console.log('Basic NestJS structure created for all remaining services.');