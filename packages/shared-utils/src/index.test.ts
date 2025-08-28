import { describe, it, expect } from 'bun:test';
import { formatDate, generateId, sleep } from './index';

describe('shared-utils', () => {
  describe('formatDate', () => {
    it('should format a date correctly', () => {
      const date = new Date('2025-08-28T10:30:00Z');
      const formatted = formatDate(date);
      expect(formatted).toBe('2025-08-28');
    });

    it('should handle different date values', () => {
      const date = new Date(2025, 7, 28); // August is 7 (0-indexed)
      const formatted = formatDate(date);
      expect(formatted).toBe('2025-08-28');
    });
  });

  describe('generateId', () => {
    it('should generate a non-empty string', () => {
      const id = generateId();
      expect(id).toBeTruthy();
      expect(typeof id).toBe('string');
      expect(id.length).toBeGreaterThan(0);
    });

    it('should generate unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });
  });

  describe('sleep', () => {
    it('should resolve after the specified time', async () => {
      const start = Date.now();
      await sleep(10);
      const end = Date.now();
      expect(end - start).toBeGreaterThanOrEqual(9); // Allow for small timing variations
    });
  });
});