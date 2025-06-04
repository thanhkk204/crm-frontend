import { randomUUID } from '@/utils/clients/functions';

/**
 * Generate a proper UUID for new records
 * Uses crypto.randomUUID() when available
 */
export const generateId = (): string => {
  return randomUUID();
};
