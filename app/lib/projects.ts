// app/lib/projects.ts
import type { Project } from '~/types'

/**
 * Selects showcase projects prioritizing featured projects and diverse categories.
 *
 * Rules:
 * 1. Never mutate input.
 * 2. Return empty array for undefined, null, or empty inputs, or if limit <= 0.
 * 3. Featured projects take priority over non-featured projects.
 * 4. Prefer distinct category values until limit is reached.
 * 5. If limit is not reached with distinct categories, fill with remaining featured projects,
 *    then remaining other projects.
 */
export function pickShowcaseProjects(
  projects: Project[] | undefined,
  limit = 3
): Project[] {
  if (!projects || projects.length === 0 || limit <= 0) {
    return []
  }

  const featured = projects.filter((p) => Boolean(p.featured))
  const others = projects.filter((p) => !p.featured)

  const selected: Project[] = []
  const seenCategories = new Set<string>()
  const remainingFeatured: Project[] = []
  const remainingOthers: Project[] = []

  // Pass 1: Distinct categories from featured projects
  for (const project of featured) {
    if (selected.length < limit && !seenCategories.has(project.category)) {
      selected.push(project)
      seenCategories.add(project.category)
    } else {
      remainingFeatured.push(project)
    }
  }

  // Pass 2: Distinct categories from non-featured projects (if limit not yet reached)
  for (const project of others) {
    if (selected.length < limit && !seenCategories.has(project.category)) {
      selected.push(project)
      seenCategories.add(project.category)
    } else {
      remainingOthers.push(project)
    }
  }

  // Pass 3: Fill with remaining featured projects
  for (const project of remainingFeatured) {
    if (selected.length < limit) {
      selected.push(project)
    } else {
      break
    }
  }

  // Pass 4: Fill with remaining other projects
  for (const project of remainingOthers) {
    if (selected.length < limit) {
      selected.push(project)
    } else {
      break
    }
  }

  return selected
}
