/**
 * Utility functions for handling dates and timestamps
 */

import { isNaN } from 'lodash-es';

/**
 * Convert Unix timestamp to Date object
 * @param timestamp - Unix timestamp (seconds or milliseconds)
 * @returns Date object or null if invalid
 */
export function timestampToDate(
  timestamp: number | string | null | undefined,
): Date | null {
  if (!timestamp) {
    return null;
  }

  const num
    = typeof timestamp === 'string' ? Number.parseInt(timestamp, 10) : timestamp;
  if (isNaN(num)) {
    return null;
  }

  // If timestamp is in seconds (10 digits), convert to milliseconds
  const ms = num < 10000000000 ? num * 1000 : num;

  return new Date(ms);
}

/**
 * Convert Unix timestamp to formatted date string
 * @param timestamp - Unix timestamp
 * @param format - Format type ('date', 'datetime', 'time', 'relative')
 * @returns Formatted date string
 */
export function formatTimestamp(
  timestamp: number | string | null | undefined,
  format: 'date' | 'datetime' | 'time' | 'relative' = 'datetime',
): string {
  const date = timestampToDate(timestamp);
  if (!date) {
    return 'N/A';
  }

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  switch (format) {
    case 'date':
      return date.toLocaleDateString('vi-VN');

    case 'time':
      return date.toLocaleTimeString('vi-VN');

    case 'datetime':
      return date.toLocaleString('vi-VN');

    case 'relative':
      if (diffDays === 0) {
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffMinutes = Math.floor(diffMs / (1000 * 60));

        if (diffHours === 0) {
          if (diffMinutes === 0) {
            return 'Vừa xong';
          }
          return `${diffMinutes} phút trước`;
        }
        return `${diffHours} giờ trước`;
      } else if (diffDays === 1) {
        return 'Hôm qua';
      } else if (diffDays < 7) {
        return `${diffDays} ngày trước`;
      } else {
        return date.toLocaleDateString('vi-VN');
      }

    default:
      return date.toLocaleString('vi-VN');
  }
}

/**
 * Convert Date to Unix timestamp
 * @param date - Date object or date string
 * @returns Unix timestamp in seconds
 */
export function dateToTimestamp(
  date: Date | string | null | undefined,
): number | null {
  if (!date) {
    return null;
  }

  const dateObj = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(dateObj.getTime())) {
    return null;
  }

  return Math.floor(dateObj.getTime() / 1000);
}

/**
 * Convert timestamp to ISO string for form inputs
 * @param timestamp - Unix timestamp
 * @returns ISO string for datetime-local input
 */
export function timestampToInputValue(
  timestamp: number | string | null | undefined,
): string {
  const date = timestampToDate(timestamp);
  if (!date) {
    return '';
  }

  // Format for datetime-local input: YYYY-MM-DDTHH:mm
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

/**
 * Convert input value to timestamp
 * @param inputValue - Value from datetime-local input
 * @returns Unix timestamp in seconds
 */
export function inputValueToTimestamp(inputValue: string): number | null {
  if (!inputValue) {
    return null;
  }

  const date = new Date(inputValue);
  if (isNaN(date.getTime())) {
    return null;
  }

  return Math.floor(date.getTime() / 1000);
}

/**
 * Get relative time string (e.g., "2 hours ago", "3 days ago")
 * @param timestamp - Unix timestamp
 * @returns Relative time string in Vietnamese
 */
export function getRelativeTime(
  timestamp: number | string | null | undefined,
): string {
  return formatTimestamp(timestamp, 'relative');
}

/**
 * Check if timestamp is today
 * @param timestamp - Unix timestamp
 * @returns True if timestamp is today
 */
export function isToday(
  timestamp: number | string | null | undefined,
): boolean {
  const date = timestampToDate(timestamp);
  if (!date) {
    return false;
  }

  const today = new Date();
  return date.toDateString() === today.toDateString();
}

/**
 * Check if timestamp is within last N days
 * @param timestamp - Unix timestamp
 * @param days - Number of days
 * @returns True if timestamp is within last N days
 */
export function isWithinDays(
  timestamp: number | string | null | undefined,
  days: number,
): boolean {
  const date = timestampToDate(timestamp);
  if (!date) {
    return false;
  }

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);

  return diffDays <= days;
}

/**
 * Format timestamp for display in tables
 * @param timestamp - Unix timestamp
 * @returns Formatted string for table display
 */
export function formatTableDate(
  timestamp: number | string | null | undefined,
): string {
  const date = timestampToDate(timestamp);
  if (!date) {
    return 'N/A';
  }

  if (isToday(timestamp)) {
    return `Hôm nay ${date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`;
  }

  if (isWithinDays(timestamp, 7)) {
    return getRelativeTime(timestamp);
  }

  return date.toLocaleDateString('vi-VN');
}

/**
 * Example usage:
 *
 * const timestamp = 1703123456; // Unix timestamp from backend
 *
 * formatTimestamp(timestamp, 'datetime') // "21/12/2023 10:30:56"
 * formatTimestamp(timestamp, 'relative') // "2 giờ trước"
 * timestampToInputValue(timestamp) // "2023-12-21T10:30"
 * formatTableDate(timestamp) // "Hôm nay 10:30" or "2 ngày trước"
 */
