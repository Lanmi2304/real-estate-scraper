/**
 * Extracts a value for a given key from a script content string using regex.
 *
 * @param scriptContent - The string content to search through
 * @param key - The key to search for in the script content
 * @returns The matched value for the key if found, empty string otherwise
 */
export const getData = (scriptContent: string, key: string) => {
  const regex = new RegExp(`"${key}"\\s*:\\s*"([^"]*)"`)
  const match = scriptContent.match(regex)

  if (match) {
    return match[1]
  }

  return ''
}
