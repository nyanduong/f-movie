import { pool } from '../../../database/pool.js'

export async function pingDatabase() {
  if (!pool) return null

  const [rows] = await pool.query({ sql: 'SELECT 1', timeout: 3000 })
  return rows[0]['1']
}
