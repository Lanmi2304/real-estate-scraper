import { TARGET_HALO_OGLASI } from '@/lib/config'

import { formatDateHaloOglasi } from '@/scraper/sites/halooglasi/_utils/get-date'
import { getData } from '@/scraper/sites/halooglasi/_utils/get-lead-data'
import { getLocation } from '@/scraper/sites/halooglasi/_utils/get-lead-location'
import { getPrice } from '@/scraper/sites/halooglasi/_utils/get-lead-price'
import { getSize } from '@/scraper/sites/halooglasi/_utils/get-lead-size'
import {
  extractPhoneFromHtml,
  getIds,
  getMobilePhone,
} from '@/scraper/sites/halooglasi/_utils/get-phone-number'
import type { LeadType } from '@/server/db/schema'
import * as cheerio from 'cheerio'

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
export async function formatHaloOglasiData(data: string, url: string) {
  try {
    const $ = cheerio.load(data, { xml: { xmlMode: false } })

    const scriptContent = $('script').text()

    if (scriptContent === '')
      throw new Error('Required script content not found')

    const title = $('meta[property="og:title"]').attr('content') || ''

    const { adId, adKindId, partyId } = getIds(scriptContent)

    const phoneNumbersPromise = getMobilePhone({ adId, adKindId, partyId })

    const staticData = {
      price: getPrice(scriptContent),
      location: getLocation(scriptContent),
      size: getSize(scriptContent),
      street: getData(scriptContent, 'ulica_t'),
      rooms: getData(scriptContent, 'broj_soba_s'),
      floor: getData(scriptContent, 'sprat_s'),
      heating: getData(scriptContent, 'grejanje_s'),
      objectState: getData(scriptContent, 'stanje_objekta_s'),
      advertiser: getData(scriptContent, 'oglasivac_nekretnine_s'),
      objectType: getData(scriptContent, 'tip_objekta_s'),
      dateRelease: formatDateHaloOglasi(getData(scriptContent, 'Objavljen')),
    }

    const phoneNumbers = await phoneNumbersPromise

    const scrapedData: Omit<LeadType, 'id'> = {
      title,
      ...staticData,
      phone1: extractPhoneFromHtml(phoneNumbers.phone1),
      phone2: extractPhoneFromHtml(phoneNumbers.phone2),
      url,
      advertiserOrigin: TARGET_HALO_OGLASI.advertiserOrigin,
      createdAt: new Date(),
    }

    return scrapedData
  } catch (error) {
    console.error(error)
    return null
  }
}
