import { db } from '@/server/db'
import { leads, user, userApartmentList } from '@/server/db/schema'
import { validDateSchema } from '@/lib/utils/_schemas/data-scrape.schema'
import { between } from 'drizzle-orm'
import { CHUNK_SIZE } from '@/lib/config'
import { addDays } from 'date-fns'

type FreshUserApartment = {
  userId: string
  apartmentId: number
}[]

// Function that store available apartments for each user to the db
export async function checkAvailableApartmentsForUser() {
  // Fetch all users
  const allUsers = await db
    .select({ userId: user.id, createdAt: user.createdAt })
    .from(user)

  // Get all existing user apartment
  const existingMappings = await db.select().from(userApartmentList)

  // Set of unique strings for recognition existing data
  const existingSet = new Set(
    existingMappings.map((entry) => `${entry.userId}-${entry.apartmentId}`),
  )

  // Chunk for parallel handling
 
  const chunks: (typeof allUsers)[] = []

  for (let i = 0; i < allUsers.length; i += CHUNK_SIZE) {
    chunks.push(allUsers.slice(i, i + CHUNK_SIZE))
  }

  const newApartments: FreshUserApartment = []

  await Promise.all(
    // For each chunk return available apartments that dont exist in existingSet
    chunks.map(async (userChunk) => {
      // For each user return fresh apartments
      const subscriptionPromises = userChunk.map(async (user) => {
        const apartments = await subscriptionDate(user.createdAt)
        if (!apartments) return []

        return (
          apartments
            .map((apartmentId) => ({
              userId: user.userId,
              apartmentId,
            }))
            // If in  the set doesnt exist string created of userId and apartment id, data is unique
            .filter(
              (user) => !existingSet.has(`${user.userId}-${user.apartmentId}`),
            )
        )
      })

      const chunkFinal = (await Promise.all(subscriptionPromises)).flat()
      newApartments.push(...chunkFinal)
    }),
  )

  // Batch insert all new apartments if any
  if (newApartments.length > 0) {
    await db.insert(userApartmentList).values(newApartments)
  }
}

/**
 * Function that returns all leads that are between the user's subscription date
 * @param createdAt
 * @param subscriptionDuration
 * @returns
 */
export async function subscriptionDate(
  createdAt: Date,
  subscriptionDuration = 30,
) {
  const parsedDate = validDateSchema.parse(createdAt)

  const userCreatedAt = new Date(parsedDate)
  // Create new date object for subscription end
  const subscriptionValidUntil = addDays(userCreatedAt, subscriptionDuration)

  const results = await db
    .select()
    .from(leads)
    .where(between(leads.dateRelease, userCreatedAt, subscriptionValidUntil))

  return results.map((data) => data.id)
}