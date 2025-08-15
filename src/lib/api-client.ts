import { MainPageDTO, ApiResponse } from '@/types/api';

// API Configuration
const API_BASE_URL = 'https://test.pavlovdd.ru/api';
const API_TIMEOUT = 10000; // 10 seconds
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

// Custom error class for API errors
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Utility function for delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Fetch wrapper with timeout and retry logic
async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeout: number = API_TIMEOUT
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/plain',
        ...options.headers,
      },
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timeout', 408, 'Request Timeout');
    }
    throw error;
  }
}

// Retry wrapper for API calls
async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = MAX_RETRIES
): Promise<T> {
  let lastError: Error;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      // Don't retry on client errors (4xx)
      if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
        throw error;
      }

      // Don't retry on last attempt
      if (attempt === maxRetries) {
        throw error;
      }

      // Wait before retry with exponential backoff
      await delay(RETRY_DELAY * Math.pow(2, attempt));
    }
  }

  throw lastError!;
}

// Main API client class
export class ApiClient {
  private static instance: ApiClient;

  private constructor() {}

  public static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }
    return ApiClient.instance;
  }

  // Generic GET method with error handling
  private async get<T>(endpoint: string): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    return withRetry(async () => {
      const response = await fetchWithTimeout(url, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new ApiError(
          `HTTP error! status: ${response.status}`,
          response.status,
          response.statusText
        );
      }

      try {
        return await response.json();
      } catch {
        throw new ApiError(
          'Failed to parse JSON response',
          response.status,
          response.statusText
        );
      }
    });
  }

  // Main page data fetch
  public async getMainPageData(): Promise<MainPageDTO> {
    return this.get<MainPageDTO>('/MainPage');
  }

  // Health check method
  public async healthCheck(): Promise<boolean> {
    try {
      await this.get('/MainPage');
      return true;
    } catch {
      return false;
    }
  }
}

// Hook for using API client with React
export const useApiClient = () => {
  return ApiClient.getInstance();
};

// Utility function for creating API response wrapper
export function createApiResponse<T>(
  data: T | null = null,
  error: string | null = null,
  isLoading: boolean = false
): ApiResponse<T> {
  return { data, error, isLoading };
}
