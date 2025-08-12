import { TARGET_NEKRETNINE } from '@/lib/config'
import { getMobilePhoneNE } from '@/scraper/sites/nekretnine/_utils/get-phone-number'
import type { LeadType } from '@/server/db/schema'
import * as cheerio from 'cheerio'

export async function formatNekretnineData(data: string, url: string) {
  try {
    const $ = cheerio.load(data, { xml: { xmlMode: false } })

    const title = $('h1').text().trim()

    const price = Number(
      $('.stickyBox__price')
        .text()
        .split('EUR')[0]
        .trim()
        .replace(' ', '')
        .replace('.', ''),
    )

    const location = $('.stickyBox__Location').text().trim()
    const size = Number($('.stickyBox__size').text().trim().split(' ')[0])
    const street = $(
      '#lokacija > div.property__location > ul > li:nth-child(5)',
    )
      .text()
      .trim()

    const id = url.split('/').slice(-2, -1)[0]

    const phoneNumbersPromise = await getMobilePhoneNE(id)
    const phone1 = phoneNumbersPromise.phone[0]
    const phone2 = phoneNumbersPromise.phone[1] ?? null

    // New construction my not have room numbers ""
    const rooms = $('li:contains("Ukupan broj soba") strong').text().trim()

    const floor = $('li:contains("Spratnost") strong').text().trim()

    const heating = $(
      'div.property__body.col-lg-8.col-xl-9.mb-3 > div:nth-child(5) > div > ul > li:nth-child(3) > span',
    )
      .text()
      .trim()
      .split(':')[1]

    const objectType = $('li:contains("Stanje nekretnine") strong')
      .text()
      .trim()

    const dateReleaseText = $('.updated span:contains("Objavljen")')
      .text()
      .split(':')[1]
      .trim()
    const [day, month, year] = dateReleaseText.split('.')
    const dateRelease = new Date(`${year}-${month}-${day}`)

    const scrapedData: Omit<LeadType, 'id'> = {
      title,
      // Some prices can be undefined (Cena na upit)
      price: Number.isNaN(price) ? 0 : price,
      location,
      size,
      street,
      phone1,
      phone2,
      rooms,
      floor,
      heating,
      objectState: '',
      advertiser: 'Vlasnik',
      objectType,
      url,
      advertiserOrigin: TARGET_NEKRETNINE.advertiserOrigin,
      dateRelease,
      createdAt: new Date(),
    }

    return scrapedData
  } catch (error) {
    console.error(error)
    return null
  }
}
