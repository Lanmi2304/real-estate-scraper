import { TARGET_SASOMANGE } from '@/lib/config'
import { extractUrls } from '@/scraper/_utils/collect-leads-from-pages'

/**
 * Extracts lead URLs from Nekretnine page responses.
 *
 * @param pageResponses - Array of HTML page responses from Nekretnine website
 * @returns Array of extracted lead URLs
 */
export const collectedLeadsFromSasomange = (
  pageResponses: string[],
): string[] => {
  return extractUrls(pageResponses, {
    selector: '.product-single-item',
    linkSelector: 'a',
    baseUrl: TARGET_SASOMANGE.host,
  })
}
