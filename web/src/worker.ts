import handler from '@alchemy.run/frontend-frameworks/astro/entrypoints/server'
import type { WebsiteEnv } from '../alchemy.run'
import { sendProductionDaily } from './production/email/daily'
import { renderLessonBody } from './production/email/render'
import { sendDaily } from './theory/email/daily'

/** Astro serves every request; the cron in alchemy.run.ts sends the daily emails, theory and production. */
export default {
  ...handler,
  scheduled(_controller: unknown, env: WebsiteEnv, ctx: { waitUntil(p: Promise<unknown>): void }) {
    // Separate, so a failure in one list doesn't stop the other. Both count toward the run's subrequests.
    ctx.waitUntil(sendDaily(env))
    ctx.waitUntil(sendProductionDaily(env, renderLessonBody))
  },
}
