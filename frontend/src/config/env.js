function normalizeBaseUrl(url) {
  return String(url || '').trim().replace(/\/+$/, '');
}

/**
 * Resolve the backend API base URL strictly from environment variables.
 * - Browser & SSR default: NEXT_PUBLIC_API_URL (.env.local / .env / hosting dashboard)
 * - Optional server-only override: INTERNAL_API_URL
 */
export function getApiBaseUrl() {
  const serverOverride = typeof window === 'undefined' ? process.env.INTERNAL_API_URL : '';
  const baseUrl = normalizeBaseUrl(serverOverride || process.env.NEXT_PUBLIC_API_URL);

  if (!baseUrl && typeof window === 'undefined') {
    console.warn('NEXT_PUBLIC_API_URL is not configured in environment variables.');
  }

  return baseUrl;
}

export const API_BASE = getApiBaseUrl();
