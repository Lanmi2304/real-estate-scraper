import { TARGET_4ZIDA } from '@/lib/config'
import { extractUrls } from '@/scraper/_utils/collect-leads-from-pages'

/**
 * Extracts lead URLs from Nekretnine page responses.
 *
 * @param pageResponses - Array of HTML page responses from Nekretnine website
 * @returns Array of extracted lead URLs
 */
export const collectLeadsFrom4Zida = (pageResponses: string[]): string[] => {
  const unique = new Set(
    extractUrls(pageResponses, {
      selector: 'div > div > div.justify-between',
      linkSelector: 'a.text-sm',
      baseUrl: TARGET_4ZIDA.host,
    }),
  )

  return [...unique]
}
