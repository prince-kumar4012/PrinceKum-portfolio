import { API_BASE, getApiBaseUrl } from '@/config/env';

export { API_BASE, getApiBaseUrl };

export function buildApiUrl(path = '') {
  const base = getApiBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return base ? `${base}${normalizedPath}` : normalizedPath;
}

export function resolveAssetUrl(url, fallback = '') {
  const value = (url || fallback || '').trim();
  if (!value) return '';

  const base = getApiBaseUrl();
  if (value.startsWith('/uploads/')) {
    return base ? `${base}${value}` : value;
  }

  const legacyLocalUploadMatch = value.match(/^https?:\/\/(?:localhost|127\.0\.0\.1):\d+(\/uploads\/.+)$/i);
  if (legacyLocalUploadMatch && base) {
    return `${base}${legacyLocalUploadMatch[1]}`;
  }

  return value;
}

export function getAdminToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem('portfolio_admin_token');
}

export function setAdminToken(token) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('portfolio_admin_token', token);
}

export function clearAdminToken() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem('portfolio_admin_token');
}

export async function adminRequest(path, options = {}) {
  const token = getAdminToken();
  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(buildApiUrl(path), {
    ...options,
    headers,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || 'Request failed');
  }
  return data;
}
