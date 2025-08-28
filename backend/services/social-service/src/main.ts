// Social-service Service Entry Point
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = process.env.PORT || 3005;
  await app.listen(PORT);
  console.log('Social-service service is running on port 3005');
}
bootstrap();
