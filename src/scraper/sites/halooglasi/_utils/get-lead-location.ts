const REGEX_GET_LOCATION =
  /"grad_s"\s*:\s*"([^"]*)"|"lokacija_s"\s*:\s*"([^"]*)"|"mikrolokacija_s"\s*:\s*"([^"]*)"/g

/**
 * Extracts location information from a script content string.
 *
 * @param scriptContent - The script content containing location information
 * @returns A comma-separated string of location values matched by the regex
 */
export const getLocation = (scriptContent: string) => {
  const regex = REGEX_GET_LOCATION
  const matches = [...scriptContent.matchAll(regex)]
  const values = matches.map((match) => match[1] || match[2] || match[3])
  return values.join(', ')
}
