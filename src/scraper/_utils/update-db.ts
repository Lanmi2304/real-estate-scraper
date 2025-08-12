import { db } from '@/server/db'
import { type LeadType, leads } from '@/server/db/schema'

export const updateDatabase = async (allNewLeads: LeadType[]) => {
  try {
    await db.transaction(async (tx) => {
      if (allNewLeads.length > 0) {
        await tx.insert(leads).values(allNewLeads)
        return
      }
    })
  } catch (error) {
    console.error('Failed to update database:', error)
    throw error
  }
}
