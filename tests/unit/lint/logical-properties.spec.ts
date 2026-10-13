// tests/unit/lint/logical-properties.spec.ts
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const filesToCheck = [
  'app/components/home/HeroSection.vue',
  'app/components/home/HeroWorkStack.vue',
  'app/components/layout/Navbar.vue',
]

// Regex targeting Tailwind physical directional utility classes:
// text-left, text-right, ml-*, mr-*, pl-*, pr-*, left-*, right-*, border-l, border-l-*, border-r, border-r-*
// Also matches responsive/state variants like md:ml-4, sm:text-right, etc.
const physicalClassRegex = /(?:^|[\s"'`])(?:[a-z0-9_-]+:)*(?:text-left|text-right|(?:ml|mr|pl|pr|left|right)-[a-zA-Z0-9_[\]/.-]+|border-[lr](?:-[a-zA-Z0-9_[\]/.-]+)?)(?:$|[\s"'`])/g

describe('Logical Properties Linter (RTL/LTR correctness)', () => {
  filesToCheck.forEach((filePath) => {
    it(`ensures ${filePath} does not contain physical directional classes`, () => {
      const fullPath = resolve(process.cwd(), filePath)
      const content = readFileSync(fullPath, 'utf-8')

      const matches = content.match(physicalClassRegex) ?? []
      expect(matches, `Found physical utility classes in ${filePath}: ${matches.join(', ')}`).toEqual([])
    })
  })
})
