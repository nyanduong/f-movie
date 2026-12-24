export function readDatabaseConfig(env) {
  const { DB_HOST = '127.0.0.1', DB_USER, DB_PASSWORD, DB_NAME, DB_PORT = '3306' } = env
  const port = Number(DB_PORT)
  if (!['127.0.0.1', 'localhost', '::1'].includes(DB_HOST)) return null
  if (!DB_USER?.trim() || !DB_NAME?.trim()) return null
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null

  return {
    host: DB_HOST === 'localhost' ? '127.0.0.1' : DB_HOST,
    port,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
  }
}

export const databaseConfig = readDatabaseConfig(process.env)
