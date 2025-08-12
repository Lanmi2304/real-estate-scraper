const REGEX_GET_PRICE = /"price"\s*:\s*("?)(\d+(\.\d+)?)(\1)/

/**
 * Extracts the price from a script content string using a predefined regular expression.
 * @param scriptContent - The string content of a script that contains price information.
 * @returns The numeric price value if found, or null if no price match is found.
 */
export const getPrice = (scriptContent: string) => {
  const priceRegex = REGEX_GET_PRICE
  const priceMatch = scriptContent.match(priceRegex)

  if (priceMatch) {
    return Number(priceMatch[2])
  }

  return null
}
