import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const { DEV_HOST, DEV_PORT = '5173' } = loadEnv(mode, import.meta.dirname, 'DEV_')
  const port = Number(DEV_PORT)
  if (!/^\d+$/.test(DEV_PORT) || port < 1 || port > 65535) {
    throw new Error('DEV_PORT phải là số nguyên từ 1 đến 65535.')
  }

  return {
    plugins: [react(), tailwindcss()],
    server: {
      host: DEV_HOST?.trim() || 'localhost',
      port,
      strictPort: true,
      proxy: { '/api': 'http://127.0.0.1:4000' },
    },
  }
})
