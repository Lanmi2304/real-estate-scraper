const REGEX_GET_SIZE = /"kvadratura_d"\s*:\s*(\d+(\.\d+)?)/

/**
 * Extracts the size value from a script content string using a predefined regular expression.
 *
 * @param scriptContent - The string content of the script to search for size value
 * @returns The numeric size value if found, or null if no match was found
 */
export const getSize = (scriptContent: string) => {
  const sizeRegex = REGEX_GET_SIZE
  const sizeMatch = scriptContent.match(sizeRegex)

  if (sizeMatch) {
    return Number(`${sizeMatch[1]}`)
  }

  return null
}
