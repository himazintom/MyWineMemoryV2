/**
 * useDataCache - Simple data caching hook with TTL support
 *
 * Provides a React Query-like pattern for data fetching with caching.
 * This is a lightweight alternative to full React Query when you want
 * to avoid adding a large dependency.
 */

import { useState, useEffect, useCallback, useRef } from 'react';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

interface UseCacheOptions<T> {
  /** Cache key - should be unique for each data source */
  key: string;
  /** Function to fetch data */
  fetcher: () => Promise<T>;
  /** Time to live in milliseconds (default: 5 minutes) */
  ttl?: number;
  /** Whether to fetch on mount (default: true) */
  fetchOnMount?: boolean;
  /** Whether to refetch when window gains focus (default: false) */
  refetchOnFocus?: boolean;
  /** Dependencies that trigger a refetch when changed */
  deps?: unknown[];
  /** Whether the query is enabled (default: true) */
  enabled?: boolean;
}

interface UseCacheResult<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  invalidate: () => void;
  isFetching: boolean;
  isStale: boolean;
}

// Global cache store
const cacheStore = new Map<string, CacheEntry<unknown>>();

// Default TTL: 5 minutes
const DEFAULT_TTL = 5 * 60 * 1000;

/**
 * Hook for caching data with TTL
 */
export function useDataCache<T>({
  key,
  fetcher,
  ttl = DEFAULT_TTL,
  fetchOnMount = true,
  refetchOnFocus = false,
  deps = [],
  enabled = true,
}: UseCacheOptions<T>): UseCacheResult<T> {
  const [data, setData] = useState<T | null>(() => {
    const cached = cacheStore.get(key) as CacheEntry<T> | undefined;
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
    return null;
  });
  const [isLoading, setIsLoading] = useState(!data && fetchOnMount && enabled);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);
  const fetchingRef = useRef(false);

  const isStale = useCallback(() => {
    const cached = cacheStore.get(key) as CacheEntry<T> | undefined;
    if (!cached) return true;
    return cached.expiresAt <= Date.now();
  }, [key]);

  const fetchData = useCallback(async () => {
    if (!enabled || fetchingRef.current) return;

    fetchingRef.current = true;
    setIsFetching(true);
    setError(null);

    try {
      const result = await fetcher();

      if (mountedRef.current) {
        const entry: CacheEntry<T> = {
          data: result,
          timestamp: Date.now(),
          expiresAt: Date.now() + ttl,
        };
        cacheStore.set(key, entry as CacheEntry<unknown>);
        setData(result);
        setIsLoading(false);
      }
    } catch (err) {
      if (mountedRef.current) {
        const errorMessage = err instanceof Error ? err.message : 'データの取得に失敗しました';
        setError(errorMessage);
        setIsLoading(false);
      }
    } finally {
      fetchingRef.current = false;
      if (mountedRef.current) {
        setIsFetching(false);
      }
    }
  }, [enabled, fetcher, key, ttl]);

  const refetch = useCallback(async () => {
    // Force refetch regardless of cache
    cacheStore.delete(key);
    setIsLoading(true);
    await fetchData();
  }, [fetchData, key]);

  const invalidate = useCallback(() => {
    cacheStore.delete(key);
    setData(null);
  }, [key]);

  // Initial fetch
  useEffect(() => {
    mountedRef.current = true;

    if (fetchOnMount && enabled) {
      const cached = cacheStore.get(key) as CacheEntry<T> | undefined;
      if (!cached || cached.expiresAt <= Date.now()) {
        fetchData();
      } else {
        setData(cached.data);
        setIsLoading(false);
      }
    }

    return () => {
      mountedRef.current = false;
    };
  }, [key, fetchOnMount, enabled, fetchData]);

  // Refetch when deps change
  useEffect(() => {
    if (deps.length > 0 && enabled) {
      refetch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // Refetch on window focus
  useEffect(() => {
    if (!refetchOnFocus) return;

    const handleFocus = () => {
      if (isStale()) {
        fetchData();
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [fetchData, isStale, refetchOnFocus]);

  return {
    data,
    isLoading,
    error,
    refetch,
    invalidate,
    isFetching,
    isStale: isStale(),
  };
}

/**
 * Invalidate all cache entries matching a prefix
 */
export function invalidateCacheByPrefix(prefix: string): void {
  for (const key of cacheStore.keys()) {
    if (key.startsWith(prefix)) {
      cacheStore.delete(key);
    }
  }
}

/**
 * Clear entire cache
 */
export function clearCache(): void {
  cacheStore.clear();
}

/**
 * Get cache statistics
 */
export function getCacheStats(): { size: number; keys: string[] } {
  return {
    size: cacheStore.size,
    keys: Array.from(cacheStore.keys()),
  };
}

export default useDataCache;
