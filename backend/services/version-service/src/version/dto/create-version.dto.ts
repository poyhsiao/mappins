// Create Version DTO
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { IsString } from 'class-validator';

export class CreateVersionDto {
  @IsString()
  name: string;
}
