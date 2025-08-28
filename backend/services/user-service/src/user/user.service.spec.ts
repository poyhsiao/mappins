// User Service Tests
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserService],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return an empty array for getAllUsers', async () => {
    const users = await service.getAllUsers();
    expect(users).toEqual([]);
  });

  it('should return null for getUserById', async () => {
    const user = await service.getUserById('1');
    expect(user).toBeNull();
  });

  it('should return an empty object for createUser', async () => {
    const result = await service.createUser({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
      firstName: 'Test',
      lastName: 'User',
    });
    expect(result).toEqual({});
  });

  it('should return an empty object for updateUser', async () => {
    const result = await service.updateUser('1', {
      username: 'updateduser',
      email: 'updated@example.com',
      password: 'newpassword123',
      firstName: 'Updated',
      lastName: 'User',
    });
    expect(result).toEqual({});
  });

  it('should return true for deleteUser', async () => {
    const result = await service.deleteUser('1');
    expect(result).toBe(true);
  });
});