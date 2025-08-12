import { scraper } from '@/scraper'
import { createPinoLogger } from '@bogeychan/elysia-logger'
import cron, { Patterns } from '@elysiajs/cron'
import Elysia from 'elysia'

const log = createPinoLogger()

export const cronRoute = new Elysia()
  .use(
    cron({
      name: 'scraper',
      // TODO: Check optimal time for scraping for release (v1.0.0)
      pattern: Patterns.everyMinutes(1),
      run() {
        log.info('Start scraper...')
        scraper()
      },
    }),
  )
  .get(
    '/stop',
    ({
      store: {
        cron: { scraper },
      },
    }) => {
      scraper.stop()
      return 'Stop scraper'
    },
  )
