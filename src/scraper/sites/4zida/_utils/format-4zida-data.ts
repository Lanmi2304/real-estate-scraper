import { TARGET_4ZIDA } from '@/lib/config'
import type { LeadType } from '@/server/db/schema'
import * as cheerio from 'cheerio'

const phoneReg = /\\"full\\":\\"(.*?)\\"/
const anotherPhone = /\\"phone\\":\\"(.*?)\\"/

// biome-ignore lint/suspicious/useAwait: <explanation>
export async function format4ZidaData(data: string, url: string) {
  try {
    const $ = cheerio.load(data, { xml: { xmlMode: false } })

    const title = $('h1.text-2xl').text().trim()
    const getPrice = $('[test-data="ad-price"]').text().trim()

    let price = 0
    if (getPrice === 'Cena na upit') {
      price = 0
    } else if (getPrice.split(' ').length === 2) {
      price = Number(getPrice.split(' ')[1].slice(0, -2).replaceAll('.', ''))
    }
    const location = $('main > div.space-y-2 > div > span').text().trim()

    const size = Number(
      $("strong:contains('m²')").text().trim().slice(0, -2).split('m²')[0],
    )

    const match = data.match(phoneReg)
    const match2 = data.match(anotherPhone)

    const phone = match?.[1]
    const phoneAlt = match2?.[1]

    const phone1 = phone ?? phoneAlt

    const advertiser =
      $('span:contains("Ovaj oglas je deo projekta")').text().trim() ===
      'Ovaj oglas je deo projekta'
        ? 'Investitor'
        : 'Vlasnik'

    const scrapedData: Omit<LeadType, 'id'> = {
      title,
      // Price can be 'od' and 'Cena na upit'
      price,
      location,
      size,
      street: '',
      phone1: phone1 || '',
      phone2: '',
      rooms: title.split(' ')[0].toLowerCase(),
      floor: '',
      heating: '',
      objectState: '',
      advertiser,
      objectType: '',
      url,
      advertiserOrigin: TARGET_4ZIDA.advertiserOrigin,
      dateRelease: new Date(),
      createdAt: new Date(),
    }

    return scrapedData
  } catch (error) {
    console.error(error)
    return null
  }
}
