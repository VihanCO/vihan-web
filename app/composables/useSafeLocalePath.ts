// app/composables/useSafeLocalePath.ts
/**
 * Safe wrapper around useLocalePath() with fallback for isolated unit-test environments.
 */
export function useSafeLocalePath(): (path: string) => string {
  try {
    // @ts-ignore
    if (typeof useLocalePath === 'function') {
      // @ts-ignore
      return useLocalePath()
    }
  } catch {
    // Fallback for non-Nuxt test contexts
  }

  return (path: string) => path
}
