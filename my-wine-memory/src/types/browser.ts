/**
 * Browser API type definitions
 * Types for APIs that lack proper TypeScript support
 */

// Network Information API
export interface NetworkInformation extends EventTarget {
  readonly type?: 'bluetooth' | 'cellular' | 'ethernet' | 'none' | 'wifi' | 'wimax' | 'other' | 'unknown';
  readonly effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
  readonly downlink?: number;
  readonly rtt?: number;
  readonly saveData?: boolean;
  onchange?: EventListener;
}

// Extended Navigator with Network Information API
export interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformation;
  mozConnection?: NetworkInformation;
  webkitConnection?: NetworkInformation;
}

// Extended Window for iOS standalone detection
export interface ExtendedWindow extends Window {
  MSStream?: unknown;
}

// Extended Navigator for iOS standalone detection
export interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

// BeforeInstallPromptEvent for PWA installation
export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

// Service Worker Sync API
export interface SyncManager {
  register(tag: string): Promise<void>;
  getTags(): Promise<string[]>;
}

// Service Worker Periodic Sync API
export interface PeriodicSyncManager {
  register(tag: string, options?: { minInterval: number }): Promise<void>;
  unregister(tag: string): Promise<void>;
  getTags(): Promise<string[]>;
}

// Extended ServiceWorkerRegistration with Sync APIs
export interface ExtendedServiceWorkerRegistration extends ServiceWorkerRegistration {
  sync?: SyncManager;
  periodicSync?: PeriodicSyncManager;
}

// Notification Data structure for service worker
export interface NotificationData {
  type?: 'streak_reminder' | 'quiz_reminder' | 'badge_earned' | 'wine_memory' | 'general';
  url?: string;
  wineUrl?: string;
  [key: string]: unknown;
}

// Scheduled Notification for IndexedDB storage
export interface ScheduledNotification {
  id: string;
  title: string;
  body: string;
  type: string;
  url?: string;
  scheduledTime: Date | string;
}

// Notification Settings for service worker
export interface NotificationSettings {
  enabled: boolean;
  streakReminder: boolean;
  quizReminder: boolean;
  reminderTime?: string;
}

// Sync Event for Service Worker
export interface SyncEvent extends ExtendableEvent {
  readonly tag: string;
  readonly lastChance: boolean;
}

// Periodic Sync Event for Service Worker
export interface PeriodicSyncEvent extends ExtendableEvent {
  readonly tag: string;
}

// Error Context for error tracking
export interface ErrorContext {
  component?: string;
  action?: string;
  wineId?: string;
  userId?: string;
  route?: string;
  userAgent?: string;
  timestamp?: number;
  [key: string]: unknown;
}

// Mock Scope for error tracking (when Sentry is not available)
export interface MockScope {
  setTag: (key: string, value: string) => void;
  setContext: (name: string, context: Record<string, unknown>) => void;
  setLevel: (level: string) => void;
}

// Firebase Messaging Payload Data
export interface FirebaseMessageData {
  type?: string;
  [key: string]: unknown;
}

// Sync Queue Item Data
export type SyncQueueData =
  | { id?: string; userId?: string; wineId?: string; [key: string]: unknown }
  | Record<string, unknown>;
