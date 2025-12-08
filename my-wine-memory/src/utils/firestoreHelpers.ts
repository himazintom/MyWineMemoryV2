/**
 * Firestore utility functions for common operations
 */

import { Timestamp } from 'firebase/firestore';

/**
 * Convert Firestore Timestamp to JavaScript Date
 * Handles both Timestamp objects and Date objects safely
 */
export function toDate(value: Timestamp | Date | string | undefined | null): Date {
  if (!value) {
    return new Date();
  }

  if (value instanceof Date) {
    return value;
  }

  if (typeof value === 'string') {
    const parsed = new Date(value);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
  }

  // Firestore Timestamp
  if (value && typeof value === 'object' && 'toDate' in value && typeof value.toDate === 'function') {
    return value.toDate();
  }

  return new Date();
}

/**
 * Convert JavaScript Date to Firestore Timestamp
 */
export function toTimestamp(value: Date | string | undefined | null): Timestamp {
  if (!value) {
    return Timestamp.now();
  }

  if (typeof value === 'string') {
    const parsed = new Date(value);
    return Timestamp.fromDate(isNaN(parsed.getTime()) ? new Date() : parsed);
  }

  return Timestamp.fromDate(value);
}

/**
 * Safely convert Firestore document data dates to JavaScript Dates
 */
export function convertDocumentDates<T extends Record<string, unknown>>(
  data: T,
  dateFields: (keyof T)[]
): T {
  const result = { ...data };

  for (const field of dateFields) {
    if (field in result) {
      (result as Record<string, unknown>)[field as string] = toDate(
        result[field] as Timestamp | Date | string | undefined
      );
    }
  }

  return result;
}

/**
 * Prepare data for Firestore by converting Date fields to Timestamps
 */
export function prepareForFirestore<T extends Record<string, unknown>>(
  data: T,
  dateFields: (keyof T)[]
): T {
  const result = { ...data };

  for (const field of dateFields) {
    if (field in result && result[field]) {
      (result as Record<string, unknown>)[field as string] = toTimestamp(
        result[field] as Date | string
      );
    }
  }

  return result;
}

/**
 * Common date fields for TastingRecord documents
 */
export const TASTING_RECORD_DATE_FIELDS = ['tastingDate', 'createdAt', 'updatedAt'] as const;

/**
 * Common date fields for User documents
 */
export const USER_DATE_FIELDS = ['createdAt', 'updatedAt'] as const;

/**
 * Common date fields for WineMaster documents
 */
export const WINE_MASTER_DATE_FIELDS = ['createdAt', 'updatedAt'] as const;
