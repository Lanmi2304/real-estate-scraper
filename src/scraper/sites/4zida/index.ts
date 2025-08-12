import { TARGET_4ZIDA } from '@/lib/config'
import { processLeadData } from '@/scraper/_utils/process-lead-data'
import { collectLeadsFrom4Zida } from '@/scraper/sites/4zida/_utils/collect-data'
import { format4ZidaData } from '@/scraper/sites/4zida/_utils/format-4zida-data'
import { getPremium } from '@/scraper/sites/4zida/_utils/get-premium-leads'
import { getPages } from '@/scraper/sites/4zida/_utils/get-total-pages'

// export async function scraper4Zida(existing4Z: string[]) {
export async function scraper4Zida(existing4Z: string[]) {
  console.time('4Zida')

  // TODO: Optimize this code after final release. (v1.0.0)
  try {
    const pages = await getPages()
    const premiumLeads = await getPremium()

    if (pages.totalPages === 0) throw new Error('Failed to get total pages')
    if (!pages.targetPages.length) throw new Error('Failed to get target pages')

    const leadsPages = collectLeadsFrom4Zida(pages.targetPages)

    const leadsSet = new Set([
      ...leadsPages,
      ...premiumLeads.map(
        (el: { url: string }) => `${TARGET_4ZIDA.host}${el.url}`,
      ),
    ])

    const uniqueLeads = [...leadsSet].filter(
      (lead) => !existing4Z?.includes(lead),
    )

    if (!uniqueLeads.length) return

    const finalLeads = await processLeadData(uniqueLeads, format4ZidaData)

    console.log(`4Zida: ${finalLeads.length}`)
    return finalLeads
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Unknown Error')
  } finally {
    console.timeEnd('4Zida')
  }
}
