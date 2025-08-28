/**
 * Shared utilities for Mappins platform
 * Version: 1.0.0
 * Created: 2025-08-28
 * Updated: 2025-08-28
 * Author: Kim Hsiao
 */

/**
 * Format a date as a string in the format YYYY-MM-DD
 * @param date The date to format
 * @returns The formatted date string
 */
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Generate a random ID
 * @returns A random ID string
 */
export function generateId(): string {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15)
  );
}

/**
 * Sleep for a specified number of milliseconds
 * @param ms The number of milliseconds to sleep
 * @returns A promise that resolves after the specified time
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const sharedUtils = {
  // Add shared utility functions here
};

export default {
  formatDate,
  generateId,
  sleep,
};
