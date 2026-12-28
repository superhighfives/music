import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Keep the app's Vite plugins out of unit tests, but resolve ~/ and ~music like the app.
// The shared chord code's tests are in tools/music, so they run here too.
export default defineConfig({
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./src', import.meta.url)),
      '~music': fileURLToPath(new URL('../tools/music/music.ts', import.meta.url)),
    },
  },
  // *.astro.test.ts render Astro components, so they run under vitest.astro.config.ts instead.
  test: { dir: '..', include: ['web/src/**/*.test.ts', 'tools/music/**/*.test.ts'], exclude: ['**/node_modules/**', 'web/src/**/*.astro.test.ts'] },
})
