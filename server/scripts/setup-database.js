import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import mysql from 'mysql2/promise'
import { readDatabaseConfig } from '../src/config/database.js'

function loadConfig() {
  let env
  try {
    env = parseEnv(readFileSync(new URL('../.env', import.meta.url), 'utf8'))
  } catch {
    console.error('Không đọc được server/.env. Nếu chưa có, sao chép server/.env.example rồi điền thông tin MySQL local.')
    return null
  }

  if (env.DB_NAME !== 'fmovie') {
    console.error('Chỉ hỗ trợ DB_NAME=fmovie. Kiểm tra server/.env.')
    return null
  }
  const config = readDatabaseConfig(env)
  if (!config || !config.password) {
    console.error('Kiểm tra DB_USER, DB_PASSWORD và DB_PORT trong server/.env. DB_HOST chỉ được là localhost, 127.0.0.1 hoặc ::1.')
    return null
  }
  return config
}

async function setup({ host, port, user, password }) {
  const connection = await mysql.createConnection({ host, port, user, password, connectTimeout: 5000 })
  try {
    let created = false
    try {
      await connection.query('USE fmovie')
    } catch (error) {
      if (error.code !== 'ER_BAD_DB_ERROR') throw error
      const [result] = await connection.query('CREATE DATABASE IF NOT EXISTS fmovie CHARACTER SET utf8mb4')
      created = result.warningStatus === 0
      await connection.query('USE fmovie')
    }
    await connection.query('SELECT 1')
    console.log(created ? 'Đã tạo database fmovie.' : 'Database fmovie đã sẵn sàng.')
  } finally {
    await connection.end()
  }
}

const config = loadConfig()
if (!config) {
  process.exitCode = 1
} else {
  try {
    await setup(config)
  } catch (error) {
    if (['ER_DBACCESS_DENIED_ERROR', 'ER_SPECIFIC_ACCESS_DENIED_ERROR'].includes(error.code)) {
      console.error('Thiếu quyền tạo hoặc truy cập fmovie. Nhờ quản trị viên MySQL local tạo fmovie với utf8mb4 nếu chưa có và kiểm tra quyền truy cập.')
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('MySQL từ chối đăng nhập. Kiểm tra DB_USER và DB_PASSWORD trong server/.env.')
    } else {
      console.error('Không thể chuẩn bị fmovie. Kiểm tra dịch vụ MySQL local và cấu hình trong server/.env.')
    }
    process.exitCode = 1
  }
}
