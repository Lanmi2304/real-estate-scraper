import { TARGET_HALO_OGLASI } from '@/lib/config'
import { formatHaloOglasiData } from '@/scraper/sites/halooglasi/_utils/format-halooglasi-data'
import { getTotalPagesHaloOglasi } from '@/scraper/sites/halooglasi/_utils/get-total-pages'

import { processLeadData } from '@/scraper/_utils/process-lead-data'
import { targetUrls } from '@/scraper/_utils/target-urls'
import { collectLeadsFromHaloOglasi } from '@/scraper/sites/halooglasi/_utils/collect-leads'

export async function scrapperHaloOglasi(existingHO: string[]) {
  console.time('Halo Oglasi')

  try {
    const totalPages = await getTotalPagesHaloOglasi()

    if (totalPages === 0) throw new Error('Failed to get total pages')

    const targetPages = await targetUrls({
      totalPages,
      url: TARGET_HALO_OGLASI.host + TARGET_HALO_OGLASI.path,
      query: TARGET_HALO_OGLASI.query,
    })

    if (!targetPages.length) throw new Error('Failed to get target pages')

    const leadsPages = collectLeadsFromHaloOglasi(targetPages)
    const uniqueLeads = leadsPages.filter((lead) => !existingHO?.includes(lead))

    if (!uniqueLeads.length) return

    const finalLeads = await processLeadData(uniqueLeads, formatHaloOglasiData)

    console.log(`Halo Oglasi: ${finalLeads.length}`)
    return finalLeads
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'Unknown Error')
  } finally {
    console.timeEnd('Halo Oglasi')
  }
}
