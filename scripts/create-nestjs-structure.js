// Script to create basic NestJS structure for all services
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

// Main module template
function getMainModuleTemplate(serviceName) {
  return `// ${serviceName.charAt(0).toUpperCase() + serviceName.slice(1)} Service Application Module
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [],
})
export class AppModule {}
`;
}

// Main entry template
function getMainEntryTemplate(serviceName) {
  const portMap = {
    'user-service': 3001,
    'location-service': 3002,
    'version-service': 3003,
    'blog-service': 3004,
    'social-service': 3005,
    'file-service': 3006,
    'search-service': 3007,
    'admin-service': 3008,
    'chat-service': 3009
  };
  
  const port = portMap[serviceName] || 3000;
  
  return `// ${serviceName.charAt(0).toUpperCase() + serviceName.slice(1)} Service Entry Point
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = process.env.PORT || ${port};
  await app.listen(PORT);
  console.log('${serviceName.charAt(0).toUpperCase() + serviceName.slice(1)} service is running on port ${port}');
}
bootstrap();
`;
}

// nest-cli.json template
function getNestCliTemplate() {
  return `{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src"
}
`;
}

serviceDirs.forEach(serviceDir => {
  const servicePath = path.join(servicesDir, serviceDir);
  const srcPath = path.join(servicePath, 'src');
  
  // Create basic NestJS structure
  createDirIfNotExists(srcPath);
  
  // Create main.ts
  const mainTsPath = path.join(srcPath, 'main.ts');
  createFileIfNotExists(mainTsPath, getMainEntryTemplate(serviceDir));
  
  // Create app.module.ts
  const appModulePath = path.join(srcPath, 'app.module.ts');
  createFileIfNotExists(appModulePath, getMainModuleTemplate(serviceDir));
  
  // Create nest-cli.json
  const nestCliPath = path.join(servicePath, 'nest-cli.json');
  createFileIfNotExists(nestCliPath, getNestCliTemplate());
  
  console.log(`Created basic NestJS structure for ${serviceDir}`);
});

console.log('Basic NestJS structure created for all services.');