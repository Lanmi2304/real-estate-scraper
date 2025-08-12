/**
 * Retrieves mobile phone number from nekretnine.rs API endpoint.
 *
 * @param id - The unique identifier for the listing
 * @returns Promise that resolves to the phone number data from the API response
 */
export async function getMobilePhoneNE(id: string) {
  try {
    const response = await fetch(
      `https://www.nekretnine.rs/form/show-phone-number/phone/${id}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=UTF-8',
          'X-Requested-With': 'XMLHttpRequest',
        },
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
