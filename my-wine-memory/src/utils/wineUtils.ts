/**
 * Wine-related utility functions
 * Shared utilities for wine rating colors and date formatting
 */

/**
 * Get color for wine rating based on score
 * @param rating - Wine rating (0-10 scale)
 * @returns CSS color value
 */
export const getRatingColor = (rating: number): string => {
  const successColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--success-text') || '#28a745';
  const warningColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--warning-text') || '#ffc107';
  const mutedColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--text-muted') || '#6c757d';

  if (rating >= 8) return successColor;
  if (rating >= 6) return warningColor;
  return mutedColor;
};

/**
 * Format date for display in Japanese locale
 * @param date - Date object or ISO string
 * @param monthStyle - 'short' (e.g., "1月") or 'long' (e.g., "1月")
 * @returns Formatted date string
 */
export const formatDate = (
  date: Date | string,
  monthStyle: 'short' | 'long' = 'short'
): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: monthStyle,
    day: 'numeric'
  });
};
