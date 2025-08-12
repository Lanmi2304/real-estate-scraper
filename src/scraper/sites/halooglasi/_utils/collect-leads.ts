import { extractUrls } from '@/scraper/_utils/collect-leads-from-pages'

/**
 * Extracts and collects lead URLs from Halo Oglasi website pages.
 *
 * @param pageResponses - Array of HTML page responses from Halo Oglasi website
 * @returns Array of complete URLs to individual listings
 *
 * @remarks
 * This function uses the extractUrls utility to parse HTML responses and collect listing URLs.
 * It looks for elements matching the '.product-item' selector and extracts href attributes
 * from nested '.product-title > a' elements. The extracted paths are combined with the
 * 'https://www.halooglasi.com' base URL.
 */
export const collectLeadsFromHaloOglasi = (
  pageResponses: string[],
): string[] => {
  return extractUrls(pageResponses, {
    selector: '.product-item',
    linkSelector: '.product-title > a',
    baseUrl: 'https://www.halooglasi.com',
  })
}
