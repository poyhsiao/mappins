// Social-service Service Application Module
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { SocialModule } from './social/social.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [SocialModule, ],
  controllers: [],
  providers: [],
})
export class AppModule {}
