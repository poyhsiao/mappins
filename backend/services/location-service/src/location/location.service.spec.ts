// Location Service Tests
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { Test, TestingModule } from '@nestjs/testing';
import { LocationService } from './location.service';

describe('LocationService', () => {
  let service: LocationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LocationService],
    }).compile();

    service = module.get<LocationService>(LocationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return an empty array for getAllLocations', async () => {
    const locations = await service.getAllLocations();
    expect(locations).toEqual([]);
  });

  it('should return null for getLocationById', async () => {
    const location = await service.getLocationById('1');
    expect(location).toBeNull();
  });

  it('should return an empty object for createLocation', async () => {
    const result = await service.createLocation({
      name: 'Test Location',
      latitude: 123.456,
      longitude: 789.012,
    });
    expect(result).toEqual({});
  });

  it('should return an empty object for updateLocation', async () => {
    const result = await service.updateLocation('1', {
      name: 'Updated Location',
      latitude: 123.456,
      longitude: 789.012,
    });
    expect(result).toEqual({});
  });

  it('should return true for deleteLocation', async () => {
    const result = await service.deleteLocation('1');
    expect(result).toBe(true);
  });
});