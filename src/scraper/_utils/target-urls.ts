import { fetchWithRetry } from '@/lib/utils/fetch-with-retry'

type TargetUrlsProps = {
  totalPages: number
  url: string
  query: string
  retries?: number
  timeout?: number
}

/**
 * Fetches multiple pages of content from specified URLs
 *
 * @param totalPages - The total number of pages to fetch
 * @param url - The base URL for fetching
 * @param query - The query parameter to append for pagination
 * @param retries - The number of retry attempts for each fetch
 * @param timeout - The timeout duration for each fetch in milliseconds
 * @returns Promise that resolves to an array of page contents as strings
 */
export async function targetUrls({
  totalPages,
  url,
  query,
  retries = 3,
  timeout = 10000,
}: TargetUrlsProps) {
  return Promise.all(
    Array.from({ length: totalPages }, (_, i) => {
      const pageUrl = i === 0 ? url : `${url}${query}${i + 1}`
      return fetchWithRetry(pageUrl, retries, timeout)
    }),
  )
}
