import mysql from 'mysql2/promise'
import { databaseConfig } from '../config/database.js'

export const pool = databaseConfig
  ? mysql.createPool({
      ...databaseConfig,
      connectTimeout: 3000,
      waitForConnections: false,
    })
  : null
