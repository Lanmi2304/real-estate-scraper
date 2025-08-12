import * as cheerio from 'cheerio'

/**
 * Fetches phone numbers from the website
 * @param ids - Advertiser ids needed for fetching phone numbers
 * @returns - Phone numbers
 */
export async function getMobilePhone(ids: {
  adId: string
  adKindId: string
  partyId: string
}) {
  try {
    const response = await fetch(
      'https://www.halooglasi.com/AdAdvertiserInfoWidget/AdvertiserPhones',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=UTF-8',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify(ids),
      },
    )

    if (!response.ok) {
      const responseBody = await response.text()
      throw new Error(
        `Request failed with status ${response.status}. Response: ${responseBody}`,
      )
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error while making POST request:', error)
  }
}

/**
 * Extracts ids from the script content
 * @param scriptContent - Script content from the page
 * @returns - Extracted ids that are needed for fetching phone numbers
 */
export const getIds = (scriptContent: string) => {
  const regex =
    /"Id"\s*:\s*"(\d+)",|"AdKindId"\s*:\s*"(\d+)",|"AdvertiserId"\s*:\s*"(\d+)",|"PartyId"\s*:\s*"(\d+)"/g
  const matches = [...scriptContent.matchAll(regex)]
  const result: { [key: string]: string } = {}

  for (const match of matches) {
    if (match[1]) result.adId = match[1]
    if (match[2]) result.adKindId = match[2]
    if (match[3]) result.partyId = match[3]
  }

  return result
}

/**
 * Extracts phone number from the html
 * @param phoneHtml - Phone number in html format
 * @returns - Extracted phone number
 */
export const extractPhoneFromHtml = (phoneHtml: string | null) => {
  if (!phoneHtml) return null
  const $ = cheerio.load(phoneHtml, {
    xml: {
      // Disable `xmlMode` to parse HTML with htmlparser2.
      xmlMode: false,
    },
  })
  const phone = $('a.phone-number-link').text()

  return phone || null
}
