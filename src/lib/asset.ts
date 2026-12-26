const RAW_BASE = import.meta.env.BASE_URL || '/';

export const APP_BASE = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;

/**
 * Optional public backend base URL injected at build time via VITE_API_BASE_URL.
 * - GitHub Pages: set to your Render backend URL (e.g. https://trustbridge-solutions-api.onrender.com)
 * - Local dev / full-stack hosting: leave empty for same-origin /api/* calls
 */
const RAW_API_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim();
export const API_BASE_URL = RAW_API_BASE.replace(/\/+$/, '');

export function apiUrl(endpoint: string): string {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return API_BASE_URL ? `${API_BASE_URL}${path}` : path;
}

/**
 * Resolves a root-relative static asset path against Vite's configured base URL
 * so images, sitemaps, and icons load correctly under /trustbridge-solutions/.
 */
export function withBase(assetPath: string): string {
  if (/^(https?:|data:|mailto:|tel:)/i.test(assetPath)) {
    return assetPath;
  }
  const clean = assetPath.replace(/^\/+/, '');
  return `${APP_BASE}${clean}`;
}

/**
 * Converts a full browser pathname (e.g. /trustbridge-solutions/packages)
 * into an app-relative route path (e.g. /packages).
 */
export function stripBase(pathname: string): string {
  const baseNoTrailing = APP_BASE === '/' ? '' : APP_BASE.slice(0, -1);
  if (baseNoTrailing && pathname.startsWith(baseNoTrailing)) {
    const stripped = pathname.slice(baseNoTrailing.length);
    if (!stripped) return '/';
    return stripped.startsWith('/') ? stripped : `/${stripped}`;
  }
  return pathname || '/';
}

/**
 * Converts an app-relative route (e.g. /packages) to a browser pathname
 * including Vite's base prefix (e.g. /trustbridge-solutions/packages).
 */
export function toRoutePath(route: string): string {
  const clean = route.replace(/^\/+/, '');
  if (!clean) return APP_BASE;
  return `${APP_BASE}${clean}`;
}

/**
 * Wrapper around fetch for backend API requests with configurable base URL,
 * timeout protection (friendly to Render free-tier cold starts), and clear error messages.
 */
export async function apiFetch(
  endpoint: string,
  init: RequestInit = {},
  timeoutMs = 25000
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(apiUrl(endpoint), {
      ...init,
      signal: init.signal ?? controller.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error(
        'The backend server took too long to respond. If it is hosted on a free tier, please wait a few seconds for it to wake up and try again.'
      );
    }
    throw new Error(
      API_BASE_URL
        ? 'Could not reach the TrustBridge backend API. Please check your connection, verify the Render service is running, and confirm CORS allows this domain.'
        : 'Backend API is not connected on this static deployment. Set VITE_API_BASE_URL to your live Render backend URL and rebuild.'
    );
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Safely parses JSON from API fetch responses, raising a clear message
 * when hosted on a static host like GitHub Pages where /api/* is unavailable.
 */
export async function readApiJson<T>(res: Response): Promise<T> {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      API_BASE_URL
        ? 'The backend returned an unexpected response. Please confirm VITE_API_BASE_URL points to your live Render server.'
        : 'This feature requires the TrustBridge Node.js backend. Set VITE_API_BASE_URL to your Render backend URL when deploying to GitHub Pages.'
    );
  }
  return (await res.json()) as T;
}
