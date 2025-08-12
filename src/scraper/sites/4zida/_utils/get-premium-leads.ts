export async function getPremium() {
  try {
    const response = await fetch(
      'https://api.4zida.rs/v7/search/premium?advertiserTypes%5B%5D=3&advertiserTypes%5B%5D=4&for=sale&placeIds%5B%5D=2&type=apartment&page=1&showPerPage=100',
    )

    return await response.json()
  } catch (error) {
    console.error(error)
  }
}
