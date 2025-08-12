import { fetchWithRetry } from '@/lib/utils/fetch-with-retry'
import * as cheerio from 'cheerio'

interface ScrapeConfig {
  selector: string
  linkSelector: string
  baseUrl: string
}

/**
 * Extracts absolute URLs from HTML responses using cheerio selectors
 * @param responses - Array of HTML response strings to extract URLs from
 * @param config - Configuration object containing scraping parameters
 * @param config.selector - CSS selector to find elements containing URLs
 * @param config.linkSelector - CSS selector to find link elements within matched elements
 * @param config.baseUrl - Base URL to resolve relative URLs against
 * @returns Array of absolute URLs extracted from responses
 */
export const extractUrls = async (
  url: string,
  config: ScrapeConfig,
): Promise<string[]> => {
  const data = await fetchWithRetry(url)
  const $ = cheerio.load(data, { xml: { xmlMode: false } })

  const relativeUrls = $(config.selector)
    .map((_, element) => {
      const el = $(element).find(config.linkSelector).attr('href')
      if (!el) return null
      return el.startsWith('http')
        ? new URL(el).toString()
        : new URL(el, config.baseUrl).toString()
    })
    .get()
    .filter(Boolean) as string[]

  return [...relativeUrls]
}
