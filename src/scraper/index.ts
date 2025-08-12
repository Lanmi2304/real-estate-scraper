import { checkAvailableApartmentsForUser } from '@/scraper/_utils/available-apartments'
import { updateDatabase } from '@/scraper/_utils/update-db'
import { scraper4Zida } from '@/scraper/sites/4zida'
import { scrapperHaloOglasi } from '@/scraper/sites/halooglasi'
import { scraperNekretnine } from '@/scraper/sites/nekretnine'
import { scraperSasomange } from '@/scraper/sites/sasomange'
import { db } from '@/server/db'
import { type LeadType, leads } from '@/server/db/schema'

export async function scraper() {
  console.time('------------- Total Global')

  try {
    const allDbLeads: LeadType[] = await db.select().from(leads)

    const categories = allDbLeads.reduce<Record<string, string[]>>(
      (acc, lead) => {
        const origin = lead.advertiserOrigin ?? 'UNKNOWN_ORIGIN'
        if (!acc[origin]) acc[origin] = []
        acc[origin].push(lead.url)
        return acc
      },
      {},
    )

    const [
      scrapedNekretnine,
      scrapedHaloOglasi,
      scrapedSasomange,
      scraped4Zida,
    ] = await Promise.all([
      scraperNekretnine(categories.NE),
      scrapperHaloOglasi(categories.HO),
      scraperSasomange(categories.SA),
      scraper4Zida(categories.ZI),
    ])

    const allNewLeads = [
      ...(scrapedNekretnine ?? []),
      ...(scrapedHaloOglasi ?? []),
      ...(scrapedSasomange ?? []),
      ...(scraped4Zida ?? []),
    ]

    await checkAvailableApartmentsForUser()
    await updateDatabase(allNewLeads)

    console.log(`Total leads: ${allNewLeads.length}`)
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Unknown Error')
  }
  console.timeEnd('------------- Total Global')
}
