import { CHUNK_SIZE } from '@/lib/config'
import { fetchWithRetry } from '@/lib/utils/fetch-with-retry'
import type { LeadType } from '@/server/db/schema'

type ScrapedLeadType = Omit<LeadType, 'id'>
type ScrapeFunctionReturnType =
  | Promise<ScrapedLeadType | null>
  | ScrapedLeadType
  | null

/**
 * Processes an array of URLs by fetching their content and applying a scraping function to extract lead data.
 * The URLs are processed in chunks to manage memory and network load.
 *
 * @param urls - Array of URLs to process
 * @param scrapeFn - Function that takes HTML content and URL as input and returns parsed lead data
 * @returns Promise that resolves to an array of successfully processed leads
 *
 * @throws May throw network-related errors during fetch operations
 */
export async function processLeadData(
  urls: string[],
  scrapeFn: (data: string, url: string) => ScrapeFunctionReturnType,
): Promise<LeadType[]> {
  const results: LeadType[] = []

  for (let i = 0; i < urls.length; i += CHUNK_SIZE) {
    const chunk = urls.slice(i, i + CHUNK_SIZE)

    const chunkResults = await Promise.allSettled(
      chunk.map(async (url) => {
        try {
          const response = await fetchWithRetry(url, 3, 10000)
          const data = response
          const parsedLead = await scrapeFn(data, url)
          return parsedLead
        } catch (error) {
          console.error(`Error processing URL ${url}:`, error)
          return null
        }
      }),
    )

    results.push(
      ...chunkResults
        .filter(
          (result): result is PromiseFulfilledResult<LeadType> =>
            result.status === 'fulfilled' && result.value !== null,
        )
        .map((result) => result.value),
    )
  }

  return results
}
