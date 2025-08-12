import { CHUNK_SIZE, TARGET_4ZIDA } from '@/lib/config'
import { fetchWithRetry } from '@/lib/utils/fetch-with-retry'
import * as cheerio from 'cheerio'

export const getPages = async (): Promise<{
  totalPages: number
  targetPages: string[]
}> => {
  const targetPages: string[] = []
  let i = 1
  let hasMorePages = true

  while (hasMorePages) {
    const urls = Array.from({ length: CHUNK_SIZE }, (_, index) => {
      const pageIndex = i + index
      return pageIndex === 1
        ? `${TARGET_4ZIDA.host}${TARGET_4ZIDA.path}`
        : `${TARGET_4ZIDA.host}${TARGET_4ZIDA.path}${TARGET_4ZIDA.query}${pageIndex}`
    })

    const responses = await Promise.all(urls.map((url) => fetchWithRetry(url)))

    for (const response of responses) {
      const $ = cheerio.load(response, { xml: { xmlMode: false } })
      const existingLink = $('div > div > div.justify-between a.text-sm')
        .text()
        .trim()

      if (existingLink === '') {
        hasMorePages = false
        break
      }
      targetPages.push(response)
    }

    i += CHUNK_SIZE
  }
  return { totalPages: targetPages.length, targetPages }
}
