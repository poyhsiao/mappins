// Update Search DTO
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { PartialType } from '@nestjs/mapped-types';
import { CreateSearchDto } from './create-search.dto';

export class UpdateSearchDto extends PartialType(CreateSearchDto) {}
