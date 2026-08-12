import '@testing-library/jest-dom'
import { expect } from 'vitest'

expect.extend({
  toHaveNoViolations(received: { violations?: unknown[] }) {
    const violations = received?.violations ?? []
    const pass = violations.length === 0
    return {
      pass,
      message: () =>
        pass
          ? 'Expected accessibility violations but found none'
          : `Found ${violations.length} accessibility violation(s):\n${(violations as { id: string; description: string; impact: string }[])
              .map((v) => `- ${v.id}: ${v.description} (impact: ${v.impact})`)
              .join('\n')}`,
    }
  },
})
