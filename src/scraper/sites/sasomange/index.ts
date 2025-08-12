import { TARGET_SASOMANGE } from '@/lib/config'
import { processLeadData } from '@/scraper/_utils/process-lead-data'
import { collectedLeadsFromSasomange } from '@/scraper/sites/sasomange/_utils/collect-leads'
import { formatSasomangeData } from '@/scraper/sites/sasomange/_utils/format-sasomange-data'
import { getTotalPagesSasomange } from '@/scraper/sites/sasomange/_utils/get-total-pages'
import { targetUrlsSasomange } from '@/scraper/sites/sasomange/_utils/target-urls-sasomange'

export async function scraperSasomange(existingSA: string[]) {
  console.time('Sasomange')

  try {
    const totalPages = await getTotalPagesSasomange()

    if (totalPages === 0) throw new Error('Failed to get total pages')

    const targetPages = await targetUrlsSasomange({
      totalPages,
      host: TARGET_SASOMANGE.host,
      path: TARGET_SASOMANGE.path,
      queryPag: TARGET_SASOMANGE.queryPagination,
      query: TARGET_SASOMANGE.query,
    })

    if (!targetPages.length) throw new Error('Failed to get target pages')

    const leadsPages = collectedLeadsFromSasomange(targetPages)
    const uniqueLeads = leadsPages.filter((lead) => !existingSA?.includes(lead))

    if (!uniqueLeads.length) return

    const finalLeads = await processLeadData(uniqueLeads, formatSasomangeData)

    console.log(`Sasomange: ${finalLeads.length}`)
    return finalLeads
  } catch (error) {
    console.error(error)
    throw new Error(error instanceof Error ? error.message : 'Unknown Error')
  } finally {
    console.timeEnd('Sasomange')
  }
}
