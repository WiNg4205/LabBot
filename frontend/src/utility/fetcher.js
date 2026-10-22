export default async function fetcher(url) {
  const response = await fetch(url)
  const body = await response.text()

  if (!response.ok) {
    throw new Error(`API request failed (${response.status}): ${body}`)
  }

  try {
    return JSON.parse(body)
  } catch {
    throw new Error(`API returned invalid JSON: ${body.slice(0, 200)}`)
  }
}
