import { fetchWithRetry } from '@/lib/utils/fetch-with-retry'

type TargetUrlsProps = {
  totalPages: number
  host: string
  path: string
  query: string
  queryPag: string
  retries?: number
  timeout?: number
}

/**
 * Fetches target URLs from Sasomange website.
 * @param - totalPages The total number of pages to fetch.
 * @host -  The host URL.
 * @path - The path URL.
 * @query - The query string.
 * @queryPag - The query pagination string.
 * @retries - The number of retries.
 * @timeout - The timeout duration.
 * @returns The target URLs.
 */
export async function targetUrlsSasomange({
  totalPages,
  host,
  path,
  query,
  queryPag,
  retries = 3,
  timeout = 10000,
}: TargetUrlsProps) {
  return Promise.all(
    Array.from({ length: totalPages }, (_, i) => {
      const pageUrl =
        i === 0
          ? `${host}${path}?${query}`
          : `${host}${path}${queryPag}${i}&${query}`

      return fetchWithRetry(pageUrl, retries, timeout)
    }),
  )
}
