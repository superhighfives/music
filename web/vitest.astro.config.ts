/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config'

// Tests that render .astro and .mdx, with Astro's own Vite plugins: the production email's lesson render.
// vitest.config.ts keeps those plugins out of the unit tests, so these run as a second pass of `pnpm test`.
export default getViteConfig({
  test: { include: ['src/**/*.astro.test.ts'] },
})
