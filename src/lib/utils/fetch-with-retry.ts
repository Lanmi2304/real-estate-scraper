export async function fetchWithRetry(
  url: string,
  retries = 3,
  timeout = 10000,
): Promise<string> {
  for (let i = 0; i < retries; i++) {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)

      const response = await fetch(url, { signal: controller.signal })
      clearTimeout(timeoutId)

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`)
      return await response.text()
    } catch (err) {
      if (i === retries - 1) throw err
      await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** i))
    }
  }
  throw new Error('Unreachable')
}
