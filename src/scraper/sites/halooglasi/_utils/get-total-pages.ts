import { TARGET_HALO_OGLASI } from '@/lib/config'
import { fetch } from 'bun'
import * as cheerio from 'cheerio'

const REGEX_TOTAL_PAGES = /"TotalPages":\s*(\d+)/

/**
 * Retrieves the total number of pages from Halo Oglasi website by parsing the HTML and extracting
 * the total pages value from a script tag.
 *
 * @async
 * @returns {Promise<number>} The total number of pages. Returns 0 if the value cannot be retrieved
 * or if an error occurs during the process.
 */
export async function getTotalPagesHaloOglasi() {
  try {
    const response = await fetch(
      TARGET_HALO_OGLASI.host + TARGET_HALO_OGLASI.path,
    )
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
    const html = await response.text()
    const $ = cheerio.load(html, { xml: { xmlMode: false } })

    const scriptContent = $('script:contains("TotalPages")').html()

    if (!scriptContent) return 0

    const jsonDataMatch = scriptContent.match(REGEX_TOTAL_PAGES)
    if (!jsonDataMatch) return 0

    const totalPages = Number.parseInt(jsonDataMatch[1], 10)

    return Number.isNaN(totalPages) ? 0 : totalPages
  } catch (error) {
    console.error(
      'Error in getTotalPagesHaloOglasi:',
      error instanceof Error ? error.message : 'Unknown Error',
    )
    return 0
  }
}
