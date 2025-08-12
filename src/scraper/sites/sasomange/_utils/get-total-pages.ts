import { TARGET_SASOMANGE } from '@/lib/config'
import { fetch } from 'bun'
import * as cheerio from 'cheerio'

/**
 * Retrieves the total number of pages from Nekretnine website.
 *
 * @async
 * @returns The total number of pages calculated from total leads divided by 48 items per page.
 */
export const getTotalPagesSasomange = async () => {
  const response = await fetch(
    `${TARGET_SASOMANGE.host + TARGET_SASOMANGE.path}?${TARGET_SASOMANGE.query}`,
  )
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
  const html = await response.text()
  const $ = cheerio.load(html, { xml: { xmlMode: false } })

  const totalLeads = $('.color-tertiary').text().trim().split(' ')[0]

  const numberOfPages = Math.ceil(Number(totalLeads) / 48)

  return numberOfPages ? Number(numberOfPages) : 0
}
