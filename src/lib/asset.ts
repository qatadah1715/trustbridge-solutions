const RAW_BASE = import.meta.env.BASE_URL || '/';

export const APP_BASE = RAW_BASE.endsWith('/') ? RAW_BASE : `${RAW_BASE}/`;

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
 * Safely parses JSON from API fetch responses, raising a clear message
 * when hosted on a static host like GitHub Pages where /api/* is unavailable.
 */
export async function readApiJson<T>(res: Response): Promise<T> {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      'This interactive backend feature requires running server.ts on a Node.js host. GitHub Pages serves the static frontend only.'
    );
  }
  return (await res.json()) as T;
}
