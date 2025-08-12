import { availableLeadsSchema } from '@/routes/_schemas/available-route.schema'
import { db } from '@/server/db'
import { leads, userApartmentList } from '@/server/db/schema'
import { eq, inArray } from 'drizzle-orm'
import { Elysia } from 'elysia'

export const userAvailableApartmentsRoute = new Elysia().get(
  '/available-leads',
  async ({ query }) => {
    try {
      const availableApartmentsIds = await db
        .select({ apartmentId: userApartmentList.apartmentId })
        .from(userApartmentList)
        .where(eq(userApartmentList.userId, String(query.userId)))

      const arrayOfAvailableIds = availableApartmentsIds.map(
        (ids) => ids.apartmentId,
      )

      const availableApartments = await db
        .select()
        .from(leads)
        .where(inArray(leads.id, arrayOfAvailableIds))

      return availableApartments
    } catch (error) {
      console.error(error)
    }
  },
  { availableLeadsSchema },
)
