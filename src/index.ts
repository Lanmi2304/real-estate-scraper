import { betterAuthView, userMiddleware } from '@/middleware'
import { userAvailableApartmentsRoute } from '@/routes/available-apartments'
import { rootRoute } from '@/routes/root-route'
import { createPinoLogger, logger } from '@bogeychan/elysia-logger'
import { cors } from '@elysiajs/cors'
import serverTiming from '@elysiajs/server-timing'
import { Elysia } from 'elysia'

const log = createPinoLogger()

new Elysia({
  name: 'Elysia',
})
  .derive(({ request }) => userMiddleware(request))
  .all('/api/auth/*', betterAuthView)
  .onError((ctx) => {
    const { error } = ctx

    if ('code' in error && 'response' in error) {
      log.error(ctx, `HTTP ${error.code}: ${error.response}`)
    } else {
      log.error(ctx, error.name)
    }

    return 'onError'
  })
  .use(
    logger({
      level: 'error',
    }),
  )
  .use(serverTiming())
  .use(cors())
  // .use(cronRoute)
  .use(rootRoute)
  .use(userAvailableApartmentsRoute)
  .listen({
    port: 3000,
    idleTimeout: 60,
  })

setInterval(() => {
  // biome-ignore lint/correctness/noUndeclaredVariables: Needed for testing.
  Bun.gc(true)
}, 1_000)
