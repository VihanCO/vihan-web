// app/lib/navigation.ts

/**
 * Normalizes a URL path by ensuring a leading slash, removing trailing slashes,
 * and mapping empty strings to '/'.
 */
export function normalizePath(path: string): string {
  if (!path || path === '/') return '/'

  // Clean any query parameters or hashes if present
  const [pathname] = path.split(/[?#]/)
  if (!pathname || pathname === '/') return '/'

  const withLeading = pathname.startsWith('/') ? pathname : `/${pathname}`
  const withoutTrailing = withLeading.endsWith('/') ? withLeading.slice(0, -1) : withLeading

  return withoutTrailing || '/'
}

export interface IsNavItemActiveOptions {
  currentPath: string
  targetPath: string
  isHome?: boolean
}

/**
 * Determines whether a navigation item is considered active given the current URL path.
 * - Home routes must match exactly.
 * - Other routes match exactly or as a sub-path prefix (e.g. target + '/').
 * Supports both root and locale-prefixed routes (e.g. '/en', '/en/services').
 */
export function isNavItemActive({ currentPath, targetPath, isHome }: IsNavItemActiveOptions): boolean {
  const current = normalizePath(currentPath)
  const target = normalizePath(targetPath)

  const isTargetHome = isHome ?? (target === '/' || target === '/fa' || target === '/en')

  if (isTargetHome) {
    return current === target
  }

  return current === target || current.startsWith(`${target}/`)
}

