// Search-service Service Application Module
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { SearchModule } from './search/search.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [SearchModule, ],
  controllers: [],
  providers: [],
})
export class AppModule {}
