import { isDatabaseAvailable } from '../services/health.js'

export function checkApi(req, res) {
  res.set('Cache-Control', 'no-store').json({ status: 'ok' })
}

export async function checkDatabase(req, res) {
  const available = await isDatabaseAvailable()
  res.set('Cache-Control', 'no-store')
    .status(available ? 200 : 503)
    .json({ status: available ? 'ok' : 'unavailable' })
}
