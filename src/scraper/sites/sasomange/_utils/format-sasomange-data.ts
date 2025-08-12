import { TARGET_SASOMANGE } from '@/lib/config'
import {} from '@/scraper/sites/halooglasi/_utils/get-phone-number'
import type { LeadType } from '@/server/db/schema'
import * as cheerio from 'cheerio'

const regex = /&quot;phone&quot;:\[0,&quot;(.*?)&quot;/

/**
 * Formats data scraped from HaloOglasi website into a standardized lead format
 *
 * @param data - The raw HTML string from the scraped page
 * @param url - The URL of the scraped page
 * @returns Promise resolving to formatted lead data object without ID field
 *
 * @remarks
 * This function:
 * - Extracts essential property information from page's script content
 * - Retrieves phone numbers asynchronously
 * - Formats dates and other fields into standardized format
 * - Combines static and dynamic data into final lead object
 */

export function formatSasomangeData(data: string, url: string) {
  try {
    const $ = cheerio.load(data, { xml: { xmlMode: false } })

    const match = data.match(regex)
    const phone1 = match?.[1] ?? ''

    const title = $('div.flex-auto > h1').text().trim()
    const price = Number(
      $('.bg-secondary')
        .text()
        .trim()
        .split(' ')[0]
        .slice(0, -2)
        .replaceAll('.', ''),
    )

    const location = $('.location-date-wrapper').text().trim()

    const size = Number(
      $(
        '#page-wrap > section.product-details-page > div.container-new > section.sidebar-right-layout-extended > section > section:nth-child(4) > ul.highlighted-attributes-list > li:nth-child(2) > p.value',
      )
        .text()
        .trim()
        .split(' ')[0],
    )

    const street =
      location.split(', ').length > 4
        ? location.split(', ').slice(-2).join('').trim()
        : ''

    const rooms = $(
      '#page-wrap > section.product-details-page > div.container-new > section.sidebar-right-layout-extended > section > section:nth-child(4) > ul.highlighted-attributes-list > li:nth-child(1) > p.value',
    )
      .text()
      .trim()

    const floor = $(".highlighted-attributes-list li:contains('Sprat') p.value")
      .text()
      .trim()

    const heating = $(
      ".highlighted-attributes-list li:contains('Grejanje') p.value",
    )
      .text()
      .trim()

    const objectType = $(
      ".subsection-list li:contains('Tip gradnje') p.value span",
    )
      .text()
      .trim()

    const objectState = $(
      ".subsection-list li:contains('Stanje objekta') p.value span",
    )
      .text()
      .trim()

    const advertiser = $(
      ".highlighted-attributes-list li:contains('Oglašivač') p.value",
    )
      .text()
      .trim()

    const scrapedData: Omit<LeadType, 'id'> = {
      title,
      price,
      location,
      size,
      street,
      phone1,
      phone2: '',
      rooms,
      floor,
      heating,
      objectState,
      objectType,
      advertiser,
      url,
      advertiserOrigin: TARGET_SASOMANGE.advertiserOrigin,
      dateRelease: new Date(),
      createdAt: new Date(),
    }

    return scrapedData
  } catch (error) {
    console.error(error)
    return null
  }
}
