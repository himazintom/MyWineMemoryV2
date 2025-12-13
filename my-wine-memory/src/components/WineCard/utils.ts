/**
 * WineCard utility functions
 */

import { RATING_THRESHOLDS } from '../../constants';

/**
 * Format date for display in Japanese locale
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Get color based on rating value
 */
export function getRatingColor(rating: number): string {
  const successColor =
    getComputedStyle(document.documentElement).getPropertyValue('--success-text') || '#28a745';
  const warningColor =
    getComputedStyle(document.documentElement).getPropertyValue('--warning-text') || '#ffc107';
  const mutedColor =
    getComputedStyle(document.documentElement).getPropertyValue('--text-muted') || '#6c757d';

  if (rating >= RATING_THRESHOLDS.HIGH) return successColor;
  if (rating >= RATING_THRESHOLDS.MEDIUM) return warningColor;
  return mutedColor;
}

/**
 * Type guards for wine data
 */
export function hasRating(wine: Record<string, unknown>): wine is { overallRating: number } {
  return 'overallRating' in wine && typeof wine.overallRating === 'number';
}

export function hasTastingDate(wine: Record<string, unknown>): wine is { tastingDate: Date | string } {
  return 'tastingDate' in wine;
}

export function hasRecordMode(wine: Record<string, unknown>): wine is { recordMode: 'quick' | 'detailed' } {
  return 'recordMode' in wine;
}

export function hasPrice(wine: Record<string, unknown>): wine is { price: number } {
  return 'price' in wine && typeof wine.price === 'number';
}

export function hasPurchaseLocation(wine: Record<string, unknown>): wine is { purchaseLocation: string } {
  return 'purchaseLocation' in wine && typeof wine.purchaseLocation === 'string';
}

export function hasImages(wine: Record<string, unknown>): wine is { images: string[] } {
  return 'images' in wine && Array.isArray(wine.images) && wine.images.length > 0;
}

export function hasReferenceCount(wine: Record<string, unknown>): wine is { referenceCount: number } {
  return 'referenceCount' in wine && typeof wine.referenceCount === 'number';
}
