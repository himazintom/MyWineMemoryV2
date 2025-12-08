/**
 * Application constants
 * Centralized location for magic numbers and configuration values
 */

// =============================================================================
// Image Upload Constants
// =============================================================================

/** Maximum file size for image uploads (5MB) */
export const MAX_IMAGE_FILE_SIZE = 5 * 1024 * 1024;

/** Maximum number of images per tasting record */
export const MAX_IMAGES_PER_RECORD = 4;

/** Image optimization settings */
export const IMAGE_OPTIMIZATION = {
  maxWidth: 1920,
  quality: 0.8,
  format: 'image/webp' as const,
} as const;

// =============================================================================
// Gamification Constants
// =============================================================================

/** XP rewards for various activities */
export const XP_REWARDS = {
  WINE_RECORD_QUICK: 10,
  WINE_RECORD_DETAILED: 20,
  QUIZ_CORRECT: 5,
  DAILY_GOAL_COMPLETE: 50,
  BADGE_EARNED: 100,
  STREAK_BONUS: 10, // per day of streak (capped at 10 days)
  PERFECT_QUIZ_BONUS: 10,
} as const;

/** Level calculation parameters */
export const LEVEL_CONFIG = {
  BASE_XP: 100, // XP required for level 1
  MULTIPLIER: 1.2, // Each level requires 20% more XP
  MAX_STREAK_BONUS_DAYS: 10,
} as const;

/** Quiz system configuration */
export const QUIZ_CONFIG = {
  DEFAULT_HEARTS: 5,
  HEART_RECOVERY_MINUTES: 30,
  QUESTIONS_PER_SESSION: 10,
  MAX_DIFFICULTY: 10,
} as const;

// =============================================================================
// UI/UX Constants
// =============================================================================

/** Rating scale configuration */
export const RATING_CONFIG = {
  MIN: 0,
  MAX: 10,
  STEP: 0.1,
  DEFAULT: 5.0,
} as const;

/** Rating color thresholds */
export const RATING_THRESHOLDS = {
  HIGH: 8, // green
  MEDIUM: 6, // yellow
  // Below MEDIUM: gray
} as const;

/** Animation durations in milliseconds */
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

/** Auto-save interval in milliseconds */
export const AUTO_SAVE_INTERVAL = 30 * 1000; // 30 seconds

/** Maximum number of drafts per user */
export const MAX_DRAFTS = 5;

// =============================================================================
// API/Network Constants
// =============================================================================

/** Default timeout for API requests (2 minutes) */
export const DEFAULT_TIMEOUT = 2 * 60 * 1000;

/** Retry configuration */
export const RETRY_CONFIG = {
  MAX_RETRIES: 3,
  INITIAL_DELAY: 1000,
  BACKOFF_MULTIPLIER: 2,
} as const;

/** Firebase Storage bucket name */
export const FIREBASE_STORAGE_BUCKET = 'mywinememory-4bdf9.firebasestorage.app';

// =============================================================================
// Device Detection Constants
// =============================================================================

/** Touch detection threshold */
export const TOUCH_DETECTION = {
  MIN_TOUCH_POINTS: 1,
  IPAD_TOUCH_POINTS: 1, // iPadOS 13+ detection
} as const;

// =============================================================================
// Date/Time Constants
// =============================================================================

/** Date format patterns */
export const DATE_FORMAT = {
  LOCALE: 'ja-JP',
  FULL: { year: 'numeric' as const, month: 'long' as const, day: 'numeric' as const },
  SHORT: { year: 'numeric' as const, month: 'short' as const, day: 'numeric' as const },
  MONTH_KEY: 'YYYY-MM',
} as const;

/** Trash retention period in days */
export const TRASH_RETENTION_DAYS = 3;

// =============================================================================
// Pagination Constants
// =============================================================================

/** Default page sizes */
export const PAGE_SIZE = {
  RECORDS: 50,
  WINE_SEARCH: 20,
  RECENT_WINES: 10,
} as const;

// =============================================================================
// Validation Constants
// =============================================================================

/** Wine name constraints */
export const WINE_NAME_CONSTRAINTS = {
  MIN_LENGTH: 1,
  MAX_LENGTH: 200,
} as const;

/** Notes/text field constraints */
export const TEXT_CONSTRAINTS = {
  NOTES_MAX_LENGTH: 5000,
  SLUG_MAX_LENGTH: 20,
} as const;

// =============================================================================
// Aroma Categories (for detailed tasting)
// =============================================================================

export const AROMA_CATEGORIES = [
  '果実',
  '花',
  'スパイス',
  '木',
  '土',
  'ハーブ',
  'ミネラル',
  '動物的',
  '化学的',
] as const;

export type AromaCategory = typeof AROMA_CATEGORIES[number];
