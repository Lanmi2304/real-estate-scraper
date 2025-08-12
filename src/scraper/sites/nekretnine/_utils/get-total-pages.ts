import { TARGET_NEKRETNINE } from '@/lib/config'
import { fetch } from 'bun'
import * as cheerio from 'cheerio'

/**
 * Retrieves the total number of pages from Nekretnine website.
 *
 * @async
 * @returns The total number of pages calculated from total leads divided by 20 items per page.
 */
export const getTotalPagesNekretnine = async () => {
  const response = await fetch(TARGET_NEKRETNINE.host + TARGET_NEKRETNINE.path)
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
  const html = await response.text()
  const $ = cheerio.load(html, { xml: { xmlMode: false } })

  const totalLeads = $('div.col-12.col-md-9.col-xl-10.p-0 > span')
    .text()
    .trim()
    .split(' ')[0]

  const numberOfPages = Math.ceil(Number(totalLeads) / 20)

  return numberOfPages ?? 0
}
