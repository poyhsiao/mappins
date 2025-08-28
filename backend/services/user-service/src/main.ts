// User Service Entry Point - NestJS Version
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { connectDatabase } from '@config/database';
import { connectRedis } from '@config/redis';
import { logger } from '@utils/logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe());
  
  const PORT = process.env.PORT || 3001;
  
  // Connect to services
  connectDatabase()
    .then(() => logger.info('Database connected successfully'))
    .catch(error => logger.error('Database connection failed:', error));

  connectRedis()
    .then(() => logger.info('Redis connected successfully'))
    .catch(error => logger.error('Redis connection failed:', error));

  await app.listen(PORT);
  logger.info(`User service is running on port ${PORT}`);
}
bootstrap();