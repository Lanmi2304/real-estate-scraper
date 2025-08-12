import { TARGET_NEKRETNINE } from '@/lib/config'
import { processLeadData } from '@/scraper/_utils/process-lead-data'
import { targetUrls } from '@/scraper/_utils/target-urls'
import { collectLeadsFromNekretnine } from '@/scraper/sites/nekretnine/_utils/collect-leads'
import { formatNekretnineData } from '@/scraper/sites/nekretnine/_utils/format-nekretnine-data'
import { getTotalPagesNekretnine } from '@/scraper/sites/nekretnine/_utils/get-total-pages'

export async function scraperNekretnine(existingNE?: string[]) {
  console.time('Nekretnine')

  try {
    const totalPages = await getTotalPagesNekretnine()

    if (totalPages === 0) throw new Error('Failed to get total pages')

    const targetPages = await targetUrls({
      totalPages,
      url: TARGET_NEKRETNINE.host + TARGET_NEKRETNINE.path,
      query: TARGET_NEKRETNINE.query,
    })

    if (!targetPages.length) throw new Error('Failed to get target pages')

    const leadsPages = collectLeadsFromNekretnine(targetPages)
    const uniqueLeads = leadsPages.filter((lead) => !existingNE?.includes(lead))

    if (!uniqueLeads.length) return

    const finalLeads = await processLeadData(uniqueLeads, formatNekretnineData)

    console.log(`Nekretnine: ${finalLeads.length}`)
    return finalLeads
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Unknown Error')
  } finally {
    console.timeEnd('Nekretnine')
  }
}
