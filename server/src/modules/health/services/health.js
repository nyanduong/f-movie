import { pingDatabase } from '../repositories/health.js'

export async function isDatabaseAvailable() {
  try {
    return (await pingDatabase()) === 1
  } catch {
    return false
  }
}
