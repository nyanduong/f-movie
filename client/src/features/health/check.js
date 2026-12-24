export async function check(endpoint) {
  try {
    const response = await fetch(endpoint, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    const { status } = await response.json()
    if (response.ok && status === 'ok') return 'ok'
    if (response.status === 503 && status === 'unavailable') return 'unavailable'
  } catch {
    // A network failure or a non-JSON proxy response cannot confirm service status.
  }
  return 'unknown'
}
