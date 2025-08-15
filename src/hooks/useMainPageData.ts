'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { MainPageDTO, ApiResponse } from '@/types/api';
import { ApiClient, ApiError } from '@/lib/api-client';

interface UseMainPageDataOptions {
  autoFetch?: boolean;
  cacheTime?: number; // milliseconds
  refetchOnWindowFocus?: boolean;
}

interface UseMainPageDataReturn extends ApiResponse<MainPageDTO> {
  refetch: () => Promise<void>;
  clearCache: () => void;
}

// Cache for storing API responses
const cache = new Map<string, { data: MainPageDTO; timestamp: number }>();

export function useMainPageData(
  options: UseMainPageDataOptions = {}
): UseMainPageDataReturn {
  const {
    autoFetch = true,
    cacheTime = 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus = true,
  } = options;

  const [state, setState] = useState<ApiResponse<MainPageDTO>>({
    data: null,
    error: null,
    isLoading: false,
  });

  const apiClient = useRef(ApiClient.getInstance());
  const abortController = useRef<AbortController | null>(null);

  // Cache key for this specific request
  const cacheKey = 'mainPageData';

  // Check if cached data is still valid
  const isCacheValid = useCallback(() => {
    const cached = cache.get(cacheKey);
    if (!cached) return false;
    
    const now = Date.now();
    return now - cached.timestamp < cacheTime;
  }, [cacheTime]);

  // Get cached data if valid
  const getCachedData = useCallback(() => {
    if (isCacheValid()) {
      const cached = cache.get(cacheKey);
      return cached?.data || null;
    }
    return null;
  }, [isCacheValid]);

  // Set cached data
  const setCachedData = useCallback((data: MainPageDTO) => {
    cache.set(cacheKey, {
      data,
      timestamp: Date.now(),
    });
  }, []);

  // Clear cache
  const clearCache = useCallback(() => {
    cache.delete(cacheKey);
  }, []);

  // Main fetch function
  const fetchData = useCallback(async () => {
    // Check cache first
    const cachedData = getCachedData();
    if (cachedData) {
      setState({
        data: cachedData,
        error: null,
        isLoading: false,
      });
      return;
    }

    // Cancel previous request if exists
    if (abortController.current) {
      abortController.current.abort();
    }

    // Create new abort controller
    abortController.current = new AbortController();

    setState(prev => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const data = await apiClient.current.getMainPageData();
      
      // Cache the successful response
      setCachedData(data);
      
      setState({
        data,
        error: null,
        isLoading: false,
      });
    } catch (error) {
      // Don't update state if request was aborted
      if (abortController.current?.signal.aborted) {
        return;
      }

      const errorMessage = error instanceof ApiError 
        ? `Ошибка ${error.status}: ${error.message}`
        : 'Произошла ошибка при загрузке данных';

      setState({
        data: null,
        error: errorMessage,
        isLoading: false,
      });
    }
  }, [getCachedData, setCachedData]);

  // Refetch function
  const refetch = useCallback(async () => {
    clearCache();
    await fetchData();
  }, [clearCache, fetchData]);

  // Auto fetch on mount
  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }

    // Cleanup on unmount
    return () => {
      if (abortController.current) {
        abortController.current.abort();
      }
    };
  }, [autoFetch, fetchData]);

  // Refetch on window focus
  useEffect(() => {
    if (!refetchOnWindowFocus) return;

    const handleFocus = () => {
      // Only refetch if cache is stale
      if (!isCacheValid()) {
        fetchData();
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [refetchOnWindowFocus, isCacheValid, fetchData]);

  return {
    ...state,
    refetch,
    clearCache,
  };
}
