// Blog-service Service Application Module
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { BlogModule } from './blog/blog.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [BlogModule, ],
  controllers: [],
  providers: [],
})
export class AppModule {}
