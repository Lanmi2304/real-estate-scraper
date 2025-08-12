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
export const extractUrls = (
  responses: string[],
  config: ScrapeConfig,
): string[] => {
  return responses.flatMap((response) => {
    const $ = cheerio.load(response, { xml: { xmlMode: false } })

    const map = $(config.selector)
      .map((_, element) => {
        const relativeUrl = $(element).find(config.linkSelector).attr('href')
        if (!relativeUrl) return null

        try {
          return relativeUrl.startsWith('http')
            ? new URL(relativeUrl).toString()
            : new URL(relativeUrl, config.baseUrl).toString()
        } catch {
          return null
        }
      })
      .get()
      .filter(Boolean) as string[]

    return map
  })
}
